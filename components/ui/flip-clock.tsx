"use client";

import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import {
  FC,
  HTMLAttributes,
  memo,
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

const flipUnitVariants = cva(
  "relative subpixel-antialiased perspective-[1000px] rounded-md overflow-hidden",
  {
    variants: {
      size: {
        xs: "w-7 min-w-7 h-10 text-xl", // Extra small (narrow phones)
        sm: "w-10 min-w-10 h-14 text-3xl", // Small (Compact UI)
        md: "w-14 min-w-14 h-20 text-5xl", // Medium (Standard sidebar/header)
        lg: "w-17 min-w-17 h-24 text-6xl", // Large (Focus/Hero)
        xl: "w-22 min-w-22 h-32 text-8xl", // Extra Large (Dashboard/Landing)
      },
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background text-foreground",
        muted: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);

interface FlipUnitProps
  extends
    HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof flipUnitVariants> {
  digit: number | string;
}

const commonCardStyle = cn(
  "absolute inset-x-0 overflow-hidden h-1/2 bg-inherit text-inherit",
);

const FlipUnit: FC<FlipUnitProps> = memo(function FlipUnit({
  digit,
  size,
  variant,
  className,
}: FlipUnitProps) {
  const [prevDigit, setPrevDigit] = useState(digit);
  // Derived, not stored: the flap is mid-flight exactly while the incoming
  // digit differs from the one still showing.
  const flipping = digit !== prevDigit;

  useEffect(() => {
    if (!flipping) return;
    // Wait for the full animation (0.3s top + 0.3s bottom) before resetting.
    const timer = setTimeout(() => setPrevDigit(digit), 550); // just under 600ms for smoothness
    return () => clearTimeout(timer);
  }, [digit, flipping]);

  return (
    <div className={cn(flipUnitVariants({ size, variant }), className)}>
      {/* 1. Background Top (The NEW digit waiting) */}
      <div className={cn(commonCardStyle, "rounded-t-lg top-0")}>
        <DigitSpan position="top">{digit}</DigitSpan>
      </div>

      {/* 2. Background Bottom (The OLD digit staying) */}
      <div className={cn(commonCardStyle, "rounded-b-lg translate-y-full")}>
        <DigitSpan position="bottom">{prevDigit}</DigitSpan>
      </div>

      {/* 3. Top Flap (The OLD digit falling down) */}
      <div
        className={cn(
          commonCardStyle,
          "z-20 origin-bottom backface-hidden rounded-t-lg",
          flipping && "animate-flip-top",
        )}
      >
        <DigitSpan position="top">{prevDigit}</DigitSpan>
      </div>

      {/* 4. Bottom Flap (The NEW digit appearing) */}
      <div
        className={cn(
          commonCardStyle,
          "z-10 origin-top backface-hidden rounded-b-lg translate-y-full",
          flipping && "animate-flip-bottom",
        )}
        style={{ transform: "rotateX(90deg)" }}
      >
        <DigitSpan position="bottom">{digit}</DigitSpan>
      </div>

      {/* Center Divider Shadow */}
      <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-background/50 z-30" />
    </div>
  );
});

interface DigitSpanProps {
  children: ReactNode;
  position?: "top" | "bottom";
}

function DigitSpan({ children, position }: DigitSpanProps) {
  return (
    <span
      className={cn(
        "absolute left-0 right-0 w-full flex items-center justify-center",
        // The span should be the full height of the PARENT FlipUnit (200% of the half-card)
        "h-[200%]",
      )}
      style={{
        // If it's the top half, align the full span to the top
        // If it's the bottom half, shift the full span up so its bottom half shows
        top: position === "top" ? "0%" : "-100%",
      }}
    >
      {children}
    </span>
  );
}

const flipClockVariants = cva(
  "relative flex justify-center items-start font-mono font-medium",
  {
    variants: {
      size: {
        xs: "text-xl gap-x-1",
        sm: "text-3xl gap-x-1",
        md: "text-5xl gap-x-2",
        lg: "text-6xl gap-x-2",
        xl: "text-8xl gap-x-3",
      },
      variant: {
        default: "",
        secondary: "",
        destructive: "",
        outline: "",
        muted: "",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);

interface FlipClockProps
  extends
    VariantProps<typeof flipClockVariants>,
    Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  countdown?: boolean;
  /** Accepts a Date, an ISO string, or an epoch ms number. */
  targetDate?: Date | string | number;
  showDays?: "auto" | "always" | "never";
  /** Renders DAYS / HOURS / MINUTES / SECONDS captions under each group. */
  showLabels?: boolean;
  /** Fires once when a countdown reaches zero. */
  onExpire?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

type FlipClockSize = NonNullable<
  VariantProps<typeof flipClockVariants>["size"]
>;

const heightMap: Record<FlipClockSize, string> = {
  xs: "text-xl",
  sm: "text-4xl",
  md: "text-5xl",
  lg: "text-6xl",
  xl: "text-8xl",
};

const separatorPad: Record<FlipClockSize, string> = {
  xs: "h-10",
  sm: "h-14",
  md: "h-20",
  lg: "h-24",
  xl: "h-32",
};

/** Captions are abbreviated at xs so they never widen a digit group. */
const LABELS: Record<FlipClockSize, [string, string, string, string]> = {
  xs: ["Days", "Hrs", "Min", "Sec"],
  sm: ["Days", "Hrs", "Min", "Sec"],
  md: ["Days", "Hours", "Minutes", "Seconds"],
  lg: ["Days", "Hours", "Minutes", "Seconds"],
  xl: ["Days", "Hours", "Minutes", "Seconds"],
};

const ZERO: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function ClockSeparator({ size }: { size?: FlipClockSize }) {
  const s = size ?? "md";
  return (
    <span
      className={cn(
        "flex items-center justify-center opacity-60",
        separatorPad[s],
        heightMap[s],
      )}
      aria-hidden="true"
    >
      :
    </span>
  );
}

function DigitGroup({
  value,
  label,
  size,
  variant,
  keyPrefix,
}: {
  value: string;
  label?: string;
  size?: FlipClockSize;
  variant?: VariantProps<typeof flipUnitVariants>["variant"];
  keyPrefix: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={cn(
          "flex",
          size === "xs" || size === "sm"
            ? "gap-x-1"
            : size === "xl"
              ? "gap-x-3"
              : "gap-x-2",
        )}
      >
        {value.split("").map((digit, i) => (
          <FlipUnit
            key={`${keyPrefix}-${i}`}
            digit={digit}
            size={size}
            variant={variant}
          />
        ))}
      </div>
      {label ? (
        <span className="font-mono text-[9px] font-medium tracking-[0.24em] uppercase text-muted-foreground">
          {label}
        </span>
      ) : null}
    </div>
  );
}

const FlipClock = ({
  countdown = false,
  targetDate,
  size,
  variant,
  showDays = "auto",
  showLabels = false,
  onExpire,
  className,
  ...props
}: FlipClockProps) => {
  // Normalise to a primitive so the effect below is not re-run on every
  // render just because the parent passed a fresh `new Date(...)`.
  const targetMs = useMemo(() => {
    if (targetDate === undefined) return undefined;
    const t = new Date(targetDate).getTime();
    return Number.isNaN(t) ? undefined : t;
  }, [targetDate]);

  // Start at all-zeros on BOTH server and client so hydration matches, then
  // spin up to the real value on mount. The spin-up reads as intentional.
  const [time, setTime] = useState<TimeLeft>(ZERO);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    let fired = false;

    const sync = () => {
      const next = getTime(countdown, targetMs);
      setTime((prev) =>
        prev.seconds === next.seconds &&
        prev.minutes === next.minutes &&
        prev.hours === next.hours &&
        prev.days === next.days
          ? prev
          : next,
      );

      if (countdown && targetMs !== undefined) {
        const done = Date.now() >= targetMs;
        setExpired(done);
        if (done && !fired) {
          fired = true;
          onExpire?.();
        }
      }
    };

    sync();
    // 250ms heartbeat catches the second rollover without a visible stutter.
    const timer = setInterval(sync, 250);
    return () => clearInterval(timer);
  }, [countdown, targetMs, onExpire]);

  const resolvedSize: FlipClockSize = size ?? "md";
  const labels = LABELS[resolvedSize];

  const daysStr = String(time.days).padStart(2, "0");
  const hoursStr = String(time.hours).padStart(2, "0");
  const minutesStr = String(time.minutes).padStart(2, "0");
  const secondsStr = String(time.seconds).padStart(2, "0");

  const shouldShowDays =
    countdown &&
    (showDays === "always" ||
      (showDays === "auto" && (time.days > 0 || !expired)));

  return (
    <div
      className={cn(flipClockVariants({ size, variant }), className)}
      aria-live="polite"
      data-expired={expired ? "" : undefined}
      {...props}
    >
      <span className="sr-only">
        {countdown
          ? `${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`
          : `${time.hours}:${time.minutes}:${time.seconds}`}
      </span>

      {shouldShowDays && (
        <>
          <DigitGroup
            keyPrefix="d"
            value={daysStr}
            label={showLabels ? labels[0] : undefined}
            size={resolvedSize}
            variant={variant}
          />
          <ClockSeparator size={resolvedSize} />
        </>
      )}

      <DigitGroup
        keyPrefix="h"
        value={hoursStr}
        label={showLabels ? labels[1] : undefined}
        size={resolvedSize}
        variant={variant}
      />
      <ClockSeparator size={resolvedSize} />

      <DigitGroup
        keyPrefix="m"
        value={minutesStr}
        label={showLabels ? labels[2] : undefined}
        size={resolvedSize}
        variant={variant}
      />
      <ClockSeparator size={resolvedSize} />

      <DigitGroup
        keyPrefix="s"
        value={secondsStr}
        label={showLabels ? labels[3] : undefined}
        size={resolvedSize}
        variant={variant}
      />
    </div>
  );
};

function getTime(countdown: boolean, targetMs?: number): TimeLeft {
  const now = new Date();

  // Real-time Clock Mode
  if (!countdown) {
    return {
      days: 0,
      hours: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
    };
  }

  // Countdown Mode
  if (targetMs === undefined) return ZERO;
  const diff = Math.max(0, targetMs - now.getTime());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default FlipClock;
