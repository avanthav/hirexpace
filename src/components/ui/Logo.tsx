import Image from "next/image";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/cn";

export interface LogoProps {
  /** `dark` for navy surfaces, `light` for white surfaces. */
  variant?: "dark" | "light";
  /** Preload the image (use for the logo above the fold). */
  preload?: boolean;
  className?: string;
}

export function Logo({ variant = "dark", preload = false, className }: LogoProps) {
  const { src, width, height } = BRAND.logo[variant];
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={BRAND.name}
      preload={preload}
      className={cn("h-7 w-auto", className)}
    />
  );
}
