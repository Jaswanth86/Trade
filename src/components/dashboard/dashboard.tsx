"use client";

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { TOKENS, addDataPoint, generateInitialData } from '@/lib/data';
import { TokenSelector } from './token-selector';
import { PriceChart, type ChartData } from './price-chart';
import { RsiChart } from './rsi-chart';
import { StatCards } from './stat-cards';
import { CandlestickChart, Waves } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { summarizeRecentTrades } from '@/ai/flows/summarize-recent-trades';
import { TradeSummaryCard } from './trade-summary-card';

export function Dashboard() {
  const [selectedTokenAddress, setSelectedTokenAddress] = useState(TOKENS[0].address);
  const [data, setData] = useState<ChartData[]>([]);
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);

  useEffect(() => {
    setData(generateInitialData(selectedTokenAddress));

    const interval = setInterval(() => {
      setData(currentData => addDataPoint(currentData));
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedTokenAddress]);

  const getSummary = useCallback(async () => {
    if (data.length > 0) {
      setIsSummaryLoading(true);
      try {
        const result = await summarizeRecentTrades({
          tokenAddress: selectedTokenAddress,
          tradeData: JSON.stringify(data),
        });
        setSummary(result.summary);
      } catch (error) {
        console.error("Error fetching trade summary:", error);
        setSummary("Could not load trade summary.");
      } finally {
        setIsSummaryLoading(false);
      }
    }
  }, [selectedTokenAddress, data]);

  useEffect(() => {
    getSummary(); // Initial fetch
    const summaryInterval = setInterval(getSummary, 300000); // 5 minutes

    return () => clearInterval(summaryInterval);
  }, [getSummary]);

  const selectedToken = useMemo(
    () => TOKENS.find(token => token.address === selectedTokenAddress) || TOKENS[0],
    [selectedTokenAddress]
  );
  
  const latestData = data[data.length - 1];
  const previousData = data[data.length - 2];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b shrink-0 bg-card/80 backdrop-blur-lg sm:px-6">
        <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Waves className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter font-headline text-foreground">
            Trade Flow Analytics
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
        <div className="space-y-6">
            <div className='space-y-1'>
                <h2 className="text-2xl font-bold tracking-tight font-headline">
                    {selectedToken.name} Token
                </h2>
                <p className="text-sm text-muted-foreground font-code max-w-md truncate">{selectedToken.address}</p>
            </div>

            <StatCards latestData={latestData} previousData={previousData} />
            
            <Separator />

            <TradeSummaryCard summary={summary} isLoading={isSummaryLoading} />
            
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="p-4 border rounded-lg shadow-sm bg-card">
                    <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-headline">
                        <CandlestickChart className="w-5 h-5 text-muted-foreground" />
                        Price Chart (SOL)
                    </h3>
                    <div className="h-80">
                        <PriceChart data={data} />
                    </div>
                </div>
                <div className="p-4 border rounded-lg shadow-sm bg-card">
                    <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-headline">
                        <Waves className="w-5 h-5 text-muted-foreground"/>
                        RSI (14-period)
                    </h3>
                    <div className="h-80">
                        <RsiChart data={data} />
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
