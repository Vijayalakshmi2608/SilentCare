'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ShieldCheck, RefreshCw } from 'lucide-react';
import { DataInputForm } from '@/components/data-input-form';
import { Dashboard } from '@/components/dashboard';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { type DailyData, type BaselineData, type DriftData, type FormSchema } from '@/lib/types';
import { calculateBaseline, calculateDrift } from '@/lib/analysis';
import { getRecommendation } from '@/app/actions';
import { Logo } from '@/components/icons/logo';
import { ShareFeature } from '@/components/share-feature';

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [dailyEntries, setDailyEntries] = useLocalStorage<DailyData[]>('dailyEntries', []);
  const [baseline, setBaseline] = useLocalStorage<BaselineData | null>('baseline', null);
  const [result, setResult] = useState<{ driftData: DriftData; recommendation: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFormSubmit = async (data: FormSchema) => {
    setIsLoading(true);
    const newEntry: DailyData = {
      typingSpeed: Number(data.typingSpeed),
      screenTime: Number(data.screenTime) * 60, // Convert hours to minutes
      nightUsage: Number(data.nightUsage),
    };
    const newEntries = [...dailyEntries, newEntry];
    setDailyEntries(newEntries);

    let currentBaseline = baseline;
    if (!currentBaseline && newEntries.length >= 3) {
      currentBaseline = calculateBaseline(newEntries.slice(0, 3));
      setBaseline(currentBaseline);
    }

    if (currentBaseline) {
      const driftData = calculateDrift(currentBaseline, newEntry);
      const recommendation = await getRecommendation(driftData);
      setResult({ driftData, recommendation });
    }
    setIsLoading(false);
  };

  const handleReset = () => {
    setDailyEntries([]);
    setBaseline(null);
    setResult(null);
  };
  
  const daysToShow = dailyEntries.slice(-7);

  const daysRemaining = baseline ? 0 : Math.max(0, 3 - dailyEntries.length);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <Card className="w-full max-w-md shadow-2xl shadow-primary/10">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Logo className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">Silent Sentinel</CardTitle>
          </div>
          <CardDescription>
            On-device behavioral intelligence for mental well-being.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? (
            result ? (
              <Dashboard
                {...result.driftData}
                recommendation={result.recommendation}
                onReset={handleReset}
                chartData={daysToShow}
              />
            ) : (
              <>
                <DataInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
                {daysRemaining > 0 && (
                  <p className="mt-4 text-center text-sm text-muted-foreground">
                    Please enter data for{' '}
                    <span className="font-semibold text-primary">{daysRemaining} more day{daysRemaining > 1 ? 's' : ''}</span> to
                    establish your baseline.
                  </p>
                )}
              </>
            )
          ) : (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
        </CardContent>
        {isClient && (
          <CardFooter className="flex-col gap-4">
            {result && <ShareFeature />}
            {dailyEntries.length > 0 && !result && (
              <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
                <RefreshCw className="mr-2 h-4 w-4" /> Reset All Data
              </Button>
            )}
          </CardFooter>
        )}
      </Card>
      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="h-5 w-5 text-green-500" />
        <p>Silent Sentinel operates fully on your device. No data is stored online or shared.</p>
      </div>
    </main>
  );
}
