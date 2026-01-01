'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { DailyData } from '@/lib/types';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const chartConfig = {
  typingSpeed: {
    label: 'Typing Speed (WPM)',
    color: 'hsl(var(--chart-1))',
  },
  screenTime: {
    label: 'Screen Time (min)',
    color: 'hsl(var(--chart-2))',
  },
  nightUsage: {
    label: 'Night Usage (min)',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

const formatData = (data: DailyData[]) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date().getDay();
  
  return data.map((entry, index) => {
    // This logic assumes entries are sequential days ending today.
    // A more robust solution might use date-fns to format dates.
    const dayIndex = (today - (data.length - 1 - index) + 7) % 7;
    return {
      day: days[dayIndex],
      ...entry,
    };
  });
};

export function TrendsChart({ data }: { data: DailyData[] }) {
  const formattedData = formatData(data);
  
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={formattedData} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <defs>
            <linearGradient id="fillTypingSpeed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.typingSpeed.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.typingSpeed.color} stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="fillScreenTime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.screenTime.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.screenTime.color} stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="fillNightUsage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.nightUsage.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.nightUsage.color} stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <Area
            dataKey="screenTime"
            type="monotone"
            yAxisId="left"
            fill="url(#fillScreenTime)"
            stroke={chartConfig.screenTime.color}
            stackId="1"
          />
          <Area
            dataKey="typingSpeed"
            type="monotone"
            yAxisId="right"
            fill="url(#fillTypingSpeed)"
            stroke={chartConfig.typingSpeed.color}
            stackId="2"
          />
          <Area
            dataKey="nightUsage"
            type="monotone"
            yAxisId="left"
            fill="url(#fillNightUsage)"
            stroke={chartConfig.nightUsage.color}
            stackId="1"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
