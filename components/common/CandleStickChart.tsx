"use client";
import {
  convertOHLCData,
  LIVE_INTERVAL_BUTTONS,
  PERIOD_BUTTONS,
  PERIOD_CONFIG,
} from "@/constants";
import { fetcher } from "@/lib/coingecko.actions";
import { cn, getCandleConfig, getChartConfig } from "@/lib/utils";
import {
  CandlestickSeries,
  createChart,
  IChartApi,
  ISeriesApi,
} from "lightweight-charts";
import React, { useEffect, useRef, useState, useTransition } from "react";

interface Props {
  children: React.ReactNode;
  data: OHLCData[];
  coinId: string;
  height?: number;
  initialPeriod?: string;
  mode?: "historical" | "live";
  liveOhlcv?: OHLCData | null;
  liveInterval?: "1s" | "1m";
  setLiveInterval?: (interval: "1s" | "1m") => void;
}

const CandleStickChart = ({
  children,
  coinId,
  data,
  height = 360,
  initialPeriod = "daily",
  liveInterval,
  mode,
  setLiveInterval,
  liveOhlcv = null,
}: Props) => {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const prevOhlcDataLength = useRef<number>(data.length);

  const [period, setPeriod] = useState(initialPeriod);
  const [ohlcData, setOhlcData] = useState<OHLCData[]>(data ?? []);
  const [isPending, startTransition] = useTransition();

  const fetchOHLCData = async (selectedPeriod: Period) => {
    try {
      const { days } = PERIOD_CONFIG[selectedPeriod];

      const newData = await fetcher<OHLCData[]>(`/coins/${coinId}/ohlc`, {
        vs_currency: "usd",
        days,
        precision: "full",
      });
      startTransition(() => {
        setOhlcData(newData ?? []);
      });
    } catch (error) {
      console.error("Failed to fetch OHLC data: ", error);
    }
  };

  const handlePeriodChange = (newPeriod: Period) => {
    if (newPeriod === period) return;
    startTransition(async () => {
      setPeriod(newPeriod);
      await fetchOHLCData(newPeriod);
    });
  };

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) return;
    const showTime = ["daily", "weekly", "monthly"].includes(period);
    const chart = createChart(container, {
      ...getChartConfig(container.clientWidth, height, showTime),
    });
    const series = chart.addSeries(CandlestickSeries, getCandleConfig());

    const convertedToSeconds = ohlcData.map((item) => {
      return [
        Math.floor(item[0] / 1000),
        item[1],
        item[2],
        item[3],
        item[4],
      ] as OHLCData;
    });

    series.setData(convertOHLCData(convertedToSeconds));
    chart.timeScale().fitContent(); //Ensure chart is fully visible
    chartRef.current = chart;
    candleSeriesRef.current = series;

    //Update chart width on window resize
    const observer = new ResizeObserver((entries) => {
      if (!entries.length) return;
      chart.applyOptions({ width: entries[0].contentRect.width });
    });

    observer.observe(container);
    return () => {
      chart.remove();
      observer.disconnect();
      chartRef.current = null;
      candleSeriesRef.current = null;
    };
  }, [height, period]);

  useEffect(() => {
    if (!candleSeriesRef.current) return;
    const convertedToSeconds = ohlcData.map((item) => {
      return [
        Math.floor(item[0] / 1000),
        item[1],
        item[2],
        item[3],
        item[4],
      ] as OHLCData;
    });
    let merged: OHLCData[];

    if (liveOhlcv) {
      const liveTimestamp = liveOhlcv[0];
      const lastHistoricalCandle =
        convertedToSeconds[convertedToSeconds.length - 1];
      if (lastHistoricalCandle && liveTimestamp === lastHistoricalCandle[0]) {
        merged = [...convertedToSeconds.slice(0, -1), liveOhlcv];
      } else {
        merged = [...convertedToSeconds, liveOhlcv];
      }
    } else {
      merged = convertedToSeconds;
    }
    merged.sort((a, b) => a[0] - b[0]);
    const conveted = convertOHLCData(merged);

    const dataChanged = prevOhlcDataLength.current !== ohlcData.length;
    if (dataChanged || mode === "historical") {
      candleSeriesRef.current.setData(conveted);
      chartRef.current?.timeScale().fitContent();
    }
  }, [ohlcData, period, liveOhlcv, mode]);

  return (
    <div id="candlestick-chart">
      <div className="chart-header space-y-4 mb-4">
        <div className="flex-1">{children}</div>
        <div className="button-group">
          <span className="text-sm mx-2 font-medium text-purple-100/50">
            Period:{" "}
          </span>
          {PERIOD_BUTTONS.map(({ label, value }) => (
            <button
              disabled={isPending}
              key={value}
              className={cn("config-button", {
                "bg-green-600": period === value,
              })}
              onClick={() => {
                handlePeriodChange(value);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {liveInterval && (
          <div className="button-group">
            <span className="text-sm mx-2 font-medium text-purple-100/50">
              Update frequency:
            </span>
            {LIVE_INTERVAL_BUTTONS.map(({ label, value }) => {
              return (
                <button
                  key={value}
                  className={cn(
                    "config-button",
                    liveInterval === value ? "bg-green-600" : "bg-gray-700"
                  )}
                  onClick={() => setLiveInterval?.(value)}
                  disabled={isPending}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="chart" style={{ height }} ref={chartContainerRef}></div>
    </div>
  );
};

export default CandleStickChart;
