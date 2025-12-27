import React from 'react';
import { Lock, CreditCard, LogOut, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const SubscriptionWall: React.FC = () => {
  const { t } = useLanguage();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10"></div>
        
        <div className="bg-gym-card relative z-20 w-full max-w-md p-8 rounded-3xl border border-gym-border shadow-2xl text-center">
            
            {/* Back Button */}
            <button 
                onClick={logout} 
                className="absolute top-6 left-6 text-gym-muted hover:text-gym-text transition-colors p-2 -ml-2 rounded-full hover:bg-gym-hover"
                title={t('back')}
            >
                <ArrowLeft size={24} />
            </button>

            <div className="w-20 h-20 bg-gym-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-gym-accent animate-bounce">
                <Lock size={40} />
            </div>

            <h1 className="text-2xl font-black text-gym-text uppercase mb-3">{t('sub_expired_title')}</h1>
            <p className="text-gym-muted mb-8 leading-relaxed">
                {t('sub_expired_desc')}
            </p>

            <button className="w-full bg-gym-accent text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-gym-accent/20">
                <CreditCard size={20} />
                {t('sub_btn')}
            </button>

            <button 
                onClick={logout}
                className="mt-6 flex items-center justify-center gap-2 mx-auto text-xs text-gym-muted hover:text-gym-text uppercase tracking-widest font-bold"
            >
                <LogOut size={14} /> {t('logout')}
            </button>
        </div>
    </div>
  );
};

export default SubscriptionWall;