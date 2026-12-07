import type { Salary } from "@/types/job";

/** 420000 -> "420k", 2800 -> "2,800" */
function compact(value: number): string {
  if (value >= 100_000) return `${Math.round(value / 1000)}k`;
  return value.toLocaleString("en-US");
}

const SYMBOL: Record<Salary["currency"], string> = {
  LKR: "LKR ",
  USD: "$",
  SGD: "SGD ",
};

/** { LKR, 420000, 520000 } -> "LKR 420k–520k" */
export function formatSalaryRange({ currency, min, max }: Salary): string {
  return `${SYMBOL[currency]}${compact(min)}–${compact(max)}`;
}

/** "2026-12-02" -> "2 Dec 2026" (parsed as a local date, not UTC). */
export function formatPostedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** 3912 -> "3,912" */
export function formatCount(value: number): string {
  return value.toLocaleString("en-US");
}
