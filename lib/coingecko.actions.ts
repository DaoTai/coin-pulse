"use server";

import qs from "query-string";

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL || !API_KEY) {
  throw new Error("Missing COINGECKO_BASE_URL or COINGECKO_API_KEY");
}

export async function fetcher<T>(
  endpoint: string,
  params?: Record<string, string | number | undefined> | undefined,
  revalidate = 60
): Promise<T> {
  const url = qs.stringifyUrl(
    {
      url: `${BASE_URL}/${endpoint}`,
      query: params,
    },
    { skipEmptyString: true, skipNull: true }
  );

  const response = await fetch(url, {
    headers: {
      x_cg_demo_api_key: API_KEY,
      "Content-Type": "application/json",
    } as Record<string, string>,
    next: { revalidate },
  });

  if (!response.ok) {
    const errorBody: unknown = await response.json().catch(() => ({}));
    throw new Error(`API Error: ${response.status}: ${errorBody}`);
  }
  return response.json();
}

export async function getPools(
  id: string,
  network?: string | null,
  contractAddress?: string | null
): Promise<PoolData> {
  const fallback: PoolData = {
    id: "",
    address: "",
    name: "",
    network: "",
  };
  if (network && contractAddress) {
    try {
      const poolData = await fetcher<{ data: PoolData[] }>(
        `/onchain/networks/${network}/contracts/${contractAddress}/pools`
      );
      return poolData.data?.[0] ?? fallback;
    } catch (error) {
      console.error("Failed to fetch pool data: ", error);
      return fallback;
    }
  }
  try {
    const poolData = await fetcher<{ data: PoolData[] }>(
      `/onchain/search/pools`,
      {
        query: id,
      }
    );
    return poolData.data?.[0] ?? fallback;
  } catch (error) {
    return fallback;
  }
}
