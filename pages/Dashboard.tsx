import React from 'react';
import { Calendar, ChevronRight, Dumbbell, Zap, LogOut, Wrench } from 'lucide-react';
import { Program, ProgramDay } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  program: Program;
  onStartWorkout: (sessionId: string) => void;
  onOpenTools: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ program, onStartWorkout, onOpenTools }) => {
  const { t } = useLanguage();
  const { logout, userProfile } = useAuth();
  const todayIndex = new Date().getDay() || 7; // Normalize Sunday=0 to 7

  const renderDayCard = (day: ProgramDay) => {
    const isToday = day.dayOfWeek === todayIndex;
    const isRest = day.isRestDay;

    return (
      <div 
        key={day.dayOfWeek}
        onClick={() => !isRest && day.workoutSessionId && onStartWorkout(day.workoutSessionId)}
        className={`relative overflow-hidden rounded-2xl p-5 mb-4 border transition-all duration-300 ${
          isToday 
            ? 'border-gym-primary bg-gym-card shadow-lg shadow-gym-primary/10 ring-1 ring-gym-primary' 
            : 'border-gym-border bg-gym-card hover:border-gym-muted'
        } ${isRest ? 'opacity-70 grayscale' : 'cursor-pointer active:scale-[0.98]'}`}
      >
        <div className="flex justify-between items-start mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${isToday ? 'bg-gym-primary text-white dark:text-black' : 'bg-gym-hover text-gym-muted'}`}>
                {day.label}
            </span>
            {isToday && <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gym-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gym-accent"></span>
            </span>}
        </div>

        <h3 className="text-xl font-bold text-gym-text mb-1">
            {isRest ? t('active_recovery') : day.workoutSession?.name}
        </h3>
        
        <p className="text-sm text-gym-muted mb-4 line-clamp-2">
            {isRest ? t('rest_day_desc') : day.workoutSession?.description}
        </p>

        {!isRest && (
            <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 text-gym-muted">
                    <span className="flex items-center gap-1">
                        <Dumbbell size={14} /> {day.workoutSession?.exercises.length} {t('exercises_count')}
                    </span>
                    <span className="flex items-center gap-1">
                        <Zap size={14} /> {day.workoutSession?.durationMinutes} {t('min')}
                    </span>
                </div>
                <div className="bg-gym-hover p-2 rounded-full text-gym-primary border border-gym-border">
                    <ChevronRight size={16} />
                </div>
            </div>
        )}
      </div>
    );
  };

  const userName = userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : "Guest";
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userName)}`;

  return (
    <div className="min-h-screen bg-gym-bg pb-20 transition-colors duration-300">
      {/* Header */}
      <div className="bg-gym-card pt-12 pb-6 px-6 rounded-b-3xl border-b border-gym-border shadow-lg">
        <div className="flex items-center justify-between mb-4">
            <div className='pr-4'>
                <p className="text-gym-primary font-bold text-sm uppercase tracking-wide mb-1">{t('current_program')}</p>
                <h1 className="text-3xl font-black text-gym-text truncate max-w-[250px]">{userName}</h1>
            </div>
            <div className="flex flex-col gap-2 items-center">
                <div className="h-12 w-12 shrink-0 rounded-full bg-gym-hover border-2 border-gym-border overflow-hidden">
                    <img src={avatarUrl} alt="User" />
                </div>
                <button 
                  onClick={logout} 
                  className="p-2 text-gym-muted hover:text-gym-text transition flex items-center gap-1 text-xs" 
                  title={t('logout')}
                >
                  <LogOut size={14} /> {t('logout')}
                </button>
            </div>
        </div>
        
        <div className="flex items-center justify-between text-gym-muted text-sm mt-4">
            <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{t('coach')}: <span className="text-gym-text font-semibold">{program.coachName}</span></span>
            </div>
            
            <button 
                onClick={onOpenTools}
                className="flex items-center gap-2 bg-gym-hover hover:brightness-95 text-gym-text px-3 py-1.5 rounded-lg transition border border-gym-border"
            >
                <Wrench size={14} className="text-gym-primary"/>
                <span className="text-xs font-bold uppercase">{t('tools')}</span>
            </button>
        </div>
      </div>

      {/* Schedule */}
      <div className="p-6">
        <h2 className="text-gym-text font-bold text-lg mb-4">{t('this_week')}</h2>
        {program.schedule.map(renderDayCard)}
        
        {/* Credits */}
        <div className="mt-8 text-center border-t border-gym-border pt-6 pb-4">
             <p className="text-gym-muted text-xs font-mono opacity-60">
                Crafted by <span className="text-gym-primary font-bold">Ilyas Modni</span>
             </p>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;