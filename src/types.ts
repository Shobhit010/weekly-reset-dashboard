export type Mood = 'calm' | 'happy' | 'neutral' | 'stressed' | 'tired';

export interface WeeklyData {
  id: string;
  weekStart: string; // ISO date
  reflection: {
    wentWell: string;
    didntGoWell: string;
    learnings: string;
  };
  emotional: {
    mood: Mood;
    energy: number; // 1-10
    stress: number; // 1-10
  };
  reset: {
    stop: string;
    continue: string;
    improve: string;
  };
  planning: {
    priorities: string[];
    goals: { id: string; text: string; completed: boolean }[];
    habitFocus: string;
  };
  isCompleted: boolean;
}

export type Step = 'reflection' | 'emotional' | 'reset' | 'planning' | 'insights';
