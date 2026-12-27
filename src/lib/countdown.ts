export interface CountdownRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function getCountdownRemaining(
  targetIso: string,
  nowMs: number = Date.now(),
): CountdownRemaining {
  const targetMs = Date.parse(targetIso);

  if (Number.isNaN(targetMs) || targetMs <= nowMs) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
    };
  }

  const diffSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
  };
}

export function padCountdownUnit(value: number): string {
  return String(value).padStart(2, "0");
}