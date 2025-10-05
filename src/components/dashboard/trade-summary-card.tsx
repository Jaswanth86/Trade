"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot } from "lucide-react";

interface TradeSummaryCardProps {
    summary: string;
    isLoading: boolean;
}

export function TradeSummaryCard({ summary, isLoading }: TradeSummaryCardProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <Bot className="w-5 h-5 text-primary" />
                    AI Trade Summary
                </CardTitle>
                <CardDescription>Get an AI-generated summary of the latest trading activity.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        {summary}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
