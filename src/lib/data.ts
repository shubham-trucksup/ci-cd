export const unsplash = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const site = {
  name: "IronPeak Fitness",
  tagline: "Train smarter. Grow stronger.",
  phone: "+91 98765 43210",
  email: "hello@ironpeak.fit",
  address: "21 MG Road, Indiranagar, Bengaluru 560038",
  hours: [
    { days: "Mon – Fri", time: "5:00 AM – 11:00 PM" },
    { days: "Saturday", time: "6:00 AM – 10:00 PM" },
    { days: "Sunday", time: "7:00 AM – 8:00 PM" },
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/schedule", label: "Schedule" },
  { href: "/trainers", label: "Trainers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const heroImage = unsplash("1534438327276-14e5300c3a48", 1800);
export const aboutImage = unsplash("1540497077202-7c8a3999166f", 1200);
export const ctaImage = unsplash("1571019613454-1cb2f99b2d8b", 1800);

export const stats = [
  { value: "12K+", label: "Active members" },
  { value: "45+", label: "Weekly classes" },
  { value: "28", label: "Certified coaches" },
  { value: "4.9", label: "Average rating" },
];

export const features = [
  {
    title: "Personalized Programs",
    description:
      "Every member gets a coach-designed plan built around goals, schedule and experience level.",
    icon: "target",
  },
  {
    title: "Modern Equipment",
    description:
      "15,000 sq ft of premium strength, cardio and functional training zones, refreshed every year.",
    icon: "dumbbell",
  },
  {
    title: "Progress Tracking",
    description:
      "Monthly body-composition scans and performance check-ins so you always know you're improving.",
    icon: "chart",
  },
  {
    title: "Recovery Zone",
    description:
      "Sauna, cold plunge, mobility area and massage guns to help you bounce back faster.",
    icon: "heart",
  },
];

export type ClassCategory = "Strength" | "Cardio" | "Mind & Body" | "Combat";

export type GymClass = {
  slug: string;
  name: string;
  category: ClassCategory;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  duration: number;
  calories: string;
  coach: string;
  description: string;
  image: string;
};

export const classes: GymClass[] = [
  {
    slug: "power-lifting",
    name: "Power Lifting",
    category: "Strength",
    level: "Intermediate",
    duration: 60,
    calories: "400–550",
    coach: "Arjun Mehta",
    description:
      "Master the squat, bench and deadlift with technique-first coaching and progressive overload.",
    image: unsplash("1517836357463-d25dfeac3438", 900),
  },
  {
    slug: "hiit-burn",
    name: "HIIT Burn",
    category: "Cardio",
    level: "All levels",
    duration: 45,
    calories: "500–700",
    coach: "Priya Nair",
    description:
      "Short, intense intervals that spike your heart rate and keep the burn going long after class.",
    image: unsplash("1599058917212-d750089bc07e", 900),
  },
  {
    slug: "vinyasa-yoga",
    name: "Vinyasa Yoga",
    category: "Mind & Body",
    level: "Beginner",
    duration: 60,
    calories: "200–300",
    coach: "Ananya Rao",
    description:
      "Flowing sequences that build flexibility, balance and calm. Perfect for active recovery days.",
    image: unsplash("1544367567-0f2fcb009e0b", 900),
  },
  {
    slug: "boxing-fundamentals",
    name: "Boxing Fundamentals",
    category: "Combat",
    level: "Beginner",
    duration: 50,
    calories: "450–600",
    coach: "Vikram Singh",
    description:
      "Learn stance, footwork and combinations on the bag while building serious conditioning.",
    image: unsplash("1549060279-7e168fcee0c2", 900),
  },
  {
    slug: "indoor-cycling",
    name: "Indoor Cycling",
    category: "Cardio",
    level: "All levels",
    duration: 45,
    calories: "400–600",
    coach: "Priya Nair",
    description:
      "Rhythm-driven rides with climbs and sprints. Low impact on joints, high impact on endurance.",
    image: unsplash("1518611012118-696072aa579a", 900),
  },
  {
    slug: "functional-strength",
    name: "Functional Strength",
    category: "Strength",
    level: "All levels",
    duration: 50,
    calories: "350–500",
    coach: "Rohan Kapoor",
    description:
      "Kettlebells, sleds and bodyweight moves that make everyday movement easier and stronger.",
    image: unsplash("1574680096145-d05b474e2155", 900),
  },
  {
    slug: "pilates-core",
    name: "Pilates Core",
    category: "Mind & Body",
    level: "Intermediate",
    duration: 45,
    calories: "250–350",
    coach: "Ananya Rao",
    description:
      "Controlled, precise movements targeting deep core muscles, posture and stability.",
    image: unsplash("1526506118085-60ce8714f8c5", 900),
  },
  {
    slug: "kickboxing",
    name: "Kickboxing",
    category: "Combat",
    level: "Advanced",
    duration: 60,
    calories: "600–800",
    coach: "Vikram Singh",
    description:
      "High-energy striking drills, pad work and conditioning rounds for experienced athletes.",
    image: unsplash("1583454110551-21f2fa2afe61", 900),
  },
  {
    slug: "body-sculpt",
    name: "Body Sculpt",
    category: "Strength",
    level: "Beginner",
    duration: 45,
    calories: "300–450",
    coach: "Sneha Iyer",
    description:
      "Dumbbell-based full-body sessions focused on toning, muscle endurance and good form.",
    image: unsplash("1581009146145-b5ef050c2e1e", 900),
  },
];

export const classCategories: ("All" | ClassCategory)[] = [
  "All",
  "Strength",
  "Cardio",
  "Mind & Body",
  "Combat",
];

export type Trainer = {
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  bio: string;
  image: string;
};

export const trainers: Trainer[] = [
  {
    name: "Arjun Mehta",
    role: "Head Strength Coach",
    experience: "10 years",
    specialties: ["Powerlifting", "Hypertrophy", "Mobility"],
    bio: "Former national-level powerlifter who has coached 500+ members to their first bodyweight deadlift.",
    image: unsplash("1567013127542-490d757e51fc", 700),
  },
  {
    name: "Priya Nair",
    role: "Cardio & HIIT Lead",
    experience: "7 years",
    specialties: ["HIIT", "Cycling", "Fat loss"],
    bio: "Marathon runner and ACE-certified coach known for high-energy classes that never feel the same twice.",
    image: unsplash("1594737625785-a6cbdabd333c", 700),
  },
  {
    name: "Vikram Singh",
    role: "Combat Sports Coach",
    experience: "12 years",
    specialties: ["Boxing", "Kickboxing", "Conditioning"],
    bio: "Amateur boxing champion who brings fight-camp discipline to every session, at every level.",
    image: unsplash("1571731956672-f2b94d7dd0cb", 700),
  },
  {
    name: "Ananya Rao",
    role: "Yoga & Pilates Instructor",
    experience: "8 years",
    specialties: ["Vinyasa", "Pilates", "Breathwork"],
    bio: "RYT-500 certified instructor focused on mindful movement, flexibility and injury prevention.",
    image: unsplash("1594381898411-846e7d193883", 700),
  },
  {
    name: "Rohan Kapoor",
    role: "Functional Training Coach",
    experience: "6 years",
    specialties: ["Kettlebells", "Athletic prep", "Rehab"],
    bio: "Sports-science graduate who helps members move better, lift safely and stay pain-free.",
    image: unsplash("1605296867304-46d5465a13f1", 700),
  },
  {
    name: "Sneha Iyer",
    role: "Nutrition & Wellness Coach",
    experience: "9 years",
    specialties: ["Nutrition", "Body recomposition", "Habits"],
    bio: "Certified nutritionist who builds realistic eating plans that fit Indian kitchens and busy lives.",
    image: unsplash("1599447421416-3414500d18a5", 700),
  },
];

export type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Basic",
    monthly: 1499,
    yearly: 14990,
    description: "Everything you need to start training on your own.",
    features: [
      "Full gym floor access",
      "Locker room & showers",
      "1 fitness assessment",
      "Mobile app access",
    ],
  },
  {
    name: "Pro",
    monthly: 2999,
    yearly: 29990,
    description: "Our most popular plan for consistent, guided progress.",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Monthly body-composition scan",
      "Recovery zone access",
      "2 guest passes / month",
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    monthly: 5499,
    yearly: 54990,
    description: "One-on-one coaching for maximum results.",
    features: [
      "Everything in Pro",
      "8 personal training sessions",
      "Custom nutrition plan",
      "Priority class booking",
      "Free merchandise kit",
    ],
  },
];

export const testimonials = [
  {
    name: "Karan Malhotra",
    role: "Member since 2023",
    quote:
      "I lost 14 kg in eight months and, more importantly, I actually enjoy coming to the gym now. The coaches genuinely care.",
    image: unsplash("1507003211169-0a1dd7228f2d", 200),
  },
  {
    name: "Meera Joshi",
    role: "Member since 2022",
    quote:
      "The yoga and Pilates classes fixed my back pain from years of desk work. Clean, calm and incredibly well run.",
    image: unsplash("1438761681033-6461ffad8d80", 200),
  },
  {
    name: "Aditya Verma",
    role: "Member since 2024",
    quote:
      "Hit a 200 kg deadlift under Arjun's programming. The equipment and the community here are second to none.",
    image: unsplash("1500648767791-00dcc994a43e", 200),
  },
];

export const gallery = [
  unsplash("1593079831268-3381b0db4a77", 800),
  unsplash("1576678927484-cc907957088c", 800),
  unsplash("1526506118085-60ce8714f8c5", 800),
  unsplash("1581009146145-b5ef050c2e1e", 800),
];

export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Day = (typeof days)[number];

export type Session = { time: string; className: string; coach: string; room: string };

export const schedule: Record<Day, Session[]> = {
  Mon: [
    { time: "06:00", className: "HIIT Burn", coach: "Priya Nair", room: "Studio A" },
    { time: "07:30", className: "Power Lifting", coach: "Arjun Mehta", room: "Strength Zone" },
    { time: "12:30", className: "Body Sculpt", coach: "Sneha Iyer", room: "Studio B" },
    { time: "18:00", className: "Boxing Fundamentals", coach: "Vikram Singh", room: "Fight Room" },
    { time: "19:30", className: "Vinyasa Yoga", coach: "Ananya Rao", room: "Zen Studio" },
  ],
  Tue: [
    { time: "06:30", className: "Indoor Cycling", coach: "Priya Nair", room: "Spin Studio" },
    { time: "08:00", className: "Functional Strength", coach: "Rohan Kapoor", room: "Turf" },
    { time: "17:30", className: "Pilates Core", coach: "Ananya Rao", room: "Zen Studio" },
    { time: "19:00", className: "Kickboxing", coach: "Vikram Singh", room: "Fight Room" },
  ],
  Wed: [
    { time: "06:00", className: "HIIT Burn", coach: "Priya Nair", room: "Studio A" },
    { time: "07:30", className: "Power Lifting", coach: "Arjun Mehta", room: "Strength Zone" },
    { time: "13:00", className: "Vinyasa Yoga", coach: "Ananya Rao", room: "Zen Studio" },
    { time: "18:30", className: "Functional Strength", coach: "Rohan Kapoor", room: "Turf" },
  ],
  Thu: [
    { time: "06:30", className: "Indoor Cycling", coach: "Priya Nair", room: "Spin Studio" },
    { time: "09:00", className: "Body Sculpt", coach: "Sneha Iyer", room: "Studio B" },
    { time: "18:00", className: "Boxing Fundamentals", coach: "Vikram Singh", room: "Fight Room" },
    { time: "19:30", className: "Pilates Core", coach: "Ananya Rao", room: "Zen Studio" },
  ],
  Fri: [
    { time: "06:00", className: "HIIT Burn", coach: "Priya Nair", room: "Studio A" },
    { time: "07:30", className: "Power Lifting", coach: "Arjun Mehta", room: "Strength Zone" },
    { time: "18:00", className: "Kickboxing", coach: "Vikram Singh", room: "Fight Room" },
    { time: "19:30", className: "Vinyasa Yoga", coach: "Ananya Rao", room: "Zen Studio" },
  ],
  Sat: [
    { time: "08:00", className: "Functional Strength", coach: "Rohan Kapoor", room: "Turf" },
    { time: "09:30", className: "Indoor Cycling", coach: "Priya Nair", room: "Spin Studio" },
    { time: "11:00", className: "Body Sculpt", coach: "Sneha Iyer", room: "Studio B" },
  ],
  Sun: [
    { time: "08:30", className: "Vinyasa Yoga", coach: "Ananya Rao", room: "Zen Studio" },
    { time: "10:00", className: "Pilates Core", coach: "Ananya Rao", room: "Zen Studio" },
  ],
};

export const faqs = [
  {
    q: "Can I try the gym before joining?",
    a: "Yes. Every new visitor gets a free 3-day pass, including one group class and a guided tour.",
  },
  {
    q: "Is there a joining fee?",
    a: "No joining fee on yearly plans. Monthly plans have a one-time ₹999 onboarding fee that includes your assessment.",
  },
  {
    q: "Can I freeze my membership?",
    a: "Pro and Elite members can freeze for up to 30 days per year for travel or medical reasons.",
  },
  {
    q: "Do you offer personal training separately?",
    a: "Yes. PT packs start at ₹6,000 for 5 sessions and can be added to any plan.",
  },
];

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
