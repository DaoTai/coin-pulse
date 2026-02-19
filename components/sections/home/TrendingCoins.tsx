import DataTable from "@/components/common/DataTable";
import { fetcher } from "@/lib/coingecko.actions";
import { cn, formatCurrency } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const columns: DataTableColumn<TrendingCoin>[] = [
  {
    header: "Name",
    cellClassName: "name-cell",
    cell: (coin) => {
      const item = coin.item;
      return (
        <Link href={`/coins/${item.id}`} className="flex items-center gap-2">
          <Image
            src={item.large}
            alt={item.name}
            width={36}
            height={36}
            className="rounded-full border border-primary"
          />
          <p>{item.name}</p>
        </Link>
      );
    },
  },
  {
    header: "24 Change",
    cellClassName: "name-cell",
    cell: (coin) => {
      const item = coin.item;
      const isTrendingUp = item.data.price_change_percentage_24h.usd > 0;

      return (
        <div
          className={cn(
            "price-change",
            isTrendingUp ? "text-green-600" : "text-red-600  "
          )}
        >
          <div className="flex gap-1">
            {isTrendingUp ? (
              <TrendingUp width={16} height={16} />
            ) : (
              <TrendingDown width={16} height={16} />
            )}
            {Math.abs(item.data.price_change_percentage_24h.usd).toFixed(2)}%
          </div>
        </div>
      );
    },
  },
  {
    header: "Price",
    cellClassName: "price-cell",
    cell: (coin) => formatCurrency(coin.item.data.price),
  },
];

const TrendingCoins = async () => {
  let trendingCoins;
  try {
    trendingCoins = await fetcher<{ coins: TrendingCoin[] }>(
      "/search/trending",
      undefined,
      300
    );
  } catch (error) {
    console.error("Error fetching trending coins:", error);
    return <p>Error</p>;
  }

  return (
    <div id="trending-coins" className=" bg-black/20 p-4 rounded-sm space-y-4">
      {/* Trending coins */}
      <h1 className="font-semibold text-lg px-2">Trending Coins</h1>
      <DataTable
        columns={columns}
        data={trendingCoins.coins.slice(0, 6) || []}
        rowKey={(coin) => coin.item.id}
        headerCellClassName="py-3"
        bodyCellClassName="py-3"
      />
    </div>
  );
};

export default TrendingCoins;
