
import { Program, Exercise, WorkoutSession, UserProfile, ProgramDay, WorkoutExercise } from './types';
import { Language } from './utils/translations';

export const VALID_ACCESS_CODES = ['COACH2024', 'CLIENT-VIP', 'TEST-USER'];

// --- BASE EXERCISE DATABASE ---
const EXERCISES: Record<string, { en: Exercise; fr: Exercise }> = {
  bench_press: {
    en: { id: 'bench_press', name: 'Barbell Bench Press', imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94', description: 'Compound chest exercise. Control the descent.' },
    fr: { id: 'bench_press', name: 'Développé Couché', imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94', description: 'Exercice composé pour les pectoraux. Contrôlez la descente.' }
  },
  squat: {
    en: { id: 'squat', name: 'Barbell Squat', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=ultWZbGWL5c', description: 'King of leg exercises. Keep chest up.' },
    fr: { id: 'squat', name: 'Squat à la Barre', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=ultWZbGWL5c', description: 'Roi des exercices de jambes. Gardez le buste droit.' }
  },
  deadlift: {
    en: { id: 'deadlift', name: 'Deadlift', imageUrl: 'https://images.unsplash.com/photo-1517931524326-bdd55a541177?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q', description: 'Posterior chain builder. Brace your core.' },
    fr: { id: 'deadlift', name: 'Soulevé de Terre', imageUrl: 'https://images.unsplash.com/photo-1517931524326-bdd55a541177?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q', description: 'Renforce la chaîne postérieure. Gainez les abdos.' }
  },
  overhead_press: {
    en: { id: 'overhead_press', name: 'Overhead Press', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=QAQ64hK4Xxs', description: 'Shoulder strength. Don\'t arch your back.' },
    fr: { id: 'overhead_press', name: 'Développé Militaire', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=QAQ64hK4Xxs', description: 'Force des épaules. Ne cambrez pas le dos.' }
  },
  pull_up: {
    en: { id: 'pull_up', name: 'Pull Ups', imageUrl: 'https://images.unsplash.com/photo-1598971639058-211a74a96ded?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g', description: 'Back width. Full range of motion.' },
    fr: { id: 'pull_up', name: 'Tractions', imageUrl: 'https://images.unsplash.com/photo-1598971639058-211a74a96ded?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g', description: 'Largeur du dos. Amplitude complète.' }
  },
  dumbbell_row: {
    en: { id: 'dumbbell_row', name: 'Dumbbell Row', imageUrl: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=pYcpY20QaE8', description: 'Back thickness. Squeeze at top.' },
    fr: { id: 'dumbbell_row', name: 'Rowing Haltère', imageUrl: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=pYcpY20QaE8', description: 'Épaisseur du dos. Contractez en haut.' }
  },
  lunges: {
    en: { id: 'lunges', name: 'Walking Lunges', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=L8fvypPrzzs', description: 'Leg unilateral work. Keep torso upright.' },
    fr: { id: 'lunges', name: 'Fentes Marchées', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=L8fvypPrzzs', description: 'Travail unilatéral des jambes. Buste droit.' }
  },
  plank: {
    en: { id: 'plank', name: 'Plank', imageUrl: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=pSHjTRCQxIw', description: 'Core stability. Don\'t drop hips.' },
    fr: { id: 'plank', name: 'Gainage', imageUrl: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=pSHjTRCQxIw', description: 'Stabilité du tronc. Ne creusez pas le dos.' }
  },
  cardio_hiit: {
    en: { id: 'cardio_hiit', name: 'HIIT Treadmill', imageUrl: 'https://images.unsplash.com/photo-1538805060504-d141f43077ec?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=M38hXj0n060', description: '30s Sprint / 30s Walk. 15 mins total.' },
    fr: { id: 'cardio_hiit', name: 'HIIT Tapis', imageUrl: 'https://images.unsplash.com/photo-1538805060504-d141f43077ec?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=M38hXj0n060', description: '30s Sprint / 30s Marche. 15 mins total.' }
  },
  bicep_curl: {
    en: { id: 'bicep_curl', name: 'Dumbbell Curl', imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo', description: 'Isolate biceps. No swinging.' },
    fr: { id: 'bicep_curl', name: 'Curl Haltères', imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo', description: 'Isolation biceps. Pas de balancement.' }
  },
  tricep_ext: {
    en: { id: 'tricep_ext', name: 'Tricep Extension', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=nRiJVZDpdL0', description: 'Overhead extension. Keep elbows in.' },
    fr: { id: 'tricep_ext', name: 'Extension Triceps', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=nRiJVZDpdL0', description: 'Extension au-dessus de la tête. Coudes serrés.' }
  },
  lat_pulldown: {
    en: { id: 'lat_pulldown', name: 'Lat Pulldown', imageUrl: 'https://images.unsplash.com/photo-1598971639058-211a74a96ded?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc', description: 'Back width builder. Pull to chest.' },
    fr: { id: 'lat_pulldown', name: 'Tirage Vertical', imageUrl: 'https://images.unsplash.com/photo-1598971639058-211a74a96ded?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc', description: 'Largeur du dos. Tirez vers la poitrine.' }
  },
  leg_press: {
    en: { id: 'leg_press', name: 'Leg Press', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ', description: 'Quad focus. Don\'t lock knees.' },
    fr: { id: 'leg_press', name: 'Presse à Cuisses', imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800', youtubeUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ', description: 'Focus quadriceps. Ne verrouillez pas les genoux.' }
  }
};

// --- PROGRAM GENERATION LOGIC ---

export const generateProgram = (profile: UserProfile | null, lang: Language): Program => {
  // Fallback to default if no profile
  if (!profile) return getProgramData(lang);

  const { goal, experience, availability } = profile;
  
  // 1. Determine Training Parameters based on Goal and Level
  let reps = '8-12';
  let rest = 90;
  let setsMultiplier = 1;

  // GOAL ADJUSTMENTS
  if (goal === 'strength') {
    reps = '3-5';
    rest = 180;
    setsMultiplier = 1.0; 
  } else if (goal === 'weight_loss') {
    reps = '12-15';
    rest = 45;
    setsMultiplier = 1.0;
  } else {
    // Hypertrophy (Muscle Gain)
    reps = '8-12';
    rest = 90;
    setsMultiplier = 1.0;
  }

  // EXPERIENCE ADJUSTMENTS (Base sets)
  let setsBase = 3;
  if (experience === 'beginner') setsBase = 3;
  if (experience === 'intermediate') setsBase = 4;
  if (experience === 'advanced') setsBase = 5;
  
  const finalSets = Math.round(setsBase * setsMultiplier);

  // Helper to create WorkoutExercise
  const createWE = (exKey: string, overrideReps?: string): WorkoutExercise => ({
    id: `we_${Math.random().toString(36).substr(2, 9)}`,
    exerciseId: EXERCISES[exKey][lang].id,
    exercise: EXERCISES[exKey][lang],
    sets: finalSets,
    reps: overrideReps || reps,
    restTimeSeconds: rest,
    isCompleted: false
  });

  // --- PREPARED SESSIONS ---

  // Session: Full Body A
  const fbA: WorkoutSession = {
    id: 'sess_fb_a',
    name: lang === 'en' ? 'Full Body A' : 'Corps Complet A',
    description: lang === 'en' ? 'Compound Focus' : 'Focus Composé',
    durationMinutes: 60,
    exercises: [createWE('squat'), createWE('bench_press'), createWE('dumbbell_row'), createWE('overhead_press'), createWE('plank', '60s')]
  };

  // Session: Full Body B
  const fbB: WorkoutSession = {
    id: 'sess_fb_b',
    name: lang === 'en' ? 'Full Body B' : 'Corps Complet B',
    description: lang === 'en' ? 'Posterior & Accessory' : 'Postérieur & Accessoire',
    durationMinutes: 60,
    exercises: [createWE('deadlift'), createWE('lunges'), createWE('pull_up', 'Failure'), createWE('bicep_curl'), createWE('tricep_ext')]
  };

  // Session: Upper Body
  const upper: WorkoutSession = {
    id: 'sess_upper',
    name: lang === 'en' ? 'Upper Body' : 'Haut du Corps',
    description: lang === 'en' ? 'Push & Pull' : 'Poussée & Tirage',
    durationMinutes: 60,
    exercises: [createWE('bench_press'), createWE('dumbbell_row'), createWE('overhead_press'), createWE('lat_pulldown'), createWE('bicep_curl'), createWE('tricep_ext')]
  };

  // Session: Lower Body
  const lower: WorkoutSession = {
    id: 'sess_lower',
    name: lang === 'en' ? 'Lower Body' : 'Bas du Corps',
    description: lang === 'en' ? 'Legs & Core' : 'Jambes & Abdos',
    durationMinutes: 60,
    exercises: [createWE('squat'), createWE('deadlift'), createWE('leg_press'), createWE('lunges'), createWE('plank', '90s')]
  };

  // Session: Push (PPL)
  const push: WorkoutSession = {
    id: 'sess_push',
    name: lang === 'en' ? 'Push Day' : 'Séance Poussée',
    description: lang === 'en' ? 'Chest, Shoulders, Triceps' : 'Pectoraux, Épaules, Triceps',
    durationMinutes: 60,
    exercises: [createWE('bench_press'), createWE('overhead_press'), createWE('squat'), createWE('tricep_ext')]
  };

  // Session: Pull (PPL)
  const pull: WorkoutSession = {
    id: 'sess_pull',
    name: lang === 'en' ? 'Pull Day' : 'Séance Tirage',
    description: lang === 'en' ? 'Back & Biceps' : 'Dos & Biceps',
    durationMinutes: 60,
    exercises: [createWE('deadlift'), createWE('dumbbell_row'), createWE('pull_up'), createWE('bicep_curl')]
  };

  // --- SCHEDULE MAPPING ---

  const schedule: ProgramDay[] = [];
  const labels = lang === 'en' 
    ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    : ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  // Logic to assign sessions based on Availability
  // 3 Days = Full Body Split (A, Rest, B, Rest, A, Rest, Rest)
  // 4 Days = Upper / Lower Split (Upper, Lower, Rest, Upper, Lower, Rest, Rest)
  // 5 Days = Body Part Split / Hybrid (Upper, Lower, Rest, Push, Pull, Legs - simplified to Upper/Lower + FB for this structure)
  
  if (availability === 3) {
    schedule.push(
      { dayOfWeek: 1, label: labels[0], isRestDay: false, workoutSessionId: fbA.id, workoutSession: fbA },
      { dayOfWeek: 2, label: labels[1], isRestDay: true },
      { dayOfWeek: 3, label: labels[2], isRestDay: false, workoutSessionId: fbB.id, workoutSession: fbB },
      { dayOfWeek: 4, label: labels[3], isRestDay: true },
      { dayOfWeek: 5, label: labels[4], isRestDay: false, workoutSessionId: fbA.id, workoutSession: fbA },
      { dayOfWeek: 6, label: labels[5], isRestDay: true },
      { dayOfWeek: 7, label: labels[6], isRestDay: true }
    );
  } else if (availability === 4) {
    schedule.push(
      { dayOfWeek: 1, label: labels[0], isRestDay: false, workoutSessionId: upper.id, workoutSession: upper },
      { dayOfWeek: 2, label: labels[1], isRestDay: false, workoutSessionId: lower.id, workoutSession: lower },
      { dayOfWeek: 3, label: labels[2], isRestDay: true },
      { dayOfWeek: 4, label: labels[3], isRestDay: false, workoutSessionId: upper.id, workoutSession: upper },
      { dayOfWeek: 5, label: labels[4], isRestDay: false, workoutSessionId: lower.id, workoutSession: lower },
      { dayOfWeek: 6, label: labels[5], isRestDay: true },
      { dayOfWeek: 7, label: labels[6], isRestDay: true }
    );
  } else {
    // 5 Days - Hybrid (Upper, Lower, Rest, Push, Pull, Lower)
    schedule.push(
      { dayOfWeek: 1, label: labels[0], isRestDay: false, workoutSessionId: upper.id, workoutSession: upper },
      { dayOfWeek: 2, label: labels[1], isRestDay: false, workoutSessionId: lower.id, workoutSession: lower },
      { dayOfWeek: 3, label: labels[2], isRestDay: true },
      { dayOfWeek: 4, label: labels[3], isRestDay: false, workoutSessionId: push.id, workoutSession: push },
      { dayOfWeek: 5, label: labels[4], isRestDay: false, workoutSessionId: pull.id, workoutSession: pull },
      { dayOfWeek: 6, label: labels[5], isRestDay: false, workoutSessionId: lower.id, workoutSession: lower },
      { dayOfWeek: 7, label: labels[6], isRestDay: true }
    );
  }

  let progName = '';
  if (lang === 'en') {
    progName = `${goal === 'weight_loss' ? 'Fat Loss' : goal === 'muscle_gain' ? 'Hypertrophy' : 'Strength'} - ${experience}`;
  } else {
    progName = `${goal === 'weight_loss' ? 'Perte de Gras' : goal === 'muscle_gain' ? 'Hypertrophie' : 'Force'} - ${experience === 'beginner' ? 'Débutant' : experience === 'intermediate' ? 'Intermédiaire' : 'Avancé'}`;
  }

  return {
    id: `prog_${profile.email}_${Date.now()}`,
    name: progName,
    coachName: 'IronCoach',
    schedule: schedule
  };
};

export const getProgramData = (lang: Language): Program => {
  const defaultProfile: UserProfile = {
    firstName: 'Guest',
    lastName: 'User',
    age: 25,
    height: 175,
    weight: 70,
    goal: 'muscle_gain',
    experience: 'intermediate',
    availability: 3,
    joinedAt: new Date().toISOString(),
    email: 'guest@example.com',
    onboardingCompleted: true
  };
  return generateProgram(defaultProfile, lang);
};