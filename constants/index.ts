import { Time } from "lightweight-charts";

export const PERIOD_CONFIG: Record<
  Period,
  { days: number | string; interval?: "hourly" | "daily" }
> = {
  weekly: { days: 7, interval: "hourly" },
  daily: { days: 1, interval: "hourly" },
  monthly: { days: 30, interval: "hourly" },
  "3months": { days: 90, interval: "daily" },
  "6months": { days: 180, interval: "daily" },
  yearly: { days: 365 },
  max: { days: "max" },
};

export const PERIOD_BUTTONS: { value: Period; label: string }[] = [
  { value: "weekly", label: "1W" },
  { value: "daily", label: "1D" },
  { value: "monthly", label: "1M" },
  { value: "3months", label: "3M" },
  { value: "6months", label: "6M" },
  { value: "yearly", label: "1Y" },
  //   { value: "max", label: "MAX" },
];

export const LIVE_INTERVAL_BUTTONS: { value: "1s" | "1m"; label: string }[] = [
  { value: "1s", label: "1s" },
  { value: "1m", label: "1m" },
];

export function convertOHLCData(data: OHLCData[]) {
  return data
    .map((d) => ({
      time: d[0] as Time,
      open: d[1],
      high: d[2],
      low: d[3],
      close: d[4],
    }))
    .filter(
      (item, index, arr) => index === 0 || item.time !== arr[index - 1].time,
    );
}
