import { type DailyData, type BaselineData, type DriftData } from './types';

export function calculateBaseline(entries: DailyData[]): BaselineData {
  const total = entries.reduce(
    (acc, entry) => {
      acc.typingSpeed += entry.typingSpeed;
      acc.screenTime += entry.screenTime;
      acc.nightUsage += entry.nightUsage;
      return acc;
    },
    { typingSpeed: 0, screenTime: 0, nightUsage: 0 }
  );

  return {
    typingSpeed: total.typingSpeed / entries.length,
    screenTime: total.screenTime / entries.length,
    nightUsage: total.nightUsage / entries.length,
  };
}

export function calculateDrift(baseline: BaselineData, current: DailyData): DriftData {
  const typingSpeedDrop = baseline.typingSpeed > 0
    ? Math.max(0, ((baseline.typingSpeed - current.typingSpeed) / baseline.typingSpeed) * 100)
    : 0;

  const nightUsageIncrease = baseline.nightUsage > 0
    ? Math.max(0, ((current.nightUsage - baseline.nightUsage) / baseline.nightUsage) * 100)
    : current.nightUsage > 0 ? 100 : 0;
  
  const screenTimeChange = baseline.screenTime > 0
    ? ((current.screenTime - baseline.screenTime) / baseline.screenTime) * 100
    : current.screenTime > 0 ? 100 : 0;

  // Screen time change contributes to score whether it goes up or down significantly
  const screenTimeScoreFactor = Math.abs(screenTimeChange);

  const score =
    typingSpeedDrop * 0.4 +
    nightUsageIncrease * 0.3 +
    screenTimeScoreFactor * 0.3;

  const healthDriftScore = Math.round(Math.min(100, Math.max(0, score)));

  return {
    healthDriftScore,
    typingSpeedDrop: Math.round(typingSpeedDrop),
    nightUsageIncrease: Math.round(nightUsageIncrease),
    screenTimeChange: Math.round(screenTimeChange),
  };
}

export function getDriftScoreColor(score: number): {
  indicator: string;
  text: string;
  description: string;
} {
  if (score <= 30) {
    return {
      indicator: 'bg-green-500',
      text: 'text-green-500',
      description: 'Normal',
    };
  }
  if (score <= 60) {
    return {
      indicator: 'bg-yellow-500',
      text: 'text-yellow-500',
      description: 'Mild Drift',
    };
  }
  return {
    indicator: 'bg-red-500',
    text: 'text-red-500',
    description: 'High Risk',
  };
}
