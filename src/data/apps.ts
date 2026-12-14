export interface AppScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface FitnessApp {
  id: 'foodlens' | 'home-workout' | 'six-pack' | 'workout-men' | 'workout-women' | 'formforge';
  name: string;
  shortName: string;
  tagline: string;
  routineSlot: string;
  category: string;
  summary: string;
  highlights: string[];
  icon: string;
  iosUrl: string | null;
  androidUrl: string | null;
  status: 'live' | 'android-live' | 'coming-soon';
  screens: AppScreen[];
  heroMetric: string;
  bestFor: string[];
}

export const DEVELOPER_STORE_LINKS = {
  appleDeveloper: 'https://apps.apple.com/za/developer/fynova-technologies/id1828392798',
  googlePlayDeveloper: 'https://play.google.com/store/apps/developer?id=Fynova+Technologies&hl=en',
  companyName: 'Fynova Technologies',
};

export const FITNESS_APPS: FitnessApp[] = [
  {
    id: 'foodlens',
    name: 'FoodLens AI: Calorie Tracker',
    shortName: 'FoodLens AI',
    tagline: 'Snap one meal photo. Get instant calories and macros.',
    routineSlot: 'Every Meal',
    category: 'AI Nutrition',
    summary:
      'Point your camera at any plate to break down calories, protein, carbs, fat, and hydration without manual typing.',
    highlights: [
      'AI photo recognition plus barcode and nutrition label scanning',
      'Live daily calorie budget with protein, carb, and fat rings',
      'Custom meal builder, diet profiles, and daily water log',
    ],
    icon: '/assets/icons/foodlens.jpg',
    iosUrl: 'https://apps.apple.com/app/foodlens-ai-calorie-tracker/id6758303127',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.fynova.calorieTracker.calorie_tracker',
    status: 'live',
    heroMetric: '4 Capture Modes',
    bestFor: ['cut', 'muscle', 'tone', 'abs'],
    screens: [
      {
        id: 'scan',
        label: 'AI Food Scan',
        src: '/assets/screens/foodlens/scan.png',
        alt: 'FoodLens AI camera viewfinder scanning a plate of food',
      },
      {
        id: 'macros',
        label: 'Macro Detail',
        src: '/assets/screens/foodlens/macros.png',
        alt: 'FoodLens AI detailed calorie, protein, fat, carbs, fiber, and sodium breakdown',
      },
      {
        id: 'diet',
        label: 'Diet Profile',
        src: '/assets/screens/foodlens/diet.png',
        alt: 'FoodLens AI diet preference onboarding screen for classic, vegetarian, pescatarian, and vegan',
      },
    ],
  },
  {
    id: 'home-workout',
    name: 'Workout at Home: Daily Fitness',
    shortName: 'Workout at Home',
    tagline: 'No gym. No gear. Daily bodyweight circuits that stick.',
    routineSlot: 'Daily Habit',
    category: 'No-Equipment',
    summary:
      'Build a repeatable daily training habit with 100+ bodyweight moves, stretching flows, and offline plans built for tight spaces.',
    highlights: [
      '100+ zero-equipment bodyweight and mobility exercises',
      'Weekly workout, calorie burn, and weight goal rings',
      'Works completely offline in apartments, parks, or hotels',
    ],
    icon: '/assets/icons/home_workout.jpg',
    iosUrl: 'https://apps.apple.com/app/workout-at-home-fitness/id6759362873',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.fynova.homeWorkoutApp',
    status: 'live',
    heroMetric: '100+ Bodyweight Moves',
    bestFor: ['cut', 'tone', 'abs'],
    screens: [
      {
        id: 'workouts',
        label: 'Focus Library',
        src: '/assets/screens/home-workout/workouts.png',
        alt: 'Workout at Home discovery screen with anatomical focus areas and trending workouts',
      },
      {
        id: 'today',
        label: 'Weekly Goals',
        src: '/assets/screens/home-workout/today.png',
        alt: 'Workout at Home weekly goal progress rings and daily plan screen',
      },
      {
        id: 'progress',
        label: 'Progress Map',
        src: '/assets/screens/home-workout/progress.png',
        alt: 'Workout at Home personalized 90-day weight progress roadmap',
      },
    ],
  },
  {
    id: 'six-pack',
    name: '6 Pack Abs: 30 Day Challenge',
    shortName: '6 Pack Abs',
    tagline: 'Thirty days of progressive core circuits at home.',
    routineSlot: '10-Min Core',
    category: 'Core Focus',
    summary:
      'Follow a structured 30-day abdominal ramp from beginner to advanced with 100+ targeted core moves and built-in streak tracking.',
    highlights: [
      'Progressive 30-day schedule across three difficulty tiers',
      '100+ equipment-free upper, lower, and oblique exercises',
      'Streak calendar, calorie burn graph, and BMI tracker',
    ],
    icon: '/assets/icons/six_pack.png',
    iosUrl: null,
    androidUrl: 'https://play.google.com/store/apps/details?id=com.fynova.sixpack',
    status: 'android-live',
    heroMetric: '30-Day Core Ramp',
    bestFor: ['abs', 'cut'],
    screens: [
      {
        id: 'plan',
        label: '30-Day Ramp',
        src: '/assets/screens/six-pack/plan.png',
        alt: '6 Pack Abs 30-day intermediate challenge schedule with rest days and streak count',
      },
      {
        id: 'day1',
        label: 'Daily Circuit',
        src: '/assets/screens/six-pack/day1.png',
        alt: '6 Pack Abs Day 1 workout queue showing 14 exercises and 10 minute timer',
      },
      {
        id: 'reports',
        label: 'Streak & BMI',
        src: '/assets/screens/six-pack/reports.png',
        alt: '6 Pack Abs reports screen with streak history, calorie curve, and BMI gauge',
      },
    ],
  },
  {
    id: 'workout-men',
    name: 'Workout for Men: Home & Gym',
    shortName: 'Workout for Men',
    tagline: 'Structured muscle and strength splits at home or under iron.',
    routineSlot: 'Strength Split',
    category: 'Men Strength',
    summary:
      'Switch seamlessly between no-equipment home strength days and gym weightlifting sessions with 200+ video-guided exercises.',
    highlights: [
      '200+ strength exercises split by chest, back, arms, abs, and legs',
      '28-day full body and lower body progressive challenges',
      'Post-session effort rating, weight logging, and BMI tracking',
    ],
    icon: '/assets/icons/workout_men.jpg',
    iosUrl: 'https://apps.apple.com/app/workout-for-men-home-gym/id6759082726',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.fynova.workout_men',
    status: 'live',
    heroMetric: '200+ Guided Lifts',
    bestFor: ['muscle', 'abs', 'cut'],
    screens: [
      {
        id: 'home',
        label: 'Muscle Splits',
        src: '/assets/screens/workout-men/home.png',
        alt: 'Workout for Men home feed with body focus filters and 28-day full body challenge',
      },
      {
        id: 'session',
        label: 'Active Session',
        src: '/assets/screens/workout-men/session.png',
        alt: 'Workout for Men active Day 1 exercise checklist with checkmarks and resume button',
      },
      {
        id: 'completed',
        label: 'Session Log',
        src: '/assets/screens/workout-men/completed.png',
        alt: 'Workout for Men completed workout rating, weight log, and BMI tracker',
      },
    ],
  },
  {
    id: 'workout-women',
    name: 'Workout for Women: Slim & Tone',
    shortName: 'Workout for Women',
    tagline: 'Sculpting, glutes, HIIT, and yoga designed for women.',
    routineSlot: 'Sculpt & Flow',
    category: 'Women Fitness',
    summary:
      'Combine full-body toning, targeted glute and arm sculpting, cardio HIIT, and recovery yoga in flexible home or gym sessions.',
    highlights: [
      '200+ women-focused strength, booty, HIIT, and yoga movements',
      'Live rep countdowns with clear visual form demonstrations',
      'Weekly weight curves, streak badges, and calorie analytics',
    ],
    icon: '/assets/icons/workout_women.jpg',
    iosUrl: 'https://apps.apple.com/app/workout-for-women-slim-tone/id6758927958',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.fynova.workout_for_women',
    status: 'live',
    heroMetric: '200+ Sculpt Moves',
    bestFor: ['tone', 'cut'],
    screens: [
      {
        id: 'home',
        label: 'Daily Feed',
        src: '/assets/screens/workout-women/home.png',
        alt: 'Workout for Women daily workouts feed with focus area body map and yoga sessions',
      },
      {
        id: 'active',
        label: 'Guided Reps',
        src: '/assets/screens/workout-women/active.png',
        alt: 'Workout for Women live workout countdown screen with exercise photography',
      },
      {
        id: 'reports',
        label: 'Weight Trends',
        src: '/assets/screens/workout-women/reports.png',
        alt: 'Workout for Women reports screen showing weight trend graph and BMI status',
      },
    ],
  },
  {
    id: 'formforge',
    name: 'FormForge: AI Gym & Strength',
    shortName: 'FormForge',
    tagline: 'Know your body before you train. Every lift recalculated.',
    routineSlot: 'Coming Next',
    category: 'AI Gym Flagship',
    summary:
      'Our upcoming flagship gym engine pairs photo body-composition analysis with lagging-lift diagnostics, AI coaching, and gym volume leaderboards.',
    highlights: [
      'Photo-based body composition and symmetry tracking',
      'Session-by-session load recalculation that flags stalled lifts',
      'AI Coach chat, Push/Pull/Legs splits, and gym weekly kg challenges',
    ],
    icon: '/assets/icons/formforge.jpg',
    iosUrl: null,
    androidUrl: null,
    status: 'coming-soon',
    heroMetric: 'Early Access Open',
    bestFor: ['muscle'],
    screens: [
      {
        id: 'deadlift',
        label: 'Lagging Lift Engine',
        src: '/assets/gym/deadlift-chalk.jpg',
        alt: 'FormForge heavy deadlift setup in dark gym with chalk dust',
      },
      {
        id: 'rack',
        label: 'Hypertrophy Splits',
        src: '/assets/gym/squat-rack.jpg',
        alt: 'FormForge squat rack session with atmospheric rim lighting',
      },
      {
        id: 'grip',
        label: 'Gym Challenges',
        src: '/assets/gym/barbell-grip.jpg',
        alt: 'FormForge chalked hands gripping a knurled iron barbell',
      },
    ],
  },
];

