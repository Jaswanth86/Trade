"use client";

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { TOKENS } from '@/lib/data';
import { TokenSelector } from './token-selector';
import { PriceChart, type ChartData } from './price-chart';
import { RsiChart } from './rsi-chart';
import { StatCards } from './stat-cards';
import { CandlestickChart, Waves, Activity } from 'lucide-react';
import { summarizeRecentTrades } from '@/ai/flows/summarize-recent-trades';
import { TradeSummaryCard } from './trade-summary-card';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useToast } from '@/hooks/use-toast';

export function Dashboard() {
  const [selectedTokenAddress, setSelectedTokenAddress] = useState(TOKENS[0].address);
  const [data, setData] = useState<ChartData[]>([]);
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(`/api/trading-data?tokenAddress=${selectedTokenAddress}`);
      if (!response.ok) {
        throw new Error('Failed to fetch trading data');
      }
      const newData = await response.json();
      setData(newData);
    } catch (error) {
      console.error("Error fetching trading data:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch trading data from the server.",
      });
    }
  }, [selectedTokenAddress, toast]);

  useEffect(() => {
    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 2000); // Fetch new data every 2 seconds

    return () => clearInterval(interval);
  }, [fetchData]);
  
  const getSummary = useCallback(async (tradeData: ChartData[]) => {
    if (tradeData.length > 0) {
      setIsSummaryLoading(true);
      try {
        const result = await summarizeRecentTrades({
          tokenAddress: selectedTokenAddress,
          tradeData: JSON.stringify(tradeData),
        });
        setSummary(result.summary);
      } catch (error) {
        console.error("Error fetching trade summary:", error);
        setSummary("Could not load trade summary.");
      } finally {
        setIsSummaryLoading(false);
      }
    }
  }, [selectedTokenAddress]);

  useEffect(() => {
    // Initial fetch for summary
    if (data.length > 0) {
      getSummary(data);
    }

    const summaryInterval = setInterval(() => {
      // Pass the current data to getSummary without making it a dependency
      setData(currentData => {
        getSummary(currentData);
        return currentData;
      });
    }, 300000); // 5 minutes

    return () => clearInterval(summaryInterval);
  }, [selectedTokenAddress, getSummary]); // Reruns only when token changes

  const selectedToken = useMemo(
    () => TOKENS.find(token => token.address === selectedTokenAddress) || TOKENS[0],
    [selectedTokenAddress]
  );
  
  const latestData = data[data.length - 1];
  const previousData = data[data.length - 2];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b shrink-0 bg-background/80 backdrop-blur-lg sm:px-6">
        <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Activity className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter font-headline text-foreground">
            Trade Flow
            </h1>
        </div>
        <div className="flex items-center gap-4">
          <TokenSelector
            tokens={TOKENS}
            selectedTokenAddress={selectedTokenAddress}
            setSelectedTokenAddress={setSelectedTokenAddress}
          />
        </div>
      </header>
      <main className="flex-1 p-4 overflow-auto sm:p-6">
        <div className="space-y-8">
            <div className='space-y-1'>
                <h2 className="text-3xl font-bold tracking-tight font-headline">
                    {selectedToken.name}
                </h2>
                <p className="text-sm text-muted-foreground font-mono">{selectedToken.address}</p>
            </div>

            <StatCards latestData={latestData} previousData={previousData} />
            
            <div className="grid gap-6 xl:grid-cols-3">
              <div className="space-y-6 xl:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg font-semibold font-headline">
                            <CandlestickChart className="w-5 h-5 text-muted-foreground" />
                            Price Chart (SOL)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-96">
                        <PriceChart data={data} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg font-semibold font-headline">
                            <Waves className="w-5 h-5 text-muted-foreground"/>
                            RSI (14-period)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-96">
                        <RsiChart data={data} />
                    </CardContent>
                </Card>
              </div>
              <div className="space-y-6 xl:col-span-1">
                <TradeSummaryCard summary={summary} isLoading={isSummaryLoading} />
              </div>
            </div>
        </div>
      </main>
    </div>
  );
}
