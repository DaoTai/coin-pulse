import LiveDataWrapper from "@/components/common/LiveDataWrapper";
import CoinCoverter from "@/components/sections/coin/CoinCoverter";
import { Separator } from "@/components/ui/separator";
import { fetcher, getPools } from "@/lib/coingecko.actions";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const Page = async ({ params }: NextPageProps) => {
  const { id } = await params;
  let coinData: CoinDetailsData;
  let coinOHLCData: OHLCData[];
  try {
    const [coinDataRes, coinOHLCDataRes] = await Promise.all([
      fetcher<CoinDetailsData>(`/coins/${id}`, {
        dex_pair_format: "contract_address",
      }),
      fetcher<OHLCData[]>(`/coins/${id}/ohlc`, {
        vs_currency: "usd",
        days: 1,
        precision: "full",
      }),
    ]);

    coinData = coinDataRes;
    coinOHLCData = coinOHLCDataRes;

    const platform = coinData.asset_platform_id
      ? coinData.detail_platforms?.[coinData.asset_platform_id]
      : null;

    const network = platform?.geckoterminal_url?.split("/")[3] || null;
    const contractAddress = platform?.contract_address || null;

    const pool = await getPools(id, network, contractAddress);

    const coinDetails = [
      {
        label: "Market Cap",
        value: formatCurrency(coinData.market_data.market_cap.usd),
      },
      {
        label: "Market Cap Rank",
        value: `# ${coinData.market_data.market_cap_rank}`,
      },
      {
        label: "Total Volume",
        value: formatCurrency(coinData.market_data.total_volume.usd),
      },
      {
        label: "Website",
        value: "-",
        link: coinData.links.homepage[0],
        linkText: "Homepage",
      },
      {
        label: "Explorer",
        value: "-",
        link: coinData.links.blockchain_site[0],
        linkText: "View Explorer",
      },
      {
        label: "Community",
        value: "-",
        link: coinData.links.subreddit_url,
        linkText: "Community",
      },
    ];
    return (
      <main id="coin-details-page" className="mx-auto container ">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-4">
          <section className="space-y-4 sm:col-span-2">
            <LiveDataWrapper
              coinId={id}
              poolId={pool.id}
              coin={coinData}
              coinOHLCData={coinOHLCData}
            />

            <p>Exchange Listings</p>
          </section>

          <section className="space-y-4 sm:col-span-1">
            <CoinCoverter
              symbol={coinData.symbol}
              icon={coinData.image.small}
              priceList={coinData.market_data.current_price}
            />

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium text-2xl">Coin detail</h4>
              <ul className="space-y-4">
                {coinDetails.map(({ label, value, link, linkText }, index) => {
                  return (
                    <li
                      key={index}
                      className="space-y-2 bg-neutral-800 p-2 py-4 rounded-md border border-white/10"
                    >
                      <p className="font-semibold">{label}</p>
                      {link ? (
                        <div className="flex gap-2 items-center  text-green-500">
                          <Link href={link} target="_blank">
                            {linkText || label}
                          </Link>
                          <ArrowUpRight width={16} height={16} />
                        </div>
                      ) : (
                        <p className="text-base font-medium">{value}</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>
      </main>
    );
  } catch (error) {
    return (
      <p className="p-4 text-center text-red-500">Having something wrong</p>
    );
  }
};

export default Page;
