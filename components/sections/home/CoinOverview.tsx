/* eslint-disable react-hooks/error-boundaries */
import CandleStickChart from "@/components/common/CandleStickChart";
import { fetcher } from "@/lib/coingecko.actions";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";

const CoinOverview = async () => {
  try {
    const [coin, coinOHLCData] = await Promise.all([
      fetcher<CoinDetailsData>("/coins/bitcoin", {
        dex_pair_format: "symbol",
      }),
      fetcher<OHLCData[]>("/coins/bitcoin/ohlc", {
        vs_currency: "usd",
        days: 1,
        // interval: "hourly",
        precision: "full",
      }),
    ]);
    return (
      <div id="coin-overview" className=" bg-black/20 p-4 rounded-sm">
        <CandleStickChart data={coinOHLCData} coinId="bitcoin">
          <div className="flex items-center gap-2">
            <Image
              src={coin.image.large}
              alt="Bitcoin"
              width={42}
              height={42}
            />
            <div>
              <p className="text-neutral-400">
                {coin.name} / {coin.symbol.toUpperCase()}
              </p>
              <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
            </div>
          </div>
        </CandleStickChart>
      </div>
    );
  } catch (error) {
    console.error("Error fetching coin details:", error);
    return <p>Error</p>;
  }
};

export default CoinOverview;
