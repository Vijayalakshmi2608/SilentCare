export type DailyData = {
  typingSpeed: number; // words per minute
  screenTime: number; // hours or minutes, be consistent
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
  typingSpeed: number;
  screenTime: number;
  nightUsage: number;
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
