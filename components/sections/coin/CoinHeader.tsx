import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
import Image from "next/image";

interface Props {
  name: string;
  imageUrl: string;
  livePrice: number;
  livePriceChangePercentage24h: number;
  livePriceChangePercentage30d: number;
  priceChange24h: number;
}

const CoinHeader = ({
  imageUrl,
  livePrice,
  name,
  livePriceChangePercentage24h,
  livePriceChangePercentage30d,
  priceChange24h,
}: Props) => {
  const isTrendingUp = livePriceChangePercentage24h > 0;
  const isThirtyDayTrendingUp = livePriceChangePercentage30d > 0;
  const isPriceChangeUp = priceChange24h > 0;
  const stats = [
    {
      label: "Today",
      value: livePriceChangePercentage24h,
      isUp: isTrendingUp,
      formmater: (value: number) => `${value.toFixed(2)}%`,
      showIcon: true,
    },
    {
      label: "30 days",
      value: livePriceChangePercentage30d,
      isUp: isThirtyDayTrendingUp,
      formmater: (value: number) => `${value.toFixed(2)}%`,
      showIcon: true,
    },
    {
      label: "Price change (24h)",
      value: priceChange24h,
      isUp: isPriceChangeUp,
      formmater: (value: number) => `${value.toFixed(2)}%`,
      showIcon: false,
    },
  ];

  return (
    <div id="coin-header" className="space-y-4">
      <h3 className="text-2xl font-medium">{name}</h3>
      <div className=" flex items-center gap-4">
        <Image alt={name} src={imageUrl} width={48} height={48} />
        <div className="flex gap-4">
          <h1>{formatCurrency(livePrice)}</h1>
          <Badge
            className={cn(
              isTrendingUp ? "bg-green-600" : "bg-red-600",
              "text-white"
            )}
          >
            {livePriceChangePercentage24h.toFixed(2)}%
            {isTrendingUp ? (
              <TrendingUp width={16} height={16} />
            ) : (
              <TrendingDown width={16} height={16} />
            )}
          </Badge>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-3 divide-x divide-white/10 gap-4">
        {stats.map(({ label, value, isUp, formmater, showIcon }, index) => (
          <li key={index} className="space-y-1">
            <p className="text-slate-400">{label}</p>
            <div className={cn(isUp ? "text-green-600" : "text-red-600")}>
              {formmater(value)}
              {showIcon &&
                (isUp ? (
                  <TrendingUp
                    width={16}
                    height={16}
                    className="inline-block ml-1"
                  />
                ) : (
                  <TrendingDown
                    width={16}
                    height={16}
                    className="inline-block ml-1"
                  />
                ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CoinHeader;
