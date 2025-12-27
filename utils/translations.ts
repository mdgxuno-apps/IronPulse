

export type Language = 'en' | 'fr';

export const TRANSLATIONS = {
  en: {
    // Splash
    splash_start: "Start Now",
    splash_login: "I have an account",

    // General
    loading: "Loading...",
    coach: "Coach",
    back: "Back",
    continue: "Continue",
    finish: "Generate Program",
    
    // Auth
    login_title: "Welcome Back",
    login_subtitle: "Enter your email to continue training.",
    email_placeholder: "Email",
    password_placeholder: "Password",
    login_btn: "Login",
    register_btn: "Create Account",
    invalid_credentials: "Invalid email or password.",
    logout: "Logout",

    // Onboarding Wizard
    step_intro_title: "Welcome to IronPulse",
    step_intro_desc: "Your personalized AI coach. Let's build your perfect program together in less than 2 minutes.",
    
    step_goal_title: "What is your main goal?",
    goal_weight_loss: "Weight Loss",
    goal_muscle_gain: "Muscle Gain",
    goal_strength: "Strength & Power",

    step_level_title: "What is your fitness level?",
    exp_beginner: "Beginner",
    exp_intermediate: "Intermediate",
    exp_advanced: "Advanced",

    step_avail_title: "Weekly Availability",
    step_avail_desc: "How many days can you train per week?",
    days_per_week: "days / week",

    step_account_title: "Create your account",
    step_account_desc: "Save your progress and start your 7-day free trial.",
    
    step_summary_title: "Program Summary",
    summary_goal: "Goal",
    summary_level: "Level",
    summary_freq: "Frequency",
    
    generating_title: "Building your Program...",
    generating_step1: "Analyzing profile...",
    generating_step2: "Selecting exercises...",
    generating_step3: "Optimizing schedule...",

    // Dashboard
    current_program: "Current Program",
    this_week: "This Week",
    active_recovery: "Active Recovery",
    rest_day_desc: "Stretch, hydrate, and prepare for tomorrow.",
    exercises_count: "Exercises",
    min: "min",
    tools: "Tools",
    
    // Subscription
    sub_expired_title: "Trial Expired",
    sub_expired_desc: "Your 7-day free trial has ended. Subscribe to continue accessing your personalized program.",
    sub_btn: "Subscribe Now",

    // Tools / 1RM
    tools_title: "Training Tools",
    orm_calculator: "1RM Calculator",
    orm_subtitle: "Calculate your theoretical One Rep Max.",
    weight_kg: "Weight (kg)",
    reps_label: "Reps",
    calculate: "Calculate",
    your_max_is: "Your 1RM is",
    orm_disclaimer: "Based on the Epley formula. Use as an estimate.",
    
    // Workout Player
    exercise_of: "Exercise {current} of {total}",
    sets: "Sets",
    reps: "Reps",
    rest: "Rest",
    rest_timer: "Rest Timer",
    current_sets: "Current Sets",
    set: "Set",
    prev: "Prev",
    next_exercise: "Next Exercise",
    finish_workout: "Finish Workout",
    workout_complete: "Workout Complete!",
    great_job: "Great job pushing your limits today.",
    done: "Done",
    
    // Media Switcher
    view_video: "Video",
    view_images: "Images",
    start_pos: "Start Position",
    end_pos: "End Position",
    split_view: "Side-by-Side",
    motion: "Motion",
    
    // Timer
    reset: "Reset",
    
    // AI Coach
    ai_coach_title: "AI Coach",
    ai_coach_intro: "Hi! I'm your AI Coach. Ask me anything about {exercise}, like form tips or alternatives!",
    ai_thinking: "Coach is thinking...",
    ask_placeholder: "Ask about form, pain, reps...",
    send: "Send",

    // Theme
    theme_dark: "Dark Mode",
    theme_light: "Light Mode",
  },
  fr: {
    // Splash
    splash_start: "Commencer",
    splash_login: "J'ai déjà un compte",

    // General
    loading: "Chargement...",
    coach: "Entraîneur",
    back: "Retour",
    continue: "Continuer",
    finish: "Générer le Programme",
    
    // Auth
    login_title: "Bon retour",
    login_subtitle: "Entrez votre email pour continuer.",
    email_placeholder: "Email",
    password_placeholder: "Mot de passe",
    login_btn: "Se connecter",
    register_btn: "Créer un compte",
    invalid_credentials: "Email ou mot de passe incorrect.",
    logout: "Déconnexion",

    // Onboarding Wizard
    step_intro_title: "Bienvenue sur IronPulse",
    step_intro_desc: "Votre coach IA personnalisé. Créons votre programme parfait en moins de 2 minutes.",
    
    step_goal_title: "Quel est votre objectif principal ?",
    goal_weight_loss: "Perte de Poids",
    goal_muscle_gain: "Prise de Masse",
    goal_strength: "Force & Puissance",

    step_level_title: "Quel est votre niveau ?",
    exp_beginner: "Débutant",
    exp_intermediate: "Intermédiaire",
    exp_advanced: "Avancé",

    step_avail_title: "Disponibilité Hebdomadaire",
    step_avail_desc: "Combien de séances par semaine ?",
    days_per_week: "séances / semaine",

    step_account_title: "Créez votre compte",
    step_account_desc: "Sauvegardez votre progression et activez l'essai gratuit de 7 jours.",
    
    step_summary_title: "Récapitulatif",
    summary_goal: "Objectif",
    summary_level: "Niveau",
    summary_freq: "Fréquence",
    
    generating_title: "Création du Programme...",
    generating_step1: "Analyse du profil...",
    generating_step2: "Sélection des exercices...",
    generating_step3: "Optimisation du planning...",

    // Dashboard
    current_program: "Programme Actuel",
    this_week: "Cette Semaine",
    active_recovery: "Récupération Active",
    rest_day_desc: "Étirez-vous, hydratez-vous et préparez-vous pour demain.",
    exercises_count: "Exer.",
    min: "min",
    tools: "Outils",

    // Subscription
    sub_expired_title: "Essai Terminé",
    sub_expired_desc: "Votre essai gratuit de 7 jours est terminé. Abonnez-vous pour continuer à accéder à votre programme.",
    sub_btn: "S'abonner",

    // Tools / 1RM
    tools_title: "Outils d'entraînement",
    orm_calculator: "Calculateur 1RM",
    orm_subtitle: "Calculez votre répétition maximale théorique.",
    weight_kg: "Poids (kg)",
    reps_label: "Répétitions",
    calculate: "Calculer",
    your_max_is: "Votre 1RM est",
    orm_disclaimer: "Basé sur la formule Epley. Utiliser comme estimation.",
    
    // Workout Player
    exercise_of: "Exercice {current} sur {total}",
    sets: "Séries",
    reps: "Réps",
    rest: "Repos",
    rest_timer: "Minuteur de Repos",
    current_sets: "Séries en Cours",
    set: "Série",
    prev: "Préc",
    next_exercise: "Exercice Suivant",
    finish_workout: "Terminer",
    workout_complete: "Séance Terminée !",
    great_job: "Beau travail aujourd'hui !",
    done: "Fait",
    
    // Media Switcher
    view_video: "Vidéo",
    view_images: "Images",
    start_pos: "Position Initiale",
    end_pos: "Position Finale",
    split_view: "Comparaison",
    motion: "Mouvement",
    
    // Timer
    reset: "RàZ",
    
    // AI Coach
    ai_coach_title: "Coach IA",
    ai_coach_intro: "Salut ! Je suis ton Coach IA. Pose-moi des questions sur : {exercise} !",
    ai_thinking: "Le coach réfléchit...",
    ask_placeholder: "Question sur la forme, douleur...",
    send: "Envoyer",

    // Theme
    theme_dark: "Mode Sombre",
    theme_light: "Mode Clair",
  }
};