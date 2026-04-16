import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Heart, 
  RotateCcw, 
  Compass, 
  BarChart2, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Plus, 
  Trash2,
  Calendar,
  CloudRain,
  Sun,
  Zap,
  Moon,
  Waves
} from 'lucide-react';
import { format, startOfWeek, endOfWeek } from 'date-fns';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from './lib/utils';
import { WeeklyData, Step, Mood } from './types';
import { INITIAL_DATA, MOOD_CONFIG, STEPS } from './constants';

// --- Sub-components ---

const Card = ({ children, className, ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) => (
  <motion.div 
    {...props}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className={cn("bg-white/70 backdrop-blur-md border border-white/40 shadow-xl shadow-slate-200/50 rounded-3xl p-8", className)}
  >
    {children}
  </motion.div>
);

const InputGroup = ({ label, value, onChange, placeholder, rows = 3 }: { 
  label: string; 
  value: string; 
  onChange: (val: string) => void; 
  placeholder?: string;
  rows?: number;
}) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-slate-500 ml-1 uppercase tracking-wider">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full bg-white/50 border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none text-slate-700 placeholder:text-slate-300"
    />
  </div>
);

const MoodIcon = ({ mood, active }: { mood: Mood; active: boolean }) => {
  const icons = {
    calm: Waves,
    happy: Sun,
    neutral: CloudRain,
    stressed: Zap,
    tired: Moon,
  };
  const Icon = icons[mood];
  return <Icon className={cn("w-6 h-6", active ? "text-indigo-600" : "text-slate-400")} />;
};

// --- Main App ---