export const LIVE_APPS = FITNESS_APPS.filter((app) => app.status !== 'coming-soon');
export const FORMFORGE_APP = FITNESS_APPS.find((app) => app.id === 'formforge')!;

export interface MealScanHotspot {
  id: string;
  label: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  xPercent: number;
  yPercent: number;
}

export interface ScanMealDemo {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  totalKcal: number;
  protein: number;
  carbs: number;
  fat: number;
  healthScore: string;
  hotspots: MealScanHotspot[];
}

export const MEAL_SCAN_DEMOS: ScanMealDemo[] = [
  {
    id: 'salmon-plate',
    title: 'Seared Salmon & Avocado Plate',
    subtitle: 'High-protein recovery lunch',
    image: '/assets/generated/foodlens-plate.jpg',
    totalKcal: 735,
    protein: 51,
    carbs: 39,
    fat: 39,
    healthScore: '9.4 / 10',
    hotspots: [
      { id: 'salmon', label: 'Seared Salmon', kcal: 310, protein: 34, carbs: 0, fat: 18, xPercent: 40, yPercent: 37 },
      { id: 'eggs', label: 'Soft-Boiled Eggs', kcal: 145, protein: 12, carbs: 1, fat: 10, xPercent: 61, yPercent: 34 },
      { id: 'avocado', label: 'Fresh Avocado', kcal: 120, protein: 1, carbs: 6, fat: 11, xPercent: 51, yPercent: 55 },
      { id: 'sweet-potato', label: 'Roasted Sweet Potato', kcal: 110, protein: 2, carbs: 26, fat: 0, xPercent: 39, yPercent: 68 },
      { id: 'broccolini', label: 'Charred Broccolini', kcal: 50, protein: 2, carbs: 6, fat: 0, xPercent: 65, yPercent: 65 },
    ],
  },
  {
    id: 'brunch-board',
    title: 'Protein Brunch Platter',
    subtitle: 'Detected from real FoodLens UI scan',
    image: '/assets/screens/foodlens/scan.png',
    totalKcal: 918,
    protein: 52,
    carbs: 38,
    fat: 61,
    healthScore: '8.1 / 10',
    hotspots: [
      { id: 'grapes', label: 'Black Grapes', kcal: 67, protein: 1, carbs: 17, fat: 0, xPercent: 36, yPercent: 31 },
      { id: 'boiled-eggs', label: 'Seasoned Eggs', kcal: 310, protein: 24, carbs: 2, fat: 22, xPercent: 67, yPercent: 35 },
      { id: 'prosciutto', label: 'Cured Bacon & Ham', kcal: 541, protein: 27, carbs: 19, fat: 39, xPercent: 62, yPercent: 54 },
    ],
  },
];

