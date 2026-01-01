export type DailyData = {
  typingSpeed: number; // words per minute
  screenTime: number; // minutes
  nightUsage: number; // minutes
};

export type BaselineData = {
  typingSpeed: number;
  screenTime: number;
  nightUsage: number;
};

export type DriftData = {
  healthDriftScore: number;
  typingSpeedDrop: number;
  nightUsageIncrease: number;
  screenTimeChange: number; // as percentage
};

export type FormSchema = {
  typingSpeed: string;
  screenTime: string;
  nightUsage: string;
};

export type Challenge = {
    name: string;
    points: number;
};
  
export type GenerateChallengesOutput = {
    challenge1: Challenge;
    challenge2: Challenge;
    challenge3: Challenge;
};

export type Tip = {
    action: string;
    message: string;
};

export type GenerateWellbeingTipsOutput = {
    tip1: Tip;
    tip2: Tip;
};

export type PredictionDay = {
    score: number;
    tip: string;
};

export type PredictHealthDriftOutput = {
    day8: PredictionDay;
    day9: PredictionDay;
    day10: PredictionDay;
};

export type GenerateShareableMessageOutput = {
    sentence1: string;
    sentence2: string;
};
