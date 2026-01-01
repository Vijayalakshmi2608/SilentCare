// @/app/actions.ts
'use server';
import { generatePersonalizedRecommendation } from '@/ai/flows/generate-personalized-recommendation';
import { analyzeBehavioralTrends } from '@/ai/flows/analyze-trends-flow';
import type { DriftData, DailyData } from '@/lib/types';

export async function getRecommendation(driftData: DriftData): Promise<string> {
  try {
    const input = {
      healthDriftScore: driftData.healthDriftScore,
      typingSpeedDrop: driftData.typingSpeedDrop,
      nightUsageIncrease: driftData.nightUsageIncrease,
      screenTimeChange: driftData.screenTimeChange,
    };
    const result = await generatePersonalizedRecommendation(input);
    return result.recommendation;
  } catch (error) {
    console.error('AI recommendation failed:', error);
    // Provide a safe, generic fallback recommendation
    return "Consider taking a short break to stretch or walk around. A little movement can help clear your mind and reduce stress.";
  }
}

export async function getTrendAnalysis(data: (DailyData & { day: number })[]) {
    return analyzeBehavioralTrends(data);
}
