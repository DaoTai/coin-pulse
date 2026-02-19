import { useEffect, useRef, useState } from "react";

const WS_BASE = `${process.env.NEXT_PUBLIC_COINGECKO_WEBSOCKET_URL}?x_cg_demo_api_key=${process.env.NEXT_PUBLIC_COINGECKO_API_KEY}`;

type UseCoinGeckoSocketParams = {
  coinId: string;
  liveInterval?: number;
  poolId: string;
};

type UseCoinGeckoSocketReturn = {
  price: ExtendedPriceData | null;
  trades: any[];
  ohlcv: OHLCData | null;
  isConnected: boolean;
};

export const useCoinGeckoSocket = ({
  coinId,
  liveInterval,
  poolId,
}: UseCoinGeckoSocketParams): UseCoinGeckoSocketReturn => {
  const wsRef = useRef<WebSocket | null>(null);
  const subcribed = useRef<Set<string>>(new Set());

  const [price, setPrice] = useState<ExtendedPriceData | null>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [ohlcv, setOhlcv] = useState<OHLCData | null>(null);
  const [isWsReady, setIsWsReady] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(WS_BASE);
    wsRef.current = ws;

    const send = (payload: Record<string, unknown>) => {
      ws.send(JSON.stringify(payload));
    };

    const handleMessage = (event: MessageEvent) => {
      const msg: WebSocketMessage = JSON.parse(event.data);

      if (msg.type === "ping") {
        send({ type: "pong" });
        return;
      }

      if (msg.type === "confirm_subscription") {
        const { channel } = JSON.parse(msg.identifier ?? "");
        subcribed.current.add(channel);
      }

      //   On chain simple token price
      if (msg.c === "C1") {
        setPrice({
          usd: msg.p ?? 0,
          coin: msg.i,
          price: msg.p ?? 0,
          change24h: msg.pp,
          marketCap: msg.m,
          volume24h: msg.v,
          timestamp: msg.t,
        });
      }

      //   On chain trade
      if (msg.c === "G2") {
        const newTrade: Trade = {
          price: msg.p,
          value: msg.vo,
          timestamp: msg.t ?? 0,
          type: msg.ty,
          amount: msg.to,
        };
        setTrades((prev) => [newTrade, ...prev].slice(0, 7)); // Keep only the latest 50 trades
      }

      //   On chain OHLCV
      if (msg.ch === "G3") {
        const timestamp = msg.t ?? 0; // Round to nearest second
        const candle: OHLCData = [
          timestamp,
          Number(msg.o ?? 0),
          Number(msg.h ?? 0),
          Number(msg.l ?? 0),
          Number(msg.c ?? 0),
        ];
        setOhlcv(candle);
      }
    };

    ws.onopen = () => setIsWsReady(true);

    ws.onmessage = handleMessage;

    ws.onclose = () => setIsWsReady(false);

    ws.onerror = () => setIsWsReady(false);

    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    if (!isWsReady) return;
    const ws = wsRef.current;
    if (!ws) return;

    const send = (payload: Record<string, unknown>) => {
      ws.send(JSON.stringify(payload));
    };

    const unsubscribeAll = () => {
      subcribed.current.forEach((channel) => {
        send({
          command: "unsubscribe",
          identifier: JSON.stringify({
            channel,
          }),
        });
      });

      subcribed.current.clear();
    };

    const subscribe = (channel: string, data?: Record<string, unknown>) => {
      if (subcribed.current.has(channel)) return;
      send({
        command: "subscribe",
        identifier: JSON.stringify({ channel }),
      });
      if (data) {
        send({
          command: "message",
          identifier: JSON.stringify({ channel }),
          data: JSON.stringify(data),
        });
      }
    };

    queueMicrotask(() => {
      setPrice(null);
      setTrades([]);
      setOhlcv(null);
      unsubscribeAll();
      subscribe("CGSimplePrice", { coin_id: [coinId], action: "set_tokens" });
    });

    const poolAddress = poolId.replace("_", ":") ?? "";
    if (poolAddress) {
      subscribe("OnchainTrade", {
        "network_id:pool_addresses": [poolAddress],
        actions: "set_pools",
      });

      subscribe("OnchainOhlcv", {
        "network_id:pool_addresses": [poolAddress],
        actions: "set_pools",
        interval: liveInterval,
      });
    }
  }, [coinId, liveInterval, poolId, isWsReady]);

  return {
    price,
    trades,
    ohlcv,
    isConnected: isWsReady,
  };
};
