import React from "react";
import { Dumbbell, ArrowRight, User } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface SplashProps {
  onStart: () => void;
  onLogin: () => void;
}

const Splash: React.FC<SplashProps> = ({ onStart, onLogin }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gym-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gym-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gym-accent/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="z-10 flex flex-col items-center flex-1 justify-center w-full max-w-md">
        <div className="w-24 h-24 bg-gradient-to-br from-gym-primary to-gym-accent rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-gym-primary/20 animate-in zoom-in duration-700">
          <Dumbbell size={48} className="text-white" />
        </div>

        <h1 className="text-5xl font-black text-gym-text uppercase tracking-tighter mb-2 text-center">
          Iron<span className="text-gym-primary">Pulse</span>
        </h1>
        <p className="text-gym-muted text-lg mb-12 text-center tracking-wide font-medium">
          Your Fitness Coach
        </p>

        <button
          onClick={onStart}
          className="w-full bg-gym-primary text-white dark:text-black font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-gym-primary/25 text-lg"
        >
          {t("splash_start")} <ArrowRight size={24} />
        </button>

        <button
          onClick={onLogin}
          className="mt-6 text-gym-muted hover:text-gym-text font-semibold flex items-center gap-2 transition-colors py-2"
        >
          <User size={18} /> {t("splash_login")}
        </button>
      </div>

      <div className="mt-8 text-xs text-gym-muted/40 font-mono">v2.0.0</div>
    </div>
  );
};

export default Splash;
