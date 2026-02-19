import { clsx, type ClassValue } from "clsx";
import {
  CandlestickSeriesPartialOptions,
  ChartOptions,
  ColorType,
  DeepPartial,
} from "lightweight-charts";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export const getChartConfig = (
  width: number,
  height: number,
  showTime: boolean = true
): DeepPartial<ChartOptions> => {
  return {
    width,
    height,
    layout: {
      background: {
        type: ColorType.Solid,
        color: "#111827", // Dark background
      },
      textColor: "#d1d5db", // Light gray text
    },
    grid: {
      vertLines: {
        color: "#1f2937", // Subtle grid lines
      },
      horzLines: {
        color: "#1f2937",
      },
    },
    crosshair: {
      mode: 0, // Normal crosshair
      vertLine: {
        color: "#6b7280",
        width: 1,
        style: 2, // Dashed
        labelBackgroundColor: "#374151",
      },
      horzLine: {
        color: "#6b7280",
        width: 1,
        style: 2,
        labelBackgroundColor: "#374151",
      },
    },
    timeScale: {
      borderColor: "#374151",
      timeVisible: showTime,
      secondsVisible: false,
    },
    rightPriceScale: {
      borderColor: "#374151",
    },
    localization: {
      priceFormatter: (price: number) => {
        return price.toLocaleString("en-US", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        });
      },
    },
  };
};

// Candlestick series configuration function
export const getCandleConfig = (
  upColor: string = "#10b981",
  downColor: string = "#ef4444"
): CandlestickSeriesPartialOptions => {
  return {
    upColor,
    downColor,
    borderUpColor: upColor,
    borderDownColor: downColor,
    wickUpColor: upColor,
    wickDownColor: downColor,
    priceFormat: {
      type: "price",
      precision: 0,
      minMove: 1,
    },
  };
};

export const buildPageNumbers = (
  currentPage: number,
  totalPages: number
): number[] => {
  const MAX_VISIBLE_PAGES = 5;
  const pageNumbers: number[] = [];
  if (totalPages <= MAX_VISIBLE_PAGES) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  }
  pageNumbers.push(1);
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) {
    pageNumbers.push(-1); // Indicate ellipsis
  }
  for (let i = start; i <= end; i++) {
    pageNumbers.push(i);
  }
  if (end < totalPages - 1) {
    pageNumbers.push(-1); // Indicate ellipsis
  }
  pageNumbers.push(totalPages);
  return pageNumbers;
};

export const timeAgo = (timestamp: number): string => {
  const now = Date.now();
  const secondsAgo = Math.floor((now - timestamp) / 1000);
  if (secondsAgo < 60) {
    return `${secondsAgo} seconds ago`;
  } else if (secondsAgo < 3600) {
    const minutes = Math.floor(secondsAgo / 60);
    return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  } else if (secondsAgo < 86400) {
    const hours = Math.floor(secondsAgo / 3600);
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  } else {
    const days = Math.floor(secondsAgo / 86400);
    return `${days} day${days > 1 ? "s" : ""} ago`;
  }
};
