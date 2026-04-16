import { WeeklyData } from './types';
import { startOfWeek, format } from 'date-fns';

export const INITIAL_DATA: WeeklyData = {
  id: crypto.randomUUID(),
  weekStart: startOfWeek(new Date()).toISOString(),
  reflection: {
    wentWell: '',
    didntGoWell: '',
    learnings: '',
  },
  emotional: {
    mood: 'neutral',
    energy: 5,
    stress: 5,
  },
  reset: {
    stop: '',
    continue: '',
    improve: '',
  },
  planning: {
    priorities: ['', '', ''],
    goals: [],
    habitFocus: '',
  },
  isCompleted: false,
};

export const MOOD_CONFIG = {
  calm: { label: 'Calm', emoji: '🌊', color: 'bg-blue-100 text-blue-700' },
  happy: { label: 'Happy', emoji: '☀️', color: 'bg-yellow-100 text-yellow-700' },
  neutral: { label: 'Neutral', emoji: '☁️', color: 'bg-gray-100 text-gray-700' },
  stressed: { label: 'Stressed', emoji: '⚡', color: 'bg-orange-100 text-orange-700' },
  tired: { label: 'Tired', emoji: '🌙', color: 'bg-indigo-100 text-indigo-700' },
};

export const STEPS = [
  { id: 'reflection', label: 'Reflection', icon: 'Sparkles' },
  { id: 'emotional', label: 'Emotional Check', icon: 'Heart' },
  { id: 'reset', label: 'Reset', icon: 'RotateCcw' },
  { id: 'planning', label: 'Planning', icon: 'Compass' },
  { id: 'insights', label: 'Insights', icon: 'BarChart2' },
] as const;
