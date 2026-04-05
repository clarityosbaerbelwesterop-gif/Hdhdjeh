"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  subtitle?: string;
}

export function KPICard({ title, value, change, changeType, icon: Icon, subtitle }: KPICardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-card/80">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight">{value}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
            changeType === "positive" && "bg-emerald-500/10 text-emerald-500",
            changeType === "negative" && "bg-red-500/10 text-red-500",
            changeType === "neutral" && "bg-muted text-muted-foreground"
          )}
        >
          {change}
        </span>
        <span className="text-xs text-muted-foreground">vs. Vormonat</span>
      </div>
    </div>
  );
}
