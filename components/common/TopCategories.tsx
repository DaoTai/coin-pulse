import { fetcher } from "@/lib/coingecko.actions";
import React from "react";
import DataTable from "./DataTable";
import Image from "next/image";
import { cn, formatCurrency } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

const TopCategories = async () => {
  const categories = await fetcher<Category[]>("/coins/categories");
  const columns: DataTableColumn<Category>[] = [
    {
      header: "Category",
      cellClassName: "category-cell",
      cell: (category) => category.name,
    },
    {
      header: "Top Gainers",
      cell: (category) => {
        return (
          <div className="flex items-baseline gap-2">
            {category.top_3_coins.map((coin, i) => (
              <Image
                key={i}
                src={coin}
                alt={coin}
                width={28}
                height={28}
                className="hover:scale-105  hover:-translate-y-1.5 transition-all ease-in-out duration-300"
              />
            ))}
          </div>
        );
      },
    },
    {
      header: "Market Cap",
      cell: (category) => formatCurrency(category.market_cap),
    },
    {
      header: "24h Volume",
      cell: (category) => formatCurrency(category.volume_24h),
    },
    {
      header: "24h Change",
      cell: (category) => {
        const isTrendingUp = category.market_cap_change_24h > 0;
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
              {Math.abs(category.market_cap_change_24h).toFixed(2)}%
            </div>
          </div>
        );
      },
    },
  ];
  return (
    <div id="top-categories" className=" bg-black/20 p-4 rounded-sm space-y-4">
      <h1 className="px-2 font-semibold text-lg">Top Categories</h1>

      <DataTable
        columns={columns}
        data={categories?.slice(0, 10)}
        rowKey={(_, i) => i}
      />
    </div>
  );
};

export default TopCategories;
