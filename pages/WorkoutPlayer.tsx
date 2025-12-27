import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Info, CheckCircle2, Circle, MessageSquare, Video, Image as ImageIcon, PlayCircle, Columns } from 'lucide-react';
import Confetti from 'react-confetti';
import { WorkoutSession } from '../types';
import TimerModal from '../components/TimerModal';
import AICoachModal from '../components/AICoachModal';
import { useLanguage } from '../contexts/LanguageContext';

interface WorkoutPlayerProps {
  workout: WorkoutSession;
  onExit: () => void;
}

const WorkoutPlayer: React.FC<WorkoutPlayerProps> = ({ workout, onExit }) => {
  const { t } = useLanguage();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedSets, setCompletedSets] = useState<Record<string, number[]>>({}); 
  const [viewMode, setViewMode] = useState<'video' | 'images'>('video');
  const [imageMode, setImageMode] = useState<'split' | 'motion'>('split');
  const [motionFrame, setMotionFrame] = useState<'start' | 'end'>('start');
  
  // Timer State
  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(60);

  // AI Coach State
  const [isAICoachOpen, setIsAICoachOpen] = useState(false);

  // Gamification / Finish State
  const [showConfetti, setShowConfetti] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentExercise = workout.exercises[currentExerciseIndex];

  // Reset view mode when exercise changes
  useEffect(() => {
    setViewMode('video');
    setImageMode('split');
  }, [currentExerciseIndex]);

  // Motion Effect Interval
  useEffect(() => {
    let interval: any;
    if (viewMode === 'images' && imageMode === 'motion') {
      interval = setInterval(() => {
        setMotionFrame(prev => prev === 'start' ? 'end' : 'start');
      }, 1000); // Switch every 1 second
    } else {
      setMotionFrame('start'); // Reset
    }
    return () => clearInterval(interval);
  }, [viewMode, imageMode]);

  // YouTube ID Extraction
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const toggleSetComplete = (exerciseId: string, setIndex: number, restTime: number) => {
    setCompletedSets(prev => {
      const currentCompleted = prev[exerciseId] || [];
      const isCompleted = currentCompleted.includes(setIndex);
      
      let newCompleted;
      if (isCompleted) {
        newCompleted = currentCompleted.filter(i => i !== setIndex);
      } else {
        newCompleted = [...currentCompleted, setIndex];
        // Trigger Timer logic
        setTimerSeconds(restTime);
        setIsTimerOpen(true);
      }

      return { ...prev, [exerciseId]: newCompleted };
    });
  };

  const handleFinishWorkout = () => {
    setIsFinished(true);
    setShowConfetti(true);
    
    // Auto exit after 5 seconds of celebration
    setTimeout(() => {
        setShowConfetti(false);
        onExit();
    }, 5000);
  };

  const isSetCompleted = (exerciseId: string, setIndex: number) => {
    return (completedSets[exerciseId] || []).includes(setIndex);
  };

  const exerciseCompletedSets = (completedSets[currentExercise.id] || []).length;
  const progressPercent = (exerciseCompletedSets / currentExercise.sets) * 100;

  // Render Celebration Screen
  if (isFinished) {
    return (
        <div className="h-screen bg-gym-bg flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-300">
            {showConfetti && (
                <Confetti 
                    width={window.innerWidth} 
                    height={window.innerHeight} 
                    recycle={true}
                    numberOfPieces={500}
                />
            )}
            <div className="z-10 text-center p-6 animate-bounce">
                <CheckCircle2 size={80} className="text-gym-primary mx-auto mb-6" />
                <h1 className="text-4xl font-black text-gym-text uppercase tracking-tighter mb-4">{t('workout_complete')}</h1>
                <p className="text-gym-muted">{t('great_job')}</p>
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gym-bg overflow-hidden relative transition-colors duration-300">
      {/* 1. Top Bar */}
      <div className="flex items-center justify-between p-4 bg-gym-bg z-10 shrink-0 pr-24 border-b border-gym-border">
        <button onClick={onExit} className="p-2 text-gym-text hover:text-gym-primary transition">
          <ArrowLeft size={24} />
        </button>
        <div className="text-center">
            <h2 className="font-bold text-gym-text text-sm uppercase tracking-wide opacity-80">
              {t('exercise_of', { 
                current: (currentExerciseIndex + 1).toString(), 
                total: workout.exercises.length.toString() 
              })}
            </h2>
        </div>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      {/* 2. Media Area (Video/Images) */}
      <div className="w-full aspect-video bg-black shrink-0 relative group border-b border-gym-border">
        
        {viewMode === 'video' ? (
             <iframe
             className="w-full h-full object-cover"
             src={`https://www.youtube.com/embed/${getYoutubeId(currentExercise.exercise.youtubeUrl)}?rel=0&modestbranding=1&playsinline=1`}
             title="Exercise Demo"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
             allowFullScreen
           ></iframe>
        ) : (
            <div className="w-full h-full bg-gym-card relative overflow-hidden">
                {currentExercise.exercise.gifUrl ? (
                    // Real GIF if available
                    <img 
                        src={currentExercise.exercise.gifUrl} 
                        className="w-full h-full object-cover" 
                        alt="Exercise Demo" 
                    />
                ) : (
                    // Virtual GIF / Static Comparison
                    <>
                        {imageMode === 'split' ? (
                            <div className="w-full h-full flex">
                                <div className="flex-1 border-r border-gym-border relative">
                                    <img src={currentExercise.exercise.startImageUrl || currentExercise.exercise.imageUrl} className="w-full h-full object-cover opacity-90" alt="Start" />
                                    <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">{t('start_pos')}</div>
                                </div>
                                <div className="flex-1 relative">
                                    <img src={currentExercise.exercise.endImageUrl || currentExercise.exercise.imageUrl} className="w-full h-full object-cover opacity-90" alt="End" />
                                    <div className="absolute top-2 left-2 bg-gym-primary/90 px-2 py-1 rounded text-[10px] font-bold text-black uppercase tracking-wider">{t('end_pos')}</div>
                                </div>
                            </div>
                        ) : (
                            // Motion Mode (Virtual GIF)
                            <div className="w-full h-full relative">
                                <img 
                                    src={currentExercise.exercise.startImageUrl || currentExercise.exercise.imageUrl} 
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${motionFrame === 'start' ? 'opacity-100' : 'opacity-0'}`} 
                                    alt="Start" 
                                />
                                <img 
                                    src={currentExercise.exercise.endImageUrl || currentExercise.exercise.imageUrl} 
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${motionFrame === 'end' ? 'opacity-100' : 'opacity-0'}`} 
                                    alt="End" 
                                />
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-3 py-1 rounded-full text-xs font-mono text-gym-primary border border-gym-primary/20">
                                    {motionFrame === 'start' ? t('start_pos') : t('end_pos')}
                                </div>
                            </div>
                        )}
                        
                        {/* Sub-toggle for Split vs Motion */}
                        <div className="absolute bottom-4 right-4 flex bg-black/80 backdrop-blur rounded-lg p-1 border border-white/10 z-20">
                             <button 
                                onClick={() => setImageMode('split')}
                                className={`px-3 py-1 text-xs font-bold rounded flex items-center gap-1 transition-all ${imageMode === 'split' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                <Columns size={12} /> {t('split_view')}
                            </button>
                            <button 
                                onClick={() => setImageMode('motion')}
                                className={`px-3 py-1 text-xs font-bold rounded flex items-center gap-1 transition-all ${imageMode === 'motion' ? 'bg-gym-primary text-black' : 'text-slate-400 hover:text-white'}`}
                            >
                                <PlayCircle size={12} /> {t('motion')}
                            </button>
                        </div>
                    </>
                )}
            </div>
        )}

        {/* Media Switcher Controls (Main) */}
        <div className="absolute top-4 right-4 flex bg-black/50 backdrop-blur-sm rounded-full p-1 border border-white/10 z-20">
            <button 
                onClick={() => setViewMode('video')}
                className={`p-2 rounded-full transition-all ${viewMode === 'video' ? 'bg-gym-primary text-black' : 'text-white hover:bg-white/10'}`}
                title={t('view_video')}
            >
                <Video size={16} />
            </button>
            <button 
                onClick={() => setViewMode('images')}
                className={`p-2 rounded-full transition-all ${viewMode === 'images' ? 'bg-gym-primary text-black' : 'text-white hover:bg-white/10'}`}
                title={t('view_images')}
            >
                <ImageIcon size={16} />
            </button>
        </div>
      </div>

      {/* 3. Main Content Scrollable Area - Sets always visible */}
      <div className="flex-1 overflow-y-auto pb-32 bg-gym-bg">
        
        {/* Exercise Header */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-2xl font-bold text-gym-text leading-tight">
              {currentExercise.exercise.name}
            </h1>
            <button 
              onClick={() => setIsAICoachOpen(true)}
              className="bg-gym-card p-2 rounded-full text-gym-primary border border-gym-border hover:bg-gym-primary hover:text-white dark:hover:text-black transition"
            >
              <MessageSquare size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-4 text-gym-muted text-sm mb-4">
            <span className="flex items-center gap-1"><Info size={14}/> {currentExercise.sets} {t('sets')}</span>
            <span className="flex items-center gap-1"><Info size={14}/> {currentExercise.reps} {t('reps')}</span>
            <span className="flex items-center gap-1 text-gym-accent font-medium">
              <Clock size={14}/> {currentExercise.restTimeSeconds}s {t('rest')}
            </span>
          </div>

          <p className="text-gym-muted text-sm leading-relaxed mb-6">
            {currentExercise.exercise.description}
          </p>

          {/* Sets List - This ensures sets appear in both Video and Image mode */}
          <div className="space-y-3">
            <h3 className="text-gym-text font-bold text-sm uppercase tracking-widest mb-4 border-b border-gym-border pb-2">
              {t('current_sets')}
            </h3>
            
            {Array.from({ length: currentExercise.sets }).map((_, idx) => {
               const isDone = isSetCompleted(currentExercise.id, idx);
               return (
                <button
                  key={idx}
                  onClick={() => toggleSetComplete(currentExercise.id, idx, currentExercise.restTimeSeconds)}
                  className={`w-full p-4 rounded-xl flex items-center justify-between border-2 transition-all duration-200 ${
                    isDone 
                      ? 'bg-gym-primary/10 border-gym-primary text-gym-text' 
                      : 'bg-gym-card border-transparent hover:border-gym-border text-gym-muted'
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-lg">{t('set')} {idx + 1}</span>
                    <span className="text-xs opacity-70">{currentExercise.reps} {t('reps')}</span>
                  </div>
                  
                  {isDone 
                    ? <CheckCircle2 size={28} className="text-gym-primary" />
                    : <Circle size={28} className="text-gym-muted" />
                  }
                </button>
               );
            })}
          </div>
        </div>
      </div>

      {/* 4. Sticky Footer Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gym-card/95 backdrop-blur-md border-t border-gym-border p-4 pb-8 z-20">
         <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-2 bg-gym-hover rounded-full overflow-hidden">
                <div 
                    className="h-full bg-gym-primary transition-all duration-500 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                />
            </div>
            <span className="text-xs font-mono text-gym-primary">{Math.round(progressPercent)}% {t('done')}</span>
         </div>
         
         <div className="flex gap-3">
             <button 
                onClick={() => {
                   if (currentExerciseIndex > 0) setCurrentExerciseIndex(curr => curr - 1);
                }}
                disabled={currentExerciseIndex === 0}
                className="flex-1 py-4 rounded-xl bg-gym-hover text-gym-text font-bold disabled:opacity-30 disabled:cursor-not-allowed border border-gym-border"
             >
                {t('prev')}
             </button>
             <button 
                onClick={() => {
                   if (currentExerciseIndex < workout.exercises.length - 1) {
                      setCurrentExerciseIndex(curr => curr + 1);
                   } else {
                      handleFinishWorkout();
                   }
                }}
                className="flex-[2] py-4 rounded-xl bg-gym-primary text-white dark:text-black font-bold text-lg hover:brightness-110 active:scale-95 transition"
             >
                {currentExerciseIndex < workout.exercises.length - 1 ? t('next_exercise') : t('finish_workout')}
             </button>
         </div>
      </div>

      {/* Modals */}
      <TimerModal 
        isOpen={isTimerOpen} 
        initialSeconds={timerSeconds} 
        onClose={() => setIsTimerOpen(false)}
        onComplete={() => {
          setIsTimerOpen(false);
        }}
      />

      <AICoachModal
        isOpen={isAICoachOpen}
        onClose={() => setIsAICoachOpen(false)}
        exercise={currentExercise.exercise}
      />

    </div>
  );
};

export default WorkoutPlayer;