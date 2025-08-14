
import * as React from "react"
import { cn } from "@/lib/utils";

export function ProgressCircle({ value, className }: { value: number, className?: string }) {
    const r = 54;
    const circ = 2 * Math.PI * r;
    const strokePct = ((100 - value) * circ) / 100;
    return (
        <div className={cn("relative h-24 w-24", className)}>
            <svg className="h-full w-full" viewBox="0 0 120 120">
                <circle
                    className="text-muted"
                    strokeWidth="12"
                    stroke="currentColor"
                    fill="transparent"
                    r={r}
                    cx="60"
                    cy="60"
                />
                <circle
                    className="text-primary"
                    strokeWidth="12"
                    strokeDasharray={circ}
                    strokeDashoffset={strokePct}
                    transform="rotate(-90 60 60)"
                    stroke="currentColor"
                    fill="transparent"
                    r={r}
                    cx="60"
                    cy="60"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
