// @/app/actions.ts
'use server';
import { generatePersonalizedRecommendation } from '@/ai/flows/generate-personalized-recommendation';
import { analyzeBehavioralTrends } from '@/ai/flows/analyze-trends-flow';
import { generateChallenges } from '@/ai/flows/generate-challenges-flow';
import { generateWellbeingTips } from '@/ai/flows/generate-wellbeing-tips-flow';
import { predictHealthDrift } from '@/ai/flows/predict-health-drift-flow';
import { generateShareableMessage } from '@/ai/flows/generate-shareable-message-flow';
import type { DriftData, DailyData, GenerateChallengesOutput, GenerateWellbeingTipsOutput, PredictHealthDriftOutput, GenerateShareableMessageOutput } from '@/lib/types';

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

export async function getChallenges(driftData: DriftData): Promise<GenerateChallengesOutput> {
    const input = {
      healthDriftScore: driftData.healthDriftScore,
      typingSpeedDrop: driftData.typingSpeedDrop,
      nightUsageIncrease: driftData.nightUsageIncrease,
      screenTimeChange: driftData.screenTimeChange,
    };
    return generateChallenges(input);
}

export async function getWellbeingTips(dailyData: DailyData): Promise<GenerateWellbeingTipsOutput> {
    return generateWellbeingTips(dailyData);
}

export async function getHealthDriftPrediction(data: (DailyData & { day: number })[]): Promise<PredictHealthDriftOutput> {
    return predictHealthDrift(data);
}

export async function getShareableMessage(achievement: string): Promise<GenerateShareableMessageOutput> {
    return generateShareableMessage({ achievement });
}
