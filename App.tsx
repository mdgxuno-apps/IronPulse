import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import WorkoutPlayer from './pages/WorkoutPlayer';
import LoginScreen from './pages/LoginScreen';
import ToolsPage from './pages/ToolsPage';
import Onboarding from './pages/Onboarding';
import Splash from './pages/Splash';
import SubscriptionWall from './pages/SubscriptionWall';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { Languages, Moon, Sun } from 'lucide-react';
import { generateProgram } from './constants';

const TopControls = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button 
        onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
        className="bg-gym-card/80 backdrop-blur border border-gym-border p-2 rounded-full text-gym-text shadow-lg flex items-center gap-2 px-4 hover:bg-gym-hover transition"
      >
        <Languages size={18} className="text-gym-primary" />
        <span className="font-bold text-sm uppercase">{language}</span>
      </button>

      <button 
        onClick={toggleTheme}
        className="bg-gym-card/80 backdrop-blur border border-gym-border p-2 rounded-full text-gym-text shadow-lg flex items-center justify-center hover:bg-gym-hover transition w-10 h-10"
      >
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} className="text-orange-500" />}
      </button>
    </div>
  );
};

const Main: React.FC = () => {
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const [showTools, setShowTools] = useState(false);
  
  // App Flow State
  const [view, setView] = useState<'splash' | 'login' | 'onboarding' | 'app'>('splash');
  
  const { language } = useLanguage();
  const { isAuthenticated, isOnboarded, isTrialExpired, userProfile } = useAuth();

  // If user is authenticated, determine where they should be
  React.useEffect(() => {
    if (isAuthenticated) {
        if (!isOnboarded) {
            setView('onboarding');
        } else {
            setView('app');
        }
    } else if (view === 'app' || view === 'onboarding') {
        // If they logged out
        setView('splash');
    }
  }, [isAuthenticated, isOnboarded]);

  // GENERATE PROGRAM DYNAMICALLY BASED ON PROFILE
  const program = generateProgram(userProfile, language);

  // 1. Splash Screen
  if (view === 'splash') {
    return (
        <>
            <TopControls />
            <Splash onStart={() => setView('onboarding')} onLogin={() => setView('login')} />
        </>
    );
  }

  // 2. Login Screen
  if (view === 'login') {
      return (
          <>
            <TopControls />
            <LoginScreen onBack={() => setView('splash')} />
          </>
      )
  }

  // 3. Onboarding Wizard (Unauthenticated or Authenticated but incomplete)
  if (view === 'onboarding') {
    return (
        <>
            <TopControls />
            <Onboarding />
        </>
    );
  }

  // 4. Subscription Wall (Authenticated + Onboarded + Expired)
  if (isTrialExpired) {
      return (
          <>
            <TopControls />
            <SubscriptionWall />
          </>
      );
  }

  // 5. Main App (Authenticated + Onboarded + Valid Trial)
  const startWorkout = (sessionId: string) => {
    setActiveWorkoutId(sessionId);
    setShowTools(false);
  };

  const exitWorkout = () => {
    setActiveWorkoutId(null);
  };

  // Find the active workout object from the ID
  const activeWorkoutSession = activeWorkoutId 
    ? program.schedule.find(day => day.workoutSessionId === activeWorkoutId)?.workoutSession 
    : null;

  return (
    <div className="antialiased text-gym-text selection:bg-gym-primary selection:text-black min-h-screen bg-gym-bg relative transition-colors duration-300">
      <TopControls />

      {activeWorkoutSession ? (
        <WorkoutPlayer 
            workout={activeWorkoutSession} 
            onExit={exitWorkout} 
        />
      ) : showTools ? (
        <ToolsPage onBack={() => setShowTools(false)} />
      ) : (
        <Dashboard 
            program={program} 
            onStartWorkout={startWorkout} 
            onOpenTools={() => setShowTools(true)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LanguageProvider>
          <Main />
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;