import React, { useState } from 'react';
import { User, Scale, Target, Trophy, ArrowRight, Check, Calendar, Mail, Lock, Loader2, ChevronLeft, Ruler, Weight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { FitnessGoal, ExperienceLevel, Availability, UserProfile } from '../types';

const Onboarding: React.FC = () => {
  const { register, updateProfile } = useAuth();
  const { t } = useLanguage();

  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form Data
  const [goal, setGoal] = useState<FitnessGoal>('weight_loss');
  const [experience, setExperience] = useState<ExperienceLevel>('beginner');
  const [availability, setAvailability] = useState<Availability>(3);
  
  // Details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');

  // Auth
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Animation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  const totalSteps = 7; // Intro, Goal, Level, Avail, Details, Account, Summary

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleRegisterAndFinish = async () => {
    if (!email || !password || !firstName || !lastName || !weight || !height) {
        setError("All fields are required");
        return;
    }

    setIsSubmitting(true);
    setError('');

    try {
        // 1. Create Account
        const user = await register(email, password);
        
        if (user) {
             // 2. Start "Generation" Animation
            setStep(prev => prev + 1); // Move to loading screen
            setIsGenerating(true);
            
            // Simulate generation steps
            setTimeout(() => setGenerationStep(1), 1500);
            setTimeout(() => setGenerationStep(2), 3000);
            setTimeout(async () => {
                 // 3. Save Profile
                const profile: UserProfile = {
                    firstName,
                    lastName,
                    age: parseInt(age) || 0,
                    weight: parseFloat(weight) || 0,
                    height: parseFloat(height) || 0,
                    goal,
                    experience,
                    availability,
                    email,
                    joinedAt: new Date().toISOString(),
                    onboardingCompleted: true
                };
                await updateProfile(profile);
                // AuthContext updateProfile triggers re-render and app will switch to Dashboard
            }, 4500);

        } else {
            setError("Registration failed. Email might be in use.");
            setIsSubmitting(false);
        }
    } catch (err) {
        console.error(err);
        setError("An error occurred.");
        setIsSubmitting(false);
    }
  };

  // --- Step Components ---

  const renderIntro = () => (
    <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4">
        <div className="w-20 h-20 bg-gym-primary/20 rounded-full flex items-center justify-center mx-auto text-gym-primary mb-4">
            <Target size={40} />
        </div>
        <h2 className="text-2xl font-black text-gym-text uppercase">{t('step_intro_title')}</h2>
        <p className="text-gym-muted">{t('step_intro_desc')}</p>
        <button onClick={nextStep} className="w-full btn-primary mt-8">{t('continue')} <ArrowRight size={20}/></button>
    </div>
  );

  const renderGoal = () => {
    const goals: { id: FitnessGoal; label: string; icon: React.ReactNode }[] = [
        { id: 'weight_loss', label: t('goal_weight_loss'), icon: <Scale size={24} /> },
        { id: 'muscle_gain', label: t('goal_muscle_gain'), icon: <User size={24} /> },
        { id: 'strength', label: t('goal_strength'), icon: <Trophy size={24} /> },
    ];
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold text-center mb-6">{t('step_goal_title')}</h2>
            <div className="space-y-3">
                {goals.map((g) => (
                    <button
                        key={g.id}
                        onClick={() => { setGoal(g.id); nextStep(); }}
                        className={`w-full p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                            goal === g.id 
                            ? 'bg-gym-primary/10 border-gym-primary text-gym-primary' 
                            : 'bg-gym-card border-gym-border text-gym-text hover:border-gym-muted'
                        }`}
                    >
                        <div className={`p-2 rounded-lg ${goal === g.id ? 'bg-gym-primary text-white dark:text-black' : 'bg-gym-input'}`}>
                            {g.icon}
                        </div>
                        <span className="font-bold text-lg">{g.label}</span>
                        {goal === g.id && <Check className="ml-auto" size={20} />}
                    </button>
                ))}
            </div>
        </div>
    );
  };

  const renderLevel = () => {
    const levels: { id: ExperienceLevel; label: string }[] = [
        { id: 'beginner', label: t('exp_beginner') },
        { id: 'intermediate', label: t('exp_intermediate') },
        { id: 'advanced', label: t('exp_advanced') },
    ];
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold text-center mb-6">{t('step_level_title')}</h2>
            <div className="space-y-3">
                {levels.map((l) => (
                    <button
                        key={l.id}
                        onClick={() => { setExperience(l.id); nextStep(); }}
                        className={`w-full p-5 rounded-2xl border-2 text-center font-bold text-lg transition-all ${
                            experience === l.id 
                            ? 'bg-gym-primary/10 border-gym-primary text-gym-primary' 
                            : 'bg-gym-card border-gym-border text-gym-text hover:border-gym-muted'
                        }`}
                    >
                        {l.label}
                    </button>
                ))}
            </div>
        </div>
    );
  };

  const renderAvailability = () => {
    const opts: Availability[] = [3, 4, 5];
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
             <div className="text-center mb-6">
                <h2 className="text-xl font-bold mb-2">{t('step_avail_title')}</h2>
                <p className="text-sm text-gym-muted">{t('step_avail_desc')}</p>
             </div>
            <div className="grid grid-cols-1 gap-4">
                {opts.map((d) => (
                    <button
                        key={d}
                        onClick={() => { setAvailability(d); nextStep(); }}
                        className={`w-full p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                            availability === d
                            ? 'bg-gym-primary/10 border-gym-primary text-gym-primary' 
                            : 'bg-gym-card border-gym-border text-gym-text hover:border-gym-muted'
                        }`}
                    >
                        <span className="text-3xl font-black">{d}</span>
                        <span className="text-xs uppercase font-bold opacity-70">{t('days_per_week')}</span>
                    </button>
                ))}
            </div>
        </div>
    );
  };

  const renderDetails = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
        <div className="text-center mb-4">
            <h2 className="text-2xl font-black mb-1 text-gym-text">Details</h2>
            <p className="text-sm text-gym-muted font-medium">Tell us about yourself</p>
        </div>
        
        <div className="space-y-4">
            {/* Row 1: First Name & Last Name */}
            <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl py-4 pl-12 pr-4 text-gym-text placeholder-gym-muted outline-none transition-all font-semibold"
                    />
                </div>
                 <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl py-4 pl-12 pr-4 text-gym-text placeholder-gym-muted outline-none transition-all font-semibold"
                    />
                </div>
            </div>

            {/* Row 2: Stats (Age, Weight, Height) */}
            <div className="grid grid-cols-3 gap-3">
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gym-muted" size={16}/>
                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl py-4 pl-9 pr-2 text-gym-text placeholder-gym-muted outline-none transition-all font-semibold text-center"
                    />
                    <span className="absolute -top-2 left-3 bg-gym-card px-1 text-[10px] font-bold text-gym-muted uppercase">Yrs</span>
                </div>
                <div className="relative">
                    <Weight className="absolute left-3 top-1/2 -translate-y-1/2 text-gym-muted" size={16}/>
                    <input
                        type="number"
                        placeholder="Weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl py-4 pl-9 pr-2 text-gym-text placeholder-gym-muted outline-none transition-all font-semibold text-center"
                    />
                    <span className="absolute -top-2 left-3 bg-gym-card px-1 text-[10px] font-bold text-gym-muted uppercase">kg</span>
                </div>
                 <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-gym-muted" size={16}/>
                    <input
                        type="number"
                        placeholder="Height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl py-4 pl-9 pr-2 text-gym-text placeholder-gym-muted outline-none transition-all font-semibold text-center"
                    />
                    <span className="absolute -top-2 left-3 bg-gym-card px-1 text-[10px] font-bold text-gym-muted uppercase">cm</span>
                </div>
            </div>
        </div>
        
        <button 
            onClick={nextStep} 
            disabled={!firstName || !lastName || !weight || !height || !age} 
            className="w-full btn-primary mt-8"
        >
            {t('continue')} <ArrowRight size={20}/>
        </button>
    </div>
  );

  const renderAccount = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
        <div className="text-center mb-6">
            <h2 className="text-xl font-bold mb-2">{t('step_account_title')}</h2>
            <p className="text-sm text-gym-muted">{t('step_account_desc')}</p>
        </div>
        
        <div className="space-y-4">
            <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-12"
                />
            </div>
            <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted" size={18}/>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pl-12"
                />
            </div>
        </div>
        
        <button onClick={nextStep} disabled={!email || !password} className="w-full btn-primary">
            {t('continue')} <ArrowRight size={20}/>
        </button>
    </div>
  );

  const renderSummary = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
        <h2 className="text-xl font-bold text-center mb-6">{t('step_summary_title')}</h2>
        
        <div className="bg-gym-card rounded-2xl border border-gym-border p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-gym-border pb-3">
                <span className="text-gym-muted">{t('summary_goal')}</span>
                <span className="font-bold text-gym-primary">{t(`goal_${goal}` as any)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gym-border pb-3">
                <span className="text-gym-muted">{t('summary_level')}</span>
                <span className="font-bold text-gym-primary">{t(`exp_${experience}` as any)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gym-border pb-3">
                <span className="text-gym-muted">{t('summary_freq')}</span>
                <span className="font-bold text-gym-primary">{availability} {t('days_per_week')}</span>
            </div>
             <div className="flex justify-between items-center border-b border-gym-border pb-3">
                <span className="text-gym-muted">Stats</span>
                <span className="font-bold text-gym-text">{weight}kg / {height}cm</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-gym-muted">Account</span>
                <span className="font-bold text-gym-text truncate max-w-[150px]">{email}</span>
            </div>
        </div>

        {error && <p className="text-gym-accent text-center text-sm font-bold">{error}</p>}

        <button onClick={handleRegisterAndFinish} disabled={isSubmitting} className="w-full btn-primary">
            {isSubmitting ? <Loader2 className="animate-spin" /> : t('finish')}
        </button>
    </div>
  );

  const renderGenerating = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in zoom-in duration-500 py-12">
        <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-gym-input"></div>
            <div className="absolute inset-0 w-32 h-32 rounded-full border-4 border-t-gym-primary border-r-gym-primary border-b-transparent border-l-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Target size={40} className="text-gym-primary animate-pulse" />
            </div>
        </div>
        
        <h2 className="text-2xl font-black text-center">{t('generating_title')}</h2>
        
        <div className="space-y-2 w-full max-w-xs">
            <div className={`flex items-center gap-3 transition-opacity duration-500 ${generationStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
                <Check size={18} className="text-gym-primary" />
                <span className="text-gym-text">{t('generating_step1')}</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-500 ${generationStep >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                <Check size={18} className="text-gym-primary" />
                <span className="text-gym-text">{t('generating_step2')}</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-500 ${generationStep >= 2 ? 'opacity-100' : 'opacity-30'}`}>
                <Check size={18} className="text-gym-primary" />
                <span className="text-gym-text">{t('generating_step3')}</span>
            </div>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center p-4">
      <div className="bg-gym-card w-full max-w-lg p-6 sm:p-8 rounded-3xl border border-gym-border shadow-2xl relative">
        
        {/* Navigation Header */}
        {step > 0 && !isGenerating && (
            <div className="flex items-center gap-4 mb-8">
                <button 
                    onClick={prevStep} 
                    className="p-2 -ml-2 text-gym-muted hover:text-gym-text hover:bg-gym-hover rounded-full transition-all"
                    aria-label="Back"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 flex gap-2">
                    {Array.from({ length: totalSteps - 1 }).map((_, i) => (
                        <div 
                            key={i} 
                            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ease-out ${i < step ? 'bg-gym-primary' : 'bg-gym-input'}`}
                        />
                    ))}
                </div>
            </div>
        )}

        {/* Steps */}
        {isGenerating ? renderGenerating() : (
            <>
                {step === 0 && renderIntro()}
                {step === 1 && renderGoal()}
                {step === 2 && renderLevel()}
                {step === 3 && renderAvailability()}
                {step === 4 && renderDetails()}
                {step === 5 && renderAccount()}
                {step === 6 && renderSummary()}
            </>
        )}

        <style>{`
            .btn-primary {
                @apply bg-gym-primary text-white dark:text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-gym-primary/20 disabled:opacity-70 disabled:cursor-not-allowed;
            }
            .input-field {
                @apply w-full bg-gym-input border border-gym-border focus:border-gym-primary rounded-xl px-4 py-3 text-gym-text outline-none transition-all;
            }
        `}</style>
      </div>
    </div>
  );
};

export default Onboarding;