
"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { name: "Jan", completed: 8 },
  { name: "Feb", completed: 12 },
  { name: "Mar", completed: 5 },
  { name: "Apr", completed: 15 },
  { name: "May", completed: 9 },
  { name: "Jun", completed: 18 },
]

const chartConfig = {
  completed: {
    label: "Completed",
    color: "hsl(var(--primary))",
  },
}

export function SchemeCompletionChart() {
  return (
    <ChartContainer config={chartConfig} className="w-full h-[200px]">
        <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
            <XAxis
            dataKey="name"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            />
            <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
            />
            <Tooltip
                cursor={{fill: 'hsl(var(--muted))'}}
                content={<ChartTooltipContent />}
            />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={[4, 4, 0, 0]} />
        </BarChart>
        </ResponsiveContainer>
    </ChartContainer>
  )
}