export default function App() {
  const [data, setData] = useState<WeeklyData>(() => {
    const saved = localStorage.getItem('weekly-reset-data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  const [currentStep, setCurrentStep] = useState<Step>('reflection');
  const [isResetting, setIsResetting] = useState(false);

  // Auto-save
  useEffect(() => {
    localStorage.setItem('weekly-reset-data', JSON.stringify(data));
  }, [data]);

  const updateData = useCallback((updates: Partial<WeeklyData>) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  const nextStep = () => {
    const currentIndex = STEPS.findIndex(s => s.id === currentStep);
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1].id as Step);
    }
  };

  const prevStep = () => {
    const currentIndex = STEPS.findIndex(s => s.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1].id as Step);
    }
  };

  const handleResetRitual = () => {
    setIsResetting(true);
    setTimeout(() => {
      setData({
        ...INITIAL_DATA,
        id: crypto.randomUUID(),
        weekStart: startOfWeek(new Date()).toISOString(),
      });
      setCurrentStep('reflection');
      setIsResetting(false);
    }, 2000);
  };

  const weekStart = new Date(data.weekStart);
  const weekEnd = endOfWeek(weekStart);

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-100/50 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-100/50 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12 text-center space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 border border-white/50 shadow-sm rounded-full text-indigo-600 text-sm font-medium"
          >
            <Calendar className="w-4 h-4" />
            <span>{format(weekStart, 'MMM d')} — {format(weekEnd, 'MMM d, yyyy')}</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Weekly Reset</h1>
          <p className="text-slate-500 max-w-lg mx-auto">
            A ritual for clarity, intention, and growth. Pause to reflect, reset your mind, and plan with purpose.
          </p>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-12 flex justify-center">
          <div className="inline-flex bg-white/50 backdrop-blur-sm p-1.5 rounded-2xl border border-white/40 shadow-sm">
            {STEPS.map((step) => {
              const Icon = { Sparkles, Heart, RotateCcw, Compass, BarChart2 }[step.icon];
              const isActive = currentStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id as Step)}
                  className={cn(
                    "relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",
                    isActive ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="active-tab"
                      className="absolute inset-0 bg-white shadow-md rounded-xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="hidden md:inline relative z-10">{step.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {isResetting ? (
              <motion.div
                key="resetting-ritual"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center justify-center h-[500px] text-center space-y-6"
              >
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-200"
                >
                  <RotateCcw className="w-10 h-10 text-white" />
                </motion.div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-slate-800">Resetting your week...</h2>
                  <p className="text-slate-500">Clearing space for new intentions.</p>
                </div>
              </motion.div>
            ) : (
              <>
                {currentStep === 'reflection' && (
                  <Card key="reflection">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-indigo-50 rounded-2xl">
                        <Sparkles className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Reflection</h2>
                        <p className="text-slate-500">Look back with honesty and kindness.</p>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <InputGroup 
                        label="What went well?" 
                        value={data.reflection.wentWell}
                        onChange={(val) => updateData({ reflection: { ...data.reflection, wentWell: val } })}
                        placeholder="Celebrate your wins, big or small..."
                      />
                      <InputGroup 
                        label="What didn't go as planned?" 
                        value={data.reflection.didntGoWell}
                        onChange={(val) => updateData({ reflection: { ...data.reflection, didntGoWell: val } })}
                        placeholder="What were the challenges? No judgment here."
                      />
                      <InputGroup 
                        label="Key learnings" 
                        value={data.reflection.learnings}
                        onChange={(val) => updateData({ reflection: { ...data.reflection, learnings: val } })}
                        placeholder="What will you take into next week?"
                      />
                    </div>
                  </Card>
                )}

                {currentStep === 'emotional' && (
                  <Card key="emotional">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-rose-50 rounded-2xl">
                        <Heart className="w-6 h-6 text-rose-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Emotional Check</h2>
                        <p className="text-slate-500">How are you truly feeling?</p>
                      </div>
                    </div>
                    <div className="space-y-12">
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-slate-500 uppercase tracking-wider">Overall Mood</label>
                        <div className="grid grid-cols-5 gap-4">
                          {(Object.keys(MOOD_CONFIG) as Mood[]).map((mood) => {
                            const config = MOOD_CONFIG[mood];
                            const isActive = data.emotional.mood === mood;
                            return (
                              <button
                                key={mood}
                                onClick={() => updateData({ emotional: { ...data.emotional, mood } })}
                                className={cn(
                                  "flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all duration-300",
                                  isActive 
                                    ? "bg-white border-indigo-200 shadow-lg shadow-indigo-100 -translate-y-1" 
                                    : "bg-slate-50/50 border-transparent hover:bg-white hover:border-slate-200"
                                )}
                              >
                                <MoodIcon mood={mood} active={isActive} />
                                <span className={cn("text-xs font-medium", isActive ? "text-indigo-600" : "text-slate-500")}>
                                  {config.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-slate-500 uppercase tracking-wider">Energy Level</label>
                            <span className="text-2xl font-bold text-indigo-600">{data.emotional.energy}</span>
                          </div>
                          <input 
                            type="range" min="1" max="10" 
                            value={data.emotional.energy}
                            onChange={(e) => updateData({ emotional: { ...data.emotional, energy: parseInt(e.target.value) } })}
                            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          />
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Drained</span>
                            <span>Vibrant</span>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-slate-500 uppercase tracking-wider">Stress Level</label>
                            <span className="text-2xl font-bold text-rose-600">{data.emotional.stress}</span>
                          </div>
                          <input 
                            type="range" min="1" max="10" 
                            value={data.emotional.stress}
                            onChange={(e) => updateData({ emotional: { ...data.emotional, stress: parseInt(e.target.value) } })}
                            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-rose-500"
                          />
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Peaceful</span>
                            <span>Overwhelmed</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                )}

                {currentStep === 'reset' && (
                  <Card key="reset">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-amber-50 rounded-2xl">
                        <RotateCcw className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">The Reset</h2>
                        <p className="text-slate-500">What needs to change for next week?</p>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <InputGroup 
                        label="What to stop doing?" 
                        value={data.reset.stop}
                        onChange={(val) => updateData({ reset: { ...data.reset, stop: val } })}
                        placeholder="Habits or tasks that drain you..."
                      />
                      <InputGroup 
                        label="What to continue doing?" 
                        value={data.reset.continue}
                        onChange={(val) => updateData({ reset: { ...data.reset, continue: val } })}
                        placeholder="What's working well? Keep the momentum."
                      />
                      <InputGroup 
                        label="What to improve?" 
                        value={data.reset.improve}
                        onChange={(val) => updateData({ reset: { ...data.reset, improve: val } })}
                        placeholder="Small adjustments for a better flow..."
                      />
                    </div>
                  </Card>
                )}

                {currentStep === 'planning' && (
                  <Card key="planning">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-emerald-50 rounded-2xl">
                        <Compass className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Planning</h2>
                        <p className="text-slate-500">Set your intentions for the week ahead.</p>
                      </div>
                    </div>
                    <div className="space-y-10">
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-slate-500 uppercase tracking-wider">Top 3 Priorities</label>
                        <div className="space-y-3">
                          {data.planning.priorities.map((priority, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                                {idx + 1}
                              </span>
                              <input
                                value={priority}
                                onChange={(e) => {
                                  const newPriorities = [...data.planning.priorities];
                                  newPriorities[idx] = e.target.value;
                                  updateData({ planning: { ...data.planning, priorities: newPriorities } });
                                }}
                                placeholder={`Priority ${idx + 1}...`}
                                className="flex-1 bg-white/50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-700"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-slate-500 uppercase tracking-wider">Weekly Goals</label>
                          <button 
                            onClick={() => {
                              const newGoals = [...data.planning.goals, { id: crypto.randomUUID(), text: '', completed: false }];
                              updateData({ planning: { ...data.planning, goals: newGoals } });
                            }}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" /> Add Goal
                          </button>
                        </div>
                        <div className="space-y-3">
                          {data.planning.goals.length === 0 && (
                            <p className="text-sm text-slate-400 italic py-4 text-center border border-dashed border-slate-200 rounded-2xl">
                              No goals added yet. What do you want to achieve?
                            </p>
                          )}
                          {data.planning.goals.map((goal, idx) => (
                            <div key={goal.id} className="flex items-center gap-3 group">
                              <button
                                onClick={() => {
                                  const newGoals = [...data.planning.goals];
                                  newGoals[idx].completed = !newGoals[idx].completed;
                                  updateData({ planning: { ...data.planning, goals: newGoals } });
                                }}
                                className={cn(
                                  "w-6 h-6 rounded-lg border flex items-center justify-center transition-all",
                                  goal.completed ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-200 text-transparent"
                                )}
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <input
                                value={goal.text}
                                onChange={(e) => {
                                  const newGoals = [...data.planning.goals];
                                  newGoals[idx].text = e.target.value;
                                  updateData({ planning: { ...data.planning, goals: newGoals } });
                                }}
                                placeholder="Goal description..."
                                className={cn(
                                  "flex-1 bg-transparent border-none focus:ring-0 outline-none text-slate-700 transition-all",
                                  goal.completed && "line-through text-slate-400"
                                )}
                              />
                              <button 
                                onClick={() => {
                                  const newGoals = data.planning.goals.filter((_, i) => i !== idx);
                                  updateData({ planning: { ...data.planning, goals: newGoals } });
                                }}
                                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <InputGroup 
                        label="Habit Focus" 
                        value={data.planning.habitFocus}
                        onChange={(val) => updateData({ planning: { ...data.planning, habitFocus: val } })}
                        placeholder="One habit to prioritize this week..."
                        rows={2}
                      />
                    </div>
                  </Card>
                )}

                {currentStep === 'insights' && (
                  <Card key="insights">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-indigo-50 rounded-2xl">
                        <BarChart2 className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Weekly Insights</h2>
                        <p className="text-slate-500">Your patterns at a glance.</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Energy vs Stress</h3>
                        <div className="h-48">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                              { name: 'Mon', energy: 4, stress: 7 },
                              { name: 'Tue', energy: 6, stress: 5 },
                              { name: 'Wed', energy: 8, stress: 3 },
                              { name: 'Thu', energy: 5, stress: 6 },
                              { name: 'Fri', energy: 3, stress: 8 },
                              { name: 'Sat', energy: 7, stress: 2 },
                              { name: 'Sun', energy: data.emotional.energy, stress: data.emotional.stress },
                            ]}>
                              <defs>
                                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                              <Tooltip 
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                              />
                              <Area type="monotone" dataKey="energy" stroke="#6366f1" fillOpacity={1} fill="url(#colorEnergy)" strokeWidth={3} />
                              <Area type="monotone" dataKey="stress" stroke="#f43f5e" fillOpacity={1} fill="url(#colorStress)" strokeWidth={3} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-100 flex-1">
                          <h3 className="text-sm font-bold text-emerald-600/60 uppercase tracking-wider mb-2">Goal Progress</h3>
                          <div className="flex items-end gap-3">
                            <span className="text-4xl font-bold text-emerald-600">
                              {data.planning.goals.length > 0 
                                ? Math.round((data.planning.goals.filter(g => g.completed).length / data.planning.goals.length) * 100) 
                                : 0}%
                            </span>
                            <span className="text-emerald-600/60 mb-1 font-medium">completed</span>
                          </div>
                          <div className="mt-4 w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${data.planning.goals.length > 0 ? (data.planning.goals.filter(g => g.completed).length / data.planning.goals.length) * 100 : 0}%` }}
                              className="h-full bg-emerald-500"
                            />
                          </div>
                        </div>
                        <div className="bg-indigo-50/50 rounded-3xl p-6 border border-indigo-100 flex-1">
                          <h3 className="text-sm font-bold text-indigo-600/60 uppercase tracking-wider mb-2">Current Mood</h3>
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{MOOD_CONFIG[data.emotional.mood].emoji}</span>
                            <div>
                              <p className="font-bold text-indigo-900 capitalize">{data.emotional.mood}</p>
                              <p className="text-xs text-indigo-600/60">Reflecting your current state</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Smart Observations</h3>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start gap-3 p-4 bg-white border border-slate-100 rounded-2xl">
                          <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500" />
                          <p className="text-sm text-slate-600">
                            {data.emotional.stress > 7 
                              ? "You've been feeling quite stressed. Consider prioritizing rest in the coming week." 
                              : "Your stress levels are manageable. Great job maintaining balance."}
                          </p>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-white border border-slate-100 rounded-2xl">
                          <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500" />
                          <p className="text-sm text-slate-600">
                            {data.planning.goals.filter(g => g.completed).length >= 2 
                              ? "You're making solid progress on your goals. Keep that momentum!" 
                              : "This week was about reflection. Next week is a fresh start for your goals."}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-100 flex justify-center">
                      <button
                        onClick={handleResetRitual}
                        className="group relative px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95 overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                          Complete Ritual & Reset Week
                        </span>
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </button>
                    </div>
                  </Card>
                )}
              </>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Controls */}
        {!isResetting && (
          <footer className="mt-12 flex justify-between items-center">
            <button
              onClick={prevStep}
              disabled={currentStep === 'reflection'}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all",
                currentStep === 'reflection' 
                  ? "text-slate-300 cursor-not-allowed" 
                  : "text-slate-600 hover:bg-white hover:shadow-md"
              )}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
            <div className="flex gap-1.5">
              {STEPS.map((step) => (
                <div 
                  key={step.id} 
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-500",
                    currentStep === step.id ? "w-6 bg-indigo-600" : "bg-slate-200"
                  )}
                />
              ))}
            </div>
            <button
              onClick={nextStep}
              disabled={currentStep === 'insights'}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all",
                currentStep === 'insights' 
                  ? "text-slate-300 cursor-not-allowed" 
                  : "bg-white text-indigo-600 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              )}
            >
              Next Step
              <ChevronRight className="w-5 h-5" />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
