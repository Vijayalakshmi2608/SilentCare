import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getDriftScoreColor } from '@/lib/analysis';
import { DriftData, DailyData } from '@/lib/types';
import { RefreshCw, TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';
import { TypingIcon } from './icons/typing-icon';
import { ScreenTimeIcon } from './icons/screen-time-icon';
import { NightUsageIcon } from './icons/night-usage-icon';
import { TrendsChart } from './trends-chart';

interface DashboardProps extends DriftData {
  recommendation: string;
  onReset: () => void;
  chartData: DailyData[];
}

export function Dashboard({
  healthDriftScore,
  typingSpeedDrop,
  nightUsageIncrease,
  screenTimeChange,
  recommendation,
  onReset,
  chartData,
}: DashboardProps) {
  const colorInfo = getDriftScoreColor(healthDriftScore);

  const getChangeInfo = (value: number) => {
    if (value > 0) return { color: 'text-yellow-500', Icon: TrendingUp };
    if (value < 0) return { color: 'text-green-500', Icon: TrendingDown };
    return { color: 'text-muted-foreground', Icon: null };
  };

  const typingChangeInfo = getChangeInfo(-typingSpeedDrop); // drop is negative change
  const nightUsageChangeInfo = getChangeInfo(nightUsageIncrease);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in-50">
      <div className="text-center">
        <p className="text-sm font-medium text-muted-foreground">Health Drift Score</p>
        <div className="relative mx-auto my-2 h-32 w-32">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            <circle
              className="text-muted/20"
              stroke="currentColor"
              strokeWidth="10"
              cx="50"
              cy="50"
              r="45"
              fill="transparent"
            />
            <circle
              className={colorInfo.text}
              stroke="currentColor"
              strokeWidth="10"
              cx="50"
              cy="50"
              r="45"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={2 * Math.PI * 45 * (1 - healthDriftScore / 100)}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${colorInfo.text}`}>{healthDriftScore}</span>
            <span className={`text-sm font-semibold ${colorInfo.text}`}>{colorInfo.description}</span>
          </div>
        </div>
      </div>
      
      {chartData && chartData.length > 1 && (
        <div>
           <h3 className="text-lg font-semibold mb-3 text-center">7-Day Trend</h3>
           <TrendsChart data={chartData} />
        </div>
      )}


      <div>
        <h3 className="text-lg font-semibold mb-3 text-center">What Changed Today?</h3>
        <ul className="space-y-3">
          <li className="flex items-center gap-4">
            <TypingIcon className="h-10 w-10 flex-shrink-0" />
            <div className="flex-grow">
              <p className="font-medium">Typing Speed</p>
              <p className="text-sm text-muted-foreground">Drop from baseline</p>
            </div>
            <span className={`text-lg font-semibold ${typingChangeInfo.color}`}>
              {typingSpeedDrop}%
            </span>
          </li>
          <li className="flex items-center gap-4">
            <ScreenTimeIcon className="h-10 w-10 flex-shrink-0" />
            <div className="flex-grow">
              <p className="font-medium">Screen Time</p>
              <p className="text-sm text-muted-foreground">Change from baseline</p>
            </div>
            <span className={`text-lg font-semibold ${screenTimeChange > 0 ? 'text-yellow-500' : 'text-green-500'}`}>
              {screenTimeChange > 0 ? '+' : ''}{screenTimeChange}%
            </span>
          </li>
          <li className="flex items-center gap-4">
            <NightUsageIcon className="h-10 w-10 flex-shrink-0" />
            <div className="flex-grow">
              <p className="font-medium">Late-Night Usage</p>
              <p className="text-sm text-muted-foreground">Increase from baseline</p>
            </div>
            <span className={`text-lg font-semibold ${nightUsageChangeInfo.color}`}>
              {nightUsageIncrease > 0 ? '+' : ''}{nightUsageIncrease}%
            </span>
          </li>
        </ul>
      </div>

      <Card className="bg-primary/10 border-primary/20">
        <CardHeader className="flex-row items-center gap-3 space-y-0">
          <Lightbulb className="h-6 w-6 text-primary" />
          <CardTitle className="text-primary">Actionable Insight</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90">{recommendation}</p>
        </CardContent>
      </Card>

      <div className="text-center mt-4">
        <Button variant="ghost" onClick={onReset}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Log Another Day
        </Button>
      </div>
    </div>
  );
}
