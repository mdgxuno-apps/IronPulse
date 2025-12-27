import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Dumbbell, ArrowRight, Lock, Mail, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LoginScreenProps {
    onBack: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onBack }) => {
  const { login } = useAuth();
  const { t } = useLanguage();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    if (!success) {
      setError(true);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center p-4 transition-colors duration-300 relative">
      <div className="bg-gym-card w-full max-w-md p-8 rounded-3xl border border-gym-border shadow-2xl relative overflow-hidden z-10">
        
        <button onClick={onBack} className="mb-4 text-xs text-gym-muted hover:text-gym-text font-bold uppercase tracking-wider">
            &larr; {t('back')}
        </button>

        <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-gym-primary/20 rounded-2xl flex items-center justify-center mb-6 text-gym-primary">
                <Dumbbell size={32} />
            </div>

            <h1 className="text-3xl font-black text-gym-text uppercase tracking-tighter mb-2">{t('login_title')}</h1>
            <p className="text-gym-muted text-sm mb-8 text-center">{t('login_subtitle')}</p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(false); }}
                        placeholder={t('email_placeholder')}
                        className={`w-full bg-gym-input border ${error ? 'border-gym-accent' : 'border-gym-border focus:border-gym-primary'} rounded-xl py-4 pl-12 pr-4 text-gym-text placeholder-gym-muted outline-none transition-all`}
                    />
                </div>
                
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(false); }}
                        placeholder={t('password_placeholder')}
                        className={`w-full bg-gym-input border ${error ? 'border-gym-accent' : 'border-gym-border focus:border-gym-primary'} rounded-xl py-4 pl-12 pr-4 text-gym-text placeholder-gym-muted outline-none transition-all`}
                    />
                </div>
                
                {error && (
                    <p className="text-gym-accent text-xs font-bold text-center animate-pulse">{t('invalid_credentials')}</p>
                )}

                <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gym-primary text-white dark:text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all disabled:opacity-70"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <>{t('login_btn')} <ArrowRight size={20} /></>}
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;