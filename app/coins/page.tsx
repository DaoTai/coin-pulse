import CoinsPagination from "@/components/common/CoinsPagination";
import DataTable from "@/components/common/DataTable";
import { fetcher } from "@/lib/coingecko.actions";
import { cn, formatCurrency } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const columns: DataTableColumn<CoinMarketData>[] = [
  {
    header: "Rank",
    cell: (row) => (
      <Link
        href={`/coins/${row.id}`}
        aria-label="View coin"
        className="text-neutral-300 hover:underline"
      >
        #{row.market_cap_rank}
      </Link>
    ),
  },
  {
    header: "Token",
    cell: (row) => {
      return (
        <div className="flex items-center gap-2">
          <img
            src={row.image}
            alt={row.name}
            width={36}
            height={36}
            className="rounded-full border"
          />
          <span className="font-medium">
            {row.name} ({row.symbol.toUpperCase()})
          </span>
        </div>
      );
    },
  },
  {
    header: "Price",
    cell: (row) => formatCurrency(row.current_price),
  },
  {
    header: "24h Change",
    cell: (row) => {
      const isTrendingUp = row.price_change_percentage_24h >= 0;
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
            {Math.abs(row.price_change_percentage_24h).toFixed(2)}%
          </div>
        </div>
      );
    },
  },
  {
    header: "Market Cap",
    cell: (row) => formatCurrency(row.market_cap),
  },
];

const Page = async ({ params, searchParams }: NextPageProps) => {
  const { page } = await searchParams;
  const currentPage = page ? parseInt(page as string, 10) : 1;
  const perPage = 10;
  let coinsData: CoinMarketData[] = [];
  try {
    coinsData = await fetcher<CoinMarketData[]>("/coins/markets", {
      vs_currency: "usd",
      order: "market_cap_desc",
      perPage,
      page: currentPage,
      sparkline: "false",
      price_change_percentage: "24h",
    });
  } catch (error) {
    console.error("Error fetching trending coins:", error);
    return <p className="text-center text-destructive">Error</p>;
  }
  const hasMorePages = coinsData.length === perPage;
  const estimatedTotalPages =
    currentPage >= 100 ? Math.ceil(currentPage / 100) * 100 + 100 : 100;

  return (
    <div className="p-2 pb-4 bg-foreground text-white min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold py-4 ">All Coins </h1>

        <DataTable
          columns={columns}
          data={coinsData}
          rowKey={(row) => row.id}
        />
        <CoinsPagination
          hasMorePages={hasMorePages}
          currentPage={currentPage}
          totalPages={estimatedTotalPages}
        />
      </div>
    </div>
  );
};

export default Page;
