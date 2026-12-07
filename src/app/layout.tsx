import { ScrollToTopOnLoad } from "@/components/layout";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { cn } from "@/lib/cn";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HireXpace — Where job seekers and recruiters meet",
  description:
    "Search real jobs from real teams in Sri Lanka and remote. Apply in minutes with your CV and always know where your application stands.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(roboto.variable, "h-full")}>
      <body className="flex min-h-full flex-col">
        <ScrollToTopOnLoad />
        {children}
      </body>
    </html>
  );
}
