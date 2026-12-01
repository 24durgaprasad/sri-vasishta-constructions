import Image from "next/image";
import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  className?: string;
  imageClassName?: string;
  tone?: "dark" | "light";
  variant?: "horizontal" | "stacked";
  priority?: boolean;
}

export function BrandMark({
  className,
  imageClassName,
  tone = "dark",
  variant = "horizontal",
  priority = true,
}: BrandMarkProps) {
  const isHorizontal = variant === "horizontal";
  const src = isHorizontal
    ? tone === "light"
      ? "/brand/logo-horizontal-reversed.png"
      : "/brand/logo-horizontal-color.png"
    : tone === "light"
      ? "/brand/logo-reversed-tight.png"
      : "/brand/logo-color-tight.png";

  const width = isHorizontal ? 841 : 500;
  const height = isHorizontal ? 240 : 437;

  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={src}
        alt="Sri Vasishta Constructions"
        width={width}
        height={height}
        priority={priority}
        className={cn(
          isHorizontal
            ? "h-11 sm:h-12 w-auto max-w-[16.25rem] object-contain"
            : "h-14 w-auto max-w-[11.25rem] object-contain",
          imageClassName,
        )}
      />
    </span>
  );
}
