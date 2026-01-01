export type DailyData = {
  typingSpeed: number; // words per minute
  screenTime: number; // hours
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

export type FormSchema = DailyData;
