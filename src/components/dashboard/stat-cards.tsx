"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowUp, Minus, TrendingUp } from "lucide-react";
import type { ChartData } from "./price-chart";
import { cn } from "@/lib/utils";

interface StatCardsProps {
    latestData: ChartData | undefined;
    previousData: ChartData | undefined;
}

const StatCard = ({ title, value, change, unit, formatter }: { title: string; value: number; change: number, unit?: string, formatter: (value: number) => string }) => {
    const isPositive = change > 0;
    const isNegative = change < 0;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{formatter(value)} {unit}</div>
                <p className={cn(
                    "text-xs text-muted-foreground flex items-center",
                    isPositive && "text-primary",
                    isNegative && "text-destructive",
                )}>
                    {isPositive && <ArrowUp className="w-4 h-4 mr-1" />}
                    {isNegative && <ArrowDown className="w-4 h-4 mr-1" />}
                    {!isPositive && !isNegative && <Minus className="w-4 h-4 mr-1" />}
                    {change.toFixed(2)}% from last
                </p>
            </CardContent>
        </Card>
    );
};

export function StatCards({ latestData, previousData }: StatCardsProps) {
    const price = latestData?.price ?? 0;
    const prevPrice = previousData?.price ?? 0;
    const priceChange = prevPrice > 0 ? ((price - prevPrice) / prevPrice) * 100 : 0;

    const rsi = latestData?.rsi ?? 0;
    const prevRsi = previousData?.rsi ?? 0;
    const rsiChange = prevRsi > 0 ? ((rsi - prevRsi) / prevRsi) * 100 : 0;
    
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <StatCard 
                title="Current Price" 
                value={price} 
                change={priceChange}
                unit="SOL"
                formatter={(v) => v.toExponential(4)}
            />
            <StatCard 
                title="Current RSI" 
                value={rsi} 
                change={rsiChange}
                formatter={(v) => v.toFixed(2)}
            />
        </div>
    );
}