export interface TrainingZone {
  id: string;
  label: string;
  duration: string;
  burn: string;
  equipment: string;
  appId: FitnessApp['id'];
  sampleMoves: { name: string; prescription: string }[];
}

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'core',
    label: 'Core & 6-Pack',
    duration: '10 min',
    burn: '90 kcal',
    equipment: 'No equipment',
    appId: 'six-pack',
    sampleMoves: [
      { name: 'Jumping Jacks Warmup', prescription: '00:20' },
      { name: 'Crunch Kicks', prescription: '00:20' },
      { name: 'Long Arm Crunches', prescription: '12 reps' },
      { name: 'High Plank Hold', prescription: '00:45' },
    ],
  },
  {
    id: 'full-body',
    label: 'Zero-Gear Home',
    duration: '18 min',
    burn: '165 kcal',
    equipment: 'Bodyweight only',
    appId: 'home-workout',
    sampleMoves: [
      { name: 'Tempo Push-Ups', prescription: '3 x 12' },
      { name: 'Reverse Lunges', prescription: '3 x 14' },
      { name: 'Mountain Climbers', prescription: '00:40' },
      { name: 'Full Body Mobility Flow', prescription: '04:00' },
    ],
  },
  {
    id: 'men-strength',
    label: 'Chest, Back & Arms',
    duration: '28 min',
    burn: '240 kcal',
    equipment: 'Home or Gym',
    appId: 'workout-men',
    sampleMoves: [
      { name: 'Incline Press / Decline Push-Up', prescription: '4 x 10' },
      { name: 'Dumbbell Shoulder Press', prescription: '3 x 12' },
      { name: 'Chest Intermediate Circuit', prescription: '15 moves' },
      { name: 'Cross Arm Crunches', prescription: '3 x 15' },
    ],
  },
  {
    id: 'women-sculpt',
    label: 'Glutes, Tone & Flow',
    duration: '20 min',
    burn: '180 kcal',
    equipment: 'Mat or Gym',
    appId: 'workout-women',
    sampleMoves: [
      { name: 'Glute Bridge Pulses', prescription: '3 x 18' },
      { name: 'Kneeling Tricep Extension', prescription: '3 x 10' },
      { name: 'Low-Impact HIIT Finisher', prescription: '05:00' },
      { name: 'Evening Stretch & Yoga', prescription: '06:00' },
    ],
  },
  {
    id: 'iron-hypertrophy',
    label: 'Heavy Barbell Iron',
    duration: '50 min',
    burn: '410 kcal',
    equipment: 'Commercial or Home Gym',
    appId: 'formforge',
    sampleMoves: [
      { name: 'Barbell Squat (Target Load Auto-Set)', prescription: '4 x 6' },
      { name: 'Seated Shoulder Press', prescription: '3 x 10' },
      { name: 'Deadlift Progression Check', prescription: '3 x 5' },
      { name: 'Rest Timer & Weekly Volume XP', prescription: '90s rest' },
    ],
  },
];
