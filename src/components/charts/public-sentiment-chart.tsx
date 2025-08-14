
"use client"

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts"
import { ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { name: "Positive", value: 45, color: "hsl(var(--chart-2))" },
  { name: "Neutral", value: 30, color: "hsl(var(--chart-3))" },
  { name: "Negative", value: 25, color: "hsl(var(--destructive))" },
]

export function PublicSentimentChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Tooltip
            cursor={{fill: 'hsl(var(--muted))'}}
            content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={50}
          paddingAngle={5}
          labelLine={false}
        >
            {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}
