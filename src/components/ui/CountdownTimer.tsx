"use client";

import { useEffect, useState } from "react";
import {
  getCountdownRemaining,
  padCountdownUnit,
  type CountdownRemaining,
} from "@/lib/countdown";

interface CountdownTimerProps {
  targetIso: string;
  expiredLabel: string;
  compact?: boolean;
}

export function CountdownTimer({
  targetIso,
  expiredLabel,
  compact = false,
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState<CountdownRemaining | null>(null);

  useEffect(() => {
    const update = () => {
      setRemaining(getCountdownRemaining(targetIso));
    };

    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetIso]);

  if (remaining?.isExpired) {
    return (
      <span className="text-xs font-medium text-amber-offer sm:text-sm">
        {expiredLabel}
      </span>
    );
  }

  const units = [
    { label: "ثانية", value: remaining ? padCountdownUnit(remaining.seconds) : "--" },
    { label: "دقيقة", value: remaining ? padCountdownUnit(remaining.minutes) : "--" },
    { label: "ساعة", value: remaining ? padCountdownUnit(remaining.hours) : "--" },
    { label: "يوم", value: remaining ? padCountdownUnit(remaining.days) : "--" },
  ];

  return (
    <div
      dir="ltr"
      aria-label="الوقت المتبقي على انتهاء العرض"
      className="inline-flex items-center gap-1.5"
    >
      {units.map((unit, index) => (
        <div key={unit.label} className="inline-flex items-center gap-1.5">
          <div
            className={`inline-flex flex-col items-center justify-center rounded-lg border border-white/10 bg-navy-surface ${
              compact ? "min-w-[38px] px-1.5 py-1" : "min-w-[46px] px-2 py-1.5"
            }`}
          >
            <span
              className={`font-bold leading-none text-white tabular-nums ${
                compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
              }`}
            >
              {unit.value}
            </span>
            <span className="mt-0.5 text-[10px] leading-none text-muted-dark">
              {unit.label}
            </span>
          </div>
          {index < units.length - 1 ? (
            <span
              aria-hidden="true"
              className="text-xs font-bold text-amber-offer"
            >
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}