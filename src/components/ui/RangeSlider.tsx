import { useId, type HTMLAttributes } from "react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";

export interface RangeSliderProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  hideLabel?: boolean;
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  /** Formats the value boxes and the screen reader value. */
  formatValue?: (value: number) => string;
  /** Accessible names of the two thumbs, prefixed to `label`. */
  thumbLabels?: [string, string];
}

/*
 * Thumb is 24px below lg (touch) and 18px from lg. The track is inset by half
 * a thumb so the fill lines up with the thumb centres.
 */
const RANGE_INPUT = cn(
  "pointer-events-none absolute inset-x-0 top-1/2 h-6 w-full -translate-y-1/2 appearance-none bg-transparent lg:h-4.5",
  "focus-visible:outline-none range-track:h-full range-track:bg-transparent",
  "thumb:pointer-events-auto thumb:box-border thumb:size-6 thumb:cursor-grab thumb:appearance-none thumb:rounded-full lg:thumb:size-4.5",
  "thumb:border-2 thumb:border-primary thumb:bg-surface thumb:shadow-xs",
  "focus-visible:thumb:outline-2 focus-visible:thumb:outline-offset-2 focus-visible:thumb:outline-focus",
);

/** Two-thumb range made of two layered native range inputs. */
export function RangeSlider({
  label,
  hideLabel = false,
  min,
  max,
  step = 1,
  value,
  onValueChange,
  formatValue = formatCount,
  thumbLabels = ["Minimum", "Maximum"],
  className,
  ...props
}: RangeSliderProps) {
  const id = useId();
  const [low, high] = value;
  const percent = (n: number) => ((n - min) / (max - min)) * 100;
  // When the low thumb is in the upper half it must sit on top, or it could
  // get stuck under the high thumb at the maximum.
  const lowOnTop = low > (min + max) / 2;

  return (
    <div role="group" aria-labelledby={`${id}-label`} className={cn("flex flex-col gap-3", className)} {...props}>
      <span id={`${id}-label`} className={cn("text-caption text-fg-muted", hideLabel && "sr-only")}>
        {label}
      </span>

      <div className="relative h-6">
        <div className="absolute inset-x-3 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-line lg:inset-x-2.25">
          {/* SVG attributes position the fill without inline styles. */}
          <svg aria-hidden className="block size-full">
            <rect
              x={`${percent(low)}%`}
              width={`${percent(high) - percent(low)}%`}
              height="100%"
              className="fill-primary"
            />
          </svg>
        </div>
        <input
          id={`${id}-min`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label={`${thumbLabels[0]} ${label}`}
          aria-valuetext={formatValue(low)}
          onChange={(event) => onValueChange([Math.min(Number(event.target.value), high - step), high])}
          className={cn(RANGE_INPUT, lowOnTop ? "z-20" : "z-10")}
        />
        <input
          id={`${id}-max`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label={`${thumbLabels[1]} ${label}`}
          aria-valuetext={formatValue(high)}
          onChange={(event) => onValueChange([low, Math.max(Number(event.target.value), low + step)])}
          className={cn(RANGE_INPUT, lowOnTop ? "z-10" : "z-20")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { key: "min", value: low },
          { key: "max", value: high },
        ].map((box) => (
          <output
            key={box.key}
            htmlFor={`${id}-${box.key}`}
            aria-live="off"
            className="rounded-md border border-line bg-surface px-2.5 py-2 text-caption text-fg tabular"
          >
            {formatValue(box.value)}
          </output>
        ))}
      </div>
    </div>
  );
}
