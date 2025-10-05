"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ReferenceLine } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import type { ChartData } from "./price-chart"

const chartConfig = {
  rsi: {
    label: "RSI",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

interface RsiChartProps {
  data: ChartData[]
}

export function RsiChart({ data }: RsiChartProps) {
  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
            left: 0,
            right: 0,
            top: 10,
            bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value, index) => {
            if (index % 5 === 0) {
                return value;
            }
            return "";
          }}
        />
        <YAxis 
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            orientation="right"
        />
        <ChartTooltip cursor={true} content={<ChartTooltipContent indicator="dot" />} />
        <ReferenceLine y={70} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
        <ReferenceLine y={30} stroke="hsl(var(--chart-1))" strokeDasharray="3 3" />
        <defs>
          <linearGradient id="fillRsi" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-rsi)"
              stopOpacity={0.4}
            />
            <stop
              offset="95%"
              stopColor="var(--color-rsi)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="rsi"
          type="natural"
          fill="url(#fillRsi)"
          stroke="var(--color-rsi)"
          strokeWidth={2}
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  )
}
