import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, currency: "USD" | "EUR" | "GBP" | "AED" | "JPY" = "USD"): string {
  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", AED: "AED ", JPY: "¥" };
  if (value >= 1_000_000) {
    return `${symbols[currency]}${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 2)}M`;
  }
  if (value >= 1_000) {
    return `${symbols[currency]}${(value / 1_000).toFixed(0)}K`;
  }
  return `${symbols[currency]}${value.toLocaleString()}`;
}

export function formatPriceFull(value: number, currency: "USD" | "EUR" | "GBP" | "AED" | "JPY" = "USD"): string {
  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", AED: "AED ", JPY: "¥" };
  return `${symbols[currency]}${value.toLocaleString("en-US")}`;
}

export function formatRef(id: string): string {
  return `RZ-${id.toUpperCase()}`;
}

export function pad(n: number, width = 2): string {
  return n.toString().padStart(width, "0");
}
