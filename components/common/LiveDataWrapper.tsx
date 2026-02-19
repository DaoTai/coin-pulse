"use client";
import React from "react";
import { Separator } from "../ui/separator";
import CandleStickChart from "./CandleStickChart";
import { useCoinGeckoSocket } from "@/hooks/useCoingeckoSocket";
import { cn, formatCurrency, timeAgo } from "@/lib/utils";
import DataTable from "./DataTable";
import CoinHeader from "../sections/coin/CoinHeader";

interface Props {
  coinId: string;
  poolId: string;
  coin: CoinDetailsData;
  coinOHLCData: OHLCData[];
}

const LiveDataWrapper = ({ coin, coinId, coinOHLCData, poolId }: Props) => {
  const { trades, ohlcv } = useCoinGeckoSocket({ coinId, poolId });
  const [liveInterval, setLiveInterval] = React.useState<"1s" | "1m">("1s");
  const tradeColumns: DataTableColumn<Trade>[] = [
    {
      header: "Price",
      cell: (trade) => (trade.price ? formatCurrency(trade.price) : "-"),
    },
    {
      header: "Amount",
      cell: (trade) => Number(trade.amount).toFixed(4) ?? "-",
    },
    {
      header: "Value",
      cell: (trade) =>
        trade.value ? formatCurrency(Number(trade.value)) : "-",
    },
    {
      header: "Buy/Sell",
      cell: (trade) => (
        <span
          className={cn(trade.type === "b" ? "text-green-500" : "text-red-500")}
        >
          {trade.type === "b" ? "Buy" : "Sell"}
        </span>
      ),
    },
    {
      header: "Time",
      cell: (trade) => (trade.timestamp ? timeAgo(trade.timestamp) : "-"),
    },
  ];

  return (
    <section id="live-data-wrapper" className="space-y-4 py-4">
      <CoinHeader
        imageUrl={coin?.image?.large || ""}
        name={coin?.name || ""}
        livePrice={coin.market_data.current_price.usd}
        livePriceChangePercentage24h={
          coin.market_data.price_change_24h_in_currency.usd
        }
        livePriceChangePercentage30d={
          coin.market_data.price_change_percentage_30d_in_currency.usd
        }
        priceChange24h={coin.market_data.price_change_24h}
      />
      <Separator />
      <div className="p-4 rounded-sm border bg-neutral-800 border-white/10">
        <CandleStickChart
          coinId={coinId}
          data={coinOHLCData}
          mode="live"
          liveOhlcv={ohlcv}
          liveInterval={liveInterval}
          setLiveInterval={(interval) => setLiveInterval(interval)}
        >
          <h4 className="text-2xl font-medium">Trend Overview</h4>
        </CandleStickChart>
      </div>
      <Separator />
      {
        <div className="overflow-x-auto">
          <DataTable
            columns={tradeColumns}
            data={trades}
            rowKey={(_, i) => i}
          />
        </div>
      }
    </section>
  );
};

export default LiveDataWrapper;
