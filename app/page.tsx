import TopCategories from "@/components/common/TopCategories";
import TradingViewWidget from "@/components/common/TradingViewWidget";
import CoinOverview from "@/components/sections/home/CoinOverview";
import TrendingCoins from "@/components/sections/home/TrendingCoins";
import { Suspense } from "react";

const Page = async () => {
  return (
    <main className="p-2 min-h-screen">
      <div className="mx-auto container">
        <section className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <Suspense fallback={<div>Loading Overview...</div>}>
            <CoinOverview />
          </Suspense>
          <Suspense fallback={<div>Loading Trending...</div>}>
            <TrendingCoins />
          </Suspense>
        </section>
        <section className="w-full mt-7 space-y-4">
          <Suspense fallback={<div>Loading Top Categories...</div>}>
            <TopCategories />
          </Suspense>
          <TradingViewWidget />
        </section>
      </div>
    </main>
  );
};

export default Page;
