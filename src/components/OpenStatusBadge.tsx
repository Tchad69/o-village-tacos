"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type Hours } from "@/lib/data";

export default function OpenStatusBadge({
  hours,
  compact = false,
  className = "",
}: {
  hours: Hours;
  compact?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<{ isOpen: boolean; label: string } | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(hours));
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, [hours]);

  if (!status) {
    return (
      <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink/40 shadow-sm ${className}`}>
        Horaires…
      </span>
    );
  }

  const label = compact ? (status.isOpen ? "Ouvert" : "Fermé") : status.label;

  return (
    <span
      title={status.label}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
        status.isOpen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${status.isOpen ? "bg-green-600" : "bg-red-600"}`}
      />
      {label}
    </span>
  );
}
