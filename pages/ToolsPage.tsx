import React, { useState } from 'react';
import { ArrowLeft, Calculator, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ToolsPageProps {
  onBack: () => void;
}

const ToolsPage: React.FC<ToolsPageProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const calculateOneRepMax = () => {
    const w = parseFloat(weight);
    const r = parseFloat(reps);

    if (isNaN(w) || isNaN(r) || r <= 0) {
      setResult(null);
      return;
    }

    // Epley Formula: 1RM = w * (1 + r / 30)
    const oneRepMax = w * (1 + r / 30);
    setResult(Math.round(oneRepMax));
  };

  return (
    <div className="min-h-screen bg-gym-bg flex flex-col p-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="bg-gym-card p-2 rounded-xl text-gym-text hover:bg-gym-hover transition border border-gym-border"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gym-text">{t('tools_title')}</h1>
      </div>

      {/* 1RM Calculator Card */}
      <div className="bg-gym-card rounded-3xl p-6 border border-gym-border shadow-xl">
        <div className="flex items-center gap-3 mb-4 text-gym-primary">
            <div className="p-2 bg-gym-primary/10 rounded-lg">
                <Calculator size={24} />
            </div>
            <h2 className="text-xl font-bold text-gym-text">{t('orm_calculator')}</h2>
        </div>
        
        <p className="text-gym-muted text-sm mb-6">{t('orm_subtitle')}</p>

        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gym-muted tracking-wider block">
                        {t('weight_kg')}
                    </label>
                    <input 
                        type="number" 
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border rounded-xl px-4 py-3 text-gym-text focus:border-gym-primary outline-none font-mono text-lg"
                        placeholder="80"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gym-muted tracking-wider block">
                        {t('reps_label')}
                    </label>
                    <input 
                        type="number" 
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border rounded-xl px-4 py-3 text-gym-text focus:border-gym-primary outline-none font-mono text-lg"
                        placeholder="10"
                    />
                </div>
            </div>

            <button 
                onClick={calculateOneRepMax}
                className="w-full bg-gym-primary text-white dark:text-black font-bold py-4 rounded-xl text-lg hover:brightness-110 active:scale-95 transition"
            >
                {t('calculate')}
            </button>
        </div>

        {/* Result Display */}
        {result !== null && (
            <div className="mt-8 pt-6 border-t border-gym-border animate-in fade-in slide-in-from-bottom-4">
                <p className="text-center text-gym-muted text-sm uppercase tracking-widest mb-2">
                    {t('your_max_is')}
                </p>
                <div className="flex justify-center items-center gap-2">
                    <Target size={32} className="text-gym-accent" />
                    <span className="text-6xl font-black text-gym-text font-mono">{result}</span>
                    <span className="text-xl text-gym-muted font-bold mt-4">kg</span>
                </div>
            </div>
        )}

        <p className="mt-6 text-center text-xs text-gym-muted italic">
            {t('orm_disclaimer')}
        </p>
      </div>
    </div>
  );
};

export default ToolsPage;