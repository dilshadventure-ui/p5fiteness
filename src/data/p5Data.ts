export type ServiceSlug =
  | 'weight-training'
  | 'strength-and-conditioning'
  | 'weight-loss-program'
  | 'weight-gain-program'
  | 'cardio-training'
  | 'muscle-training'
  | 'body-transformation'
  | 'core-and-abs-training'
  | 'fitness-consultation'
  | 'diet-and-nutrition-guidance'
  | 'yoga-sessions';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | `/services/${ServiceSlug}`
  | '/team'
  | '/gallery'
  | '/contact';

export const BUSINESS_INFO = {
  brandName: 'P5 Fitness',
  address: 'Third Floor, Mahagun Mart, TF 05, Sector 78, Noida, Uttar Pradesh 201305',
  shortLocation: 'Mahagun Mart, TF 05 · Sector 78, Noida',
  email: 'info@p5fitness.com',
  emailHref: 'mailto:info@p5fitness.com',
  primaryPhoneDisplay: '+91 92203 71767',
  primaryPhoneShort: '092203 71767',
  primaryPhoneTel: 'tel:09220371767',
  primaryWhatsApp: 'https://wa.me/919220371767',
  secondaryPhoneDisplay: '+91 92113 07660',
  secondaryPhoneShort: '092113 07660',
  secondaryPhoneTel: 'tel:09211307660',
  instagramUrl: 'https://www.instagram.com/p5fitness_noida78/',
  instagramHandle: '@p5fitness_noida78',
  googleMapsUrl: 'https://maps.app.goo.gl/Mebrjg8qGR3CWpZg7',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=P5+Fitness,+Mahagun+Mart,+TF+05,+Sector+78,+Noida,+Uttar+Pradesh+201305&output=embed',
  hoursSummary: 'Mon – Sat: 5:30 AM – 10:30 PM · Sun: 7:00 AM – 8:00 PM',
} as const;

export type BranchName = 'Noida Sec 78' | 'Noida Sec 18' | 'Gaur City 1, Greater Noida';

export interface BranchInfo {
  id: string;
  number: string;
  name: BranchName;
  subtitle: string;
  address: string;
  hours: string;
  phoneDisplay: string;
  phoneTel: string;
  secondaryPhoneDisplay: string;
  secondaryPhoneTel: string;
  email: string;
  mapsUrl: string;
  highlights: string[];
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'noida-sec-78',
    number: '01',
    name: 'Noida Sec 78',
    subtitle: 'Flagship Center · Mahagun Mart, TF 05',
    address: 'Third Floor, Mahagun Mart, TF 05, Sector 78, Noida, Uttar Pradesh 201305',
    hours: 'Mon – Sat: 5:30 AM – 10:30 PM · Sun: 7:00 AM – 8:00 PM',
    phoneDisplay: '+91 92203 71767',
    phoneTel: 'tel:09220371767',
    secondaryPhoneDisplay: '+91 92113 07660',
    secondaryPhoneTel: 'tel:09211307660',
    email: 'info@p5fitness.com',
    mapsUrl: 'https://maps.app.goo.gl/Mebrjg8qGR3CWpZg7',
    highlights: [
      'Commercial Olympic Power Racks & Pin-Loaded Biomechanics',
      'Climate-Controlled Cardio Deck & Sprung-Wood Zumba/Yoga Studio',
      'Sanitized Locker Bays, Showers & UPI / Card / NFC Desk Billing',
    ],
  },
  {
    id: 'noida-sec-18',
    number: '02',
    name: 'Noida Sec 18',
    subtitle: 'Central Noida Branch · Sector 18',
    address: 'Sector 18, Noida, Uttar Pradesh',
    hours: 'Mon – Sat: 5:30 AM – 10:30 PM · Sun: 7:00 AM – 8:00 PM',
    phoneDisplay: '+91 92203 71767',
    phoneTel: 'tel:09220371767',
    secondaryPhoneDisplay: '+91 92113 07660',
    secondaryPhoneTel: 'tel:092113 07660',
    email: 'info@p5fitness.com',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P5+Fitness+Sector+18+Noida',
    highlights: [
      'Accessible Hub for Central Noida & Metro Commuters',
      'Strength & Hypertrophy Floor, Cardio Zone & Core Conditioning',
      'Personal Training, Weight Loss & Body Transformation Programs',
    ],
  },
  {
    id: 'gaur-city-1',
    number: '03',
    name: 'Gaur City 1, Greater Noida',
    subtitle: 'Greater Noida West Branch · Gaur City 1',
    address: 'Gaur City 1, Greater Noida, Uttar Pradesh',
    hours: 'Mon – Sat: 5:30 AM – 10:30 PM · Sun: 7:00 AM – 8:00 PM',
    phoneDisplay: '+91 92203 71767',
    phoneTel: 'tel:09220371767',
    secondaryPhoneDisplay: '+91 92113 07660',
    secondaryPhoneTel: 'tel:092113 07660',
    email: 'info@p5fitness.com',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P5+Fitness+Gaur+City+1+Greater+Noida',
    highlights: [
      'Dedicated Neighborhood Center for Gaur City 1 & Greater Noida West',
      'Weight Training, Muscle Building, Nutrition Guidance & Yoga Batches',
      'Beginner-Friendly Onboarding & Morning/Evening Coach Support',
    ],
  },
];

export const IMAGES = {
  heroGymFloor: '/src/assets/images/hero_p5_gym_floor_1797332442866.jpg',
  strengthZone: '/src/assets/images/strength_hypertrophy_zone_1797332441879.jpg',
  cardioStudio: '/src/assets/images/cardio_zumba_studio_1797332443398.jpg',
  coachVikram: '/src/assets/images/coach_head_strength_1797332443937.jpg',
  coachAnanya: '/src/assets/images/coach_zumba_yoga_1797332444221.jpg',
  coachRohan: '/src/assets/images/coach_personal_trainer_1797332445693.jpg',
  serviceWeightLoss: '/src/assets/images/service_weight_loss_1797337816230.jpg',
  serviceWeightGain: '/src/assets/images/service_weight_gain_1797337815999.jpg',
  serviceMuscleTraining: '/src/assets/images/service_muscle_training_1797337818028.jpg',
  serviceCoreAbs: '/src/assets/images/service_core_abs_1797337816145.jpg',
  serviceDietNutrition: '/src/assets/images/service_diet_nutrition_1797337817178.jpg',
  serviceYogaSessions: '/src/assets/images/service_yoga_sessions_1797337817876.jpg',
} as const;

export const NAV_LINKS: Array<{ label: string; path: PageRoute }> = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Team', path: '/team' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  equipmentList: string[];
  image?: string;
  trialGoal: 'Strength' | 'Cardio' | 'Zumba & Yoga';
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength',
    index: '01',
    title: 'Strength & Hypertrophy',
    summary:
      'Build lean muscle and raw strength on calibrated free weights, commercial power racks, pin-loaded chest presses, leg curls, and low cable rows.',
    equipmentList: [
      'Heavy-duty Olympic Power Racks & Deadlifting Platforms',
      'Pin-loaded Chest Press, Leg Curl & Low Cable Row Stations',
      'Knurled Dumbbell Rack (2.5 kg to 50 kg)',
    ],
    image: IMAGES.strengthZone,
    trialGoal: 'Strength',
  },
  {
    id: 'cardio',
    index: '02',
    title: 'Cardio & Endurance',
    summary:
      'High-output conditioning deck engineered with commercial incline treadmills, smooth-stride cross-trainers, and structured HIIT sprint lanes.',
    equipmentList: [
      'Commercial Incline Treadmills & Elliptical Cross-Trainers',
      'Dedicated HIIT Conditioning & Kettlebell Zone',
      'Heart-rate paced fat-loss & stamina sessions',
    ],
    image: IMAGES.cardioStudio,
    trialGoal: 'Cardio',
  },
  {
    id: 'group',
    index: '03',
    title: 'Group Classes',
    summary:
      'High-energy morning and evening Zumba choreography paired with restorative guided Yoga on a sprung studio floor for balance and mobility.',
    equipmentList: [
      'Daily high-tempo Zumba rhythm workouts',
      'Restorative Hatha & Vinyasa Yoga flows',
      'Post-lift flexibility & core recovery blocks',
    ],
    trialGoal: 'Zumba & Yoga',
  },
  {
    id: 'personal-training',
    index: '04',
    title: '1-on-1 Personal Training',
    summary:
      'Custom progressive overload programming, biomechanical form correction, and practical Indian meal guidance tailored to your schedule.',
    equipmentList: [
      'Bi-weekly body composition & strength tracking',
      'Form-first coaching on compound barbell lifts',
      'Sustainable fat-loss & muscle-gain nutrition plans',
    ],
    trialGoal: 'Strength',
  },
];

export interface CrowdDaySchedule {
  day: string;
  tag: string;
  bestWindow: string;
  summary: string;
  slots: Array<{
    time: string;
    occupancy: number;
    level: 'Quiet' | 'Moderate' | 'Peak';
  }>;
}

export const CROWD_GUIDE: CrowdDaySchedule[] = [
  {
    day: 'Wednesday',
    tag: 'Best Mid-Week Calm',
    bestWindow: '7:30 AM – 11:30 AM',
    summary:
      'Wednesday mornings offer near-zero wait times on power racks, bench stations, and cable towers—ideal for heavy compound days.',
    slots: [
      { time: '6 AM', occupancy: 55, level: 'Moderate' },
      { time: '9 AM', occupancy: 22, level: 'Quiet' },
      { time: '12 PM', occupancy: 25, level: 'Quiet' },
      { time: '5 PM', occupancy: 65, level: 'Moderate' },
      { time: '7 PM', occupancy: 88, level: 'Peak' },
      { time: '9 PM', occupancy: 35, level: 'Quiet' },
    ],
  },
  {
    day: 'Friday',
    tag: 'Quiet Friday Nights',
    bestWindow: '8:15 PM – 10:30 PM',
    summary:
      'Friday late evenings clear out early across our training floors. Enjoy open dumbbells, pin-loaded machines, and unhurried cardio.',
    slots: [
      { time: '6 AM', occupancy: 52, level: 'Moderate' },
      { time: '9 AM', occupancy: 30, level: 'Quiet' },
      { time: '12 PM', occupancy: 28, level: 'Quiet' },
      { time: '5 PM', occupancy: 62, level: 'Moderate' },
      { time: '7 PM', occupancy: 74, level: 'Moderate' },
      { time: '9 PM', occupancy: 20, level: 'Quiet' },
    ],
  },
  {
    day: 'Saturday',
    tag: 'Relaxed Weekend Mornings',
    bestWindow: '6:30 AM – 10:00 AM',
    summary:
      'Saturday mornings strike a focused rhythm with comfortable floor space for Zumba warm-ups, full-body circuits, and mobility work.',
    slots: [
      { time: '6 AM', occupancy: 28, level: 'Quiet' },
      { time: '9 AM', occupancy: 45, level: 'Moderate' },
      { time: '12 PM', occupancy: 34, level: 'Quiet' },
      { time: '5 PM', occupancy: 58, level: 'Moderate' },
      { time: '7 PM', occupancy: 68, level: 'Moderate' },
      { time: '9 PM', occupancy: 26, level: 'Quiet' },
    ],
  },
  {
    day: 'Mon / Tue / Thu',
    tag: 'Standard Weekday Flow',
    bestWindow: '10:00 AM – 4:00 PM',
    summary:
      'Early week evenings (6:30 PM – 8:30 PM) carry the strongest energy; train mid-morning or after 8:45 PM if you prefer open racks.',
    slots: [
      { time: '6 AM', occupancy: 64, level: 'Moderate' },
      { time: '9 AM', occupancy: 38, level: 'Quiet' },
      { time: '12 PM', occupancy: 24, level: 'Quiet' },
      { time: '5 PM', occupancy: 72, level: 'Moderate' },
      { time: '7 PM', occupancy: 94, level: 'Peak' },
      { time: '9 PM', occupancy: 40, level: 'Quiet' },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  focus: string;
  outcome: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Siddharth Verma',
    role: 'Product Manager · P5 Fitness Member',
    focus: 'Strength & Hypertrophy',
    outcome: 'Added 35 kg to squat & dropped 6.5 kg in 14 weeks',
    quote:
      'The power racks, pin-loaded chest presses, and low cable rows at P5 Fitness are always maintained to precision. Even during busy evenings, the floor stays spotless and trainers proactively check your barbell form.',
  },
  {
    id: 't2',
    name: 'Neha Kapoor',
    role: 'Architect · P5 Fitness Member',
    focus: 'Zumba, Yoga & Conditioning',
    outcome: 'Completed 90 consecutive days of morning group classes',
    quote:
      'Cleanliness in the locker rooms and studio floor is what made me switch to P5 Fitness. The morning Zumba and Yoga sessions have incredible energy without feeling cramped, and the staff makes beginners feel genuinely welcome.',
  },
  {
    id: 't3',
    name: 'Raghavendra Joshi',
    role: 'Software Consultant · P5 Fitness Member',
    focus: '1-on-1 Personal Training',
    outcome: 'Rebuilt lower-back strength & lost 8 kg body fat in 4 months',
    quote:
      'Joining P5 Fitness removed every excuse in my routine. My coach structured progressive overload around my 9-to-7 work hours and taught me sustainable nutrition without crash dieting.',
  },
];

export interface TrainerProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  certifications: string[];
  specialties: string[];
  bio: string;
  image?: string;
  trialGoal: 'Strength' | 'Cardio' | 'Zumba & Yoga';
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'vikram',
    name: 'Vikram Singh Chauhan',
    initials: 'VS',
    role: 'Head Strength Coach',
    experience: '9 Years Coaching Experience',
    certifications: ['ACE Certified Personal Trainer', 'CSCS Strength & Conditioning'],
    specialties: ['Powerlifting Technique', 'Hypertrophy Splits', 'Injury-Safe Barbell Mechanics'],
    bio: 'Leads programming standards at P5 Fitness, focusing on progressive barbell strength, joint longevity, and measurable body recomposition.',
    image: IMAGES.coachVikram,
    trialGoal: 'Strength',
  },
  {
    id: 'ananya',
    name: 'Ananya Deshmukh',
    initials: 'AD',
    role: 'Zumba & Yoga Instructor',
    experience: '7 Years Studio Experience',
    certifications: ['Licensed ZIN Zumba Instructor', 'RYT-500 Ashtanga & Hatha Yoga'],
    specialties: ['High-Tempo Zumba', 'Spine & Hip Mobility', 'Core Breathwork'],
    bio: 'Brings high-energy rhythmic choreography to morning and evening Zumba batches alongside structured, restorative Yoga flows.',
    image: IMAGES.coachAnanya,
    trialGoal: 'Zumba & Yoga',
  },
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    initials: 'RK',
    role: 'Certified Personal Trainer',
    experience: '6 Years Coaching Experience',
    certifications: ['K11 Diploma in Personal Training', 'Precision Nutrition Level 1'],
    specialties: ['1-on-1 Fat Loss', 'Pin-Loaded & Cable Hypertrophy', 'Busy-Professional Plans'],
    bio: 'Designs time-efficient 50-minute training splits and realistic home-cooked Indian macro plans for busy working professionals at P5 Fitness.',
    image: IMAGES.coachRohan,
    trialGoal: 'Strength',
  },
  {
    id: 'meera',
    name: 'Meera Nair',
    initials: 'MN',
    role: 'Yoga & Mobility Specialist',
    experience: '8 Years Studio Experience',
    certifications: ['Yoga Alliance E-RYT 200', 'FRC Functional Range Conditioning'],
    specialties: ['Desk-Posture Correction', 'Deep Fascial Mobility', 'Active Recovery'],
    bio: 'Works closely with desk-bound professionals and heavy lifters alike to restore shoulder, thoracic, and hip range of motion.',
    trialGoal: 'Zumba & Yoga',
  },
  {
    id: 'arjun',
    name: 'Arjun Malhotra',
    initials: 'AM',
    role: 'HIIT & Endurance Coach',
    experience: '5 Years Conditioning Experience',
    certifications: ['ISSA Strength & Conditioning', 'Cross-Training Kettlebell Level 2'],
    specialties: ['Metabolic Conditioning', 'Treadmill Pace Intervals', 'Athletic Stamina'],
    bio: 'Leads structured cardio deck blocks, metabolic finishers, and heart-rate conditioning for members targeting stamina and lean conditioning.',
    trialGoal: 'Cardio',
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'square' | 'tall';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p1',
    title: 'Main Strength Floor & Power Racks',
    category: 'Strength Floor',
    caption: 'Calibrated Olympic racks, deadlifting platforms, and anti-shock rubber flooring.',
    image: IMAGES.heroGymFloor,
    aspect: 'wide',
  },
  {
    id: 'p2',
    title: 'Biomechanics & Free Weight Zone',
    category: 'Equipment',
    caption: 'Pin-loaded chest presses, low cable rows, and commercial dumbbells up to 50 kg.',
    image: IMAGES.strengthZone,
    aspect: 'square',
  },
  {
    id: 'p3',
    title: 'Cardio Deck & Group Studio',
    category: 'Cardio & Studio',
    caption: 'Commercial treadmills alongside our sprung-wood Zumba and Yoga studio floor.',
    image: IMAGES.cardioStudio,
    aspect: 'square',
  },
  {
    id: 'p4',
    title: 'Head Coach Barbell Clinic',
    category: 'Coaching',
    caption: '1-on-1 squat and deadlift cueing inside the P5 Fitness rack bay.',
    image: IMAGES.coachVikram,
    aspect: 'tall',
  },
  {
    id: 'p5',
    title: 'Morning Yoga & Mobility Session',
    category: 'Group Studio',
    caption: 'Guided posture alignment and restorative recovery classes at P5 Fitness.',
    image: IMAGES.coachAnanya,
    aspect: 'tall',
  },
  {
    id: 'p6',
    title: 'Cable Stack & Personal Training',
    category: 'Personal Training',
    caption: 'Controlled tempo hypertrophy work guided by certified trainers.',
    image: IMAGES.coachRohan,
    aspect: 'tall',
  },
];

export interface GalleryVideo {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  poster: string;
  highlights: string[];
  instagramUrl: string;
}

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'v1',
    title: 'P5 Fitness Full Floor Walkthrough & Zone Tour',
    duration: '01:18',
    category: 'Facility Tour',
    description:
      'Take a step-by-step tour inside P5 Fitness covering the power rack bay, cable machines, cardio deck, and sanitized locker rooms.',
    poster: IMAGES.heroGymFloor,
    highlights: ['Calibrated Free-Weight Floor', 'Commercial Racks & Pin-Loaded Stations', 'Sanitized Locker & Shower Bays'],
    instagramUrl: BUSINESS_INFO.instagramUrl,
  },
  {
    id: 'v2',
    title: 'Upper Body Hypertrophy: Chest Press & Low Cable Row Form Guide',
    duration: '00:54',
    category: 'Strength Reel',
    description:
      'Coach Vikram breaks down scapular retraction and controlled eccentric tempo on our commercial chest press and low cable row setup.',
    poster: IMAGES.strengthZone,
    highlights: ['Controlled 3-second eccentric', 'Zero shoulder impingement setup', 'Ideal for beginners & intermediate lifters'],
    instagramUrl: BUSINESS_INFO.instagramUrl,
  },
  {
    id: 'v3',
    title: 'Evening Zumba Energy & Morning Yoga Flow Highlights',
    duration: '01:05',
    category: 'Group Classes',
    description:
      'See how the P5 Fitness community turns up the energy during evening Zumba blocks and resets each morning with guided Yoga.',
    poster: IMAGES.cardioStudio,
    highlights: ['Sprung studio floor', 'High-output acoustics & mirror wall', 'All fitness levels welcome'],
    instagramUrl: BUSINESS_INFO.instagramUrl,
  },
  {
    id: 'v4',
    title: '60-Minute Personal Training Check-In & Progression Protocol',
    duration: '00:48',
    category: '1-on-1 Coaching',
    description:
      'Inside a real personal training session at P5 Fitness—warm-up activation, primary compound lifts, and metabolic conditioning finishers.',
    poster: IMAGES.coachRohan,
    highlights: ['Customized progression log', 'Rest-timer discipline', 'Immediate posture feedback'],
    instagramUrl: BUSINESS_INFO.instagramUrl,
  },
];
