type OHLCData = [number, number, number, number, number];
type Period =
  | "daily"
  | "weekly"
  | "monthly"
  | "3months"
  | "6months"
  | "yearly"
  | "max";
interface NextPageProps {
  params: Promise<{ [key: string]: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

interface CandlestickChartProps {
  data?: OHLCData[];
  liveOhlcv?: OHLCData | null;
  coinId: string;
  height?: number;
  children?: React.ReactNode;
  mode?: "historical" | "live";
  initialPeriod?: unknown;
  liveInterval: "1s" | "1m";
  setLiveInterval: (inverval: "1s" | "1m") => void;
}

interface ConverterProps {
  symbol: string;
  icon: string;
  priceList: Record<string, number>;
}

interface DataTableColumn<T> {
  header: React.ReactNode;
  cell: (row: T, index: number) => React.ReactNode;
  headerClassName?: string;
  cellClassName?: string;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => React.Key;
  tableClassName?: string;
  headerRowClassName?: string;
  headerCellClassName?: string;
  bodyRowClassName?: string;
  bodyCellClassName?: string;
}

interface TrendingCoin {
  item: TrendingCoinItem;
}

interface TrendingCoinItem {
  id: string;
  coin_id: number;
  name: string;
  symbol: string;
  market_cap_rank: number;
  thumb: string;
  small: string;
  large: string;
  slug: string;
  price_btc: number;
  score: number;
  data: TrendingCoinData;
}

interface TrendingCoinData {
  price: number;
  price_btc: string;
  price_change_percentage_24h: Record<string, number>;
  market_cap: string;
  market_cap_btc: string;
  total_volume: string;
  total_volume_btc: string;
  sparkline: string;
  content?: Content;
}

interface Content {
  title: string;
  description: string;
}

interface CoinDetailsData {
  id: string;
  symbol: string;
  name: string;
  web_slug: string;
  asset_platform_id: any;
  platforms: Platforms;
  detail_platforms: Record<string, any>;
  block_time_in_minutes: number;
  hashing_algorithm: string;
  categories: string[];
  categories_details: CategoriesDetail[];
  preview_listing: boolean;
  public_notice: any;
  additional_notices: any[];
  localization: Localization;
  description: Description;
  links: Links;
  image: Image;
  country_origin: string;
  genesis_date: string;
  sentiment_votes_up_percentage: number;
  sentiment_votes_down_percentage: number;
  watchlist_portfolio_users: number;
  market_cap_rank: number;
  market_cap_rank_with_rehypothecated: number;
  market_data: MarketData;
  community_data: CommunityData;
  developer_data: DeveloperData;
  status_updates: any[];
  last_updated: string;
  tickers: Ticker[];
}

interface Platforms {
  "": string;
}

interface CategoriesDetail {
  id: string;
  name: string;
}

interface Localization {
  en: string;
  de: string;
}

interface Description {
  en: string;
  de: string;
}

interface Links {
  homepage: string[];
  whitepaper: string;
  blockchain_site: string[];
  official_forum_url: string[];
  chat_url: string[];
  announcement_url: string[];
  snapshot_url: any;
  twitter_screen_name: string;
  facebook_username: string;
  bitcointalk_thread_identifier: any;
  telegram_channel_identifier: string;
  subreddit_url: string;
  repos_url: ReposUrl;
}

interface ReposUrl {
  github: string[];
  bitbucket: any[];
}

interface Image {
  thumb: string;
  small: string;
  large: string;
}

interface MarketData {
  current_price: {
    usd: number;
    [x: string]: number;
  };
  total_value_locked: any;
  mcap_to_tvl_ratio: any;
  fdv_to_tvl_ratio: any;
  roi: any;
  ath: Record<string, number>;
  ath_change_percentage: AthChangePercentage;
  ath_date: AthDate;
  atl: Atl;
  atl_change_percentage: AtlChangePercentage;
  atl_date: AtlDate;
  market_cap: { [x: string]: number };
  market_cap_rank: number;
  market_cap_rank_with_rehypothecated: number;
  fully_diluted_valuation: FullyDilutedValuation;
  market_cap_fdv_ratio: number;
  total_volume: { [x: string]: number };
  high_24h: High24h;
  low_24h: Low24h;
  price_change_24h: number;
  price_change_percentage_24h: number;
  price_change_percentage_7d: number;
  price_change_percentage_14d: number;
  price_change_percentage_30d: number;
  price_change_percentage_60d: number;
  price_change_percentage_200d: number;
  price_change_percentage_1y: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  price_change_24h_in_currency: Record<string, number>;
  price_change_percentage_1h_in_currency: Record<string, number>;
  price_change_percentage_24h_in_currency: Record<string, number>;
  price_change_percentage_7d_in_currency: Record<string, number>;
  price_change_percentage_14d_in_currency: Record<string, number>;
  price_change_percentage_30d_in_currency: Record<string, number>;
  price_change_percentage_60d_in_currency: Record<string, number>;
  price_change_percentage_200d_in_currency: Record<string, number>;
  price_change_percentage_1y_in_currency: Record<string, number>;
  market_cap_change_24h_in_currency: Record<string, number>;
  market_cap_change_percentage_24h_in_currency: Record<string, number>;
  total_supply: number;
  max_supply: number;
  circulating_supply: number;
  last_updated: string;
}

interface CommunityData {
  facebook_likes: any;
  reddit_average_posts_48h: number;
  reddit_average_comments_48h: number;
  reddit_subscribers: number;
  reddit_accounts_active_48h: number;
  telegram_channel_user_count: any;
}

interface DeveloperData {
  forks: number;
  stars: number;
  subscribers: number;
  total_issues: number;
  closed_issues: number;
  pull_requests_merged: number;
  pull_request_contributors: number;
  code_additions_deletions_4_weeks: CodeAdditionsDeletions4Weeks;
  commit_count_4_weeks: number;
  last_4_weeks_commit_activity_series: any[];
}

interface CodeAdditionsDeletions4Weeks {
  additions: number;
  deletions: number;
}

interface Ticker {
  base: string;
  target: string;
  market: Market;
  last: number;
  volume: number;
  converted_last: ConvertedLast;
  converted_volume: ConvertedVolume;
  trust_score: any;
  bid_ask_spread_percentage: number;
  timestamp: string;
  last_traded_at: string;
  last_fetch_at: string;
  is_anomaly: boolean;
  is_stale: boolean;
  trade_url: string;
  token_info_url: any;
  coin_id: string;
  target_coin_id: string;
}

interface Market {
  name: string;
  identifier: string;
  has_trading_incentive: boolean;
}

interface ConvertedLast {
  btc: number;
  eth: number;
  usd: number;
}

interface ConvertedVolume {
  btc: number;
  eth: number;
  usd: number;
}

interface Category {
  id: string;
  name: string;
  market_cap: number;
  market_cap_change_24h: number;
  content: string;
  top_3_coins_id: string[];
  top_3_coins: string[];
  volume_24h: number;
  updated_at: string;
}

interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  roi: any;
  last_updated: string;
  market_cap_rank_with_rehypothecated: number;
}

interface OnchainSimpleTokenPrice {
  n: string;
  ta: string;
  p: number;
  pp: number;
  m: number;
  v: number;
  t: number;
  i: number;
}

interface CGSimplePrice {
  c: string;
  i: string;
  m: number;
  p: number;
  pp: number;
  t: number;
  v: number;
}

interface OnchainTrade {
  c: string;
  n: string;
  pa: string;
  tx: string;
  ty: string;
  to: string;
  toq: string;
  vo: string;
  pc: string;
  pu: string;
  t: number;
}

interface OnchainOHLCV {
  ch: string;
  n: string;
  pa: string;
  to: string;
  i: string;
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
  t: number;
}

interface WebSocketMessage
  extends OnchainSimpleTokenPrice,
    CGSimplePrice,
    OnchainTrade,
    OnchainOHLCV {
  type: string;
  identifier: string;
  data: any;
}

interface ExtendedPriceData {
  usd: number | undefined;
  coin: number | undefined;
  price: number | undefined;
  change24h: number | undefined;
  marketCap: number | undefined;
  volume24h: number | undefined;
  timestamp: number | undefined;
}

interface Trade {
  price: number;
  value: string;
  type: string;
  amount: string;
  timestamp: number;
}

interface PoolData {
  id: string;
  address: string;
  name: string;
  network: string;
}
