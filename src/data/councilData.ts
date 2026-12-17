export type Language = 'en' | 'bn';

export type ProgramCategory = 'all' | 'education' | 'health' | 'environment' | 'civic';

export interface Initiative {
  id: string;
  number: string;
  category: Exclude<ProgramCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  schedule: Record<Language, string>;
  location: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  details: Record<Language, string>;
  impactStat: Record<Language, string>;
  coordinator: Record<Language, string>;
  image?: string;
  imageAlt?: Record<Language, string>;
  featured?: boolean;
}

export interface CouncilEvent {
  id: string;
  dateLabel: Record<Language, string>;
  timeLabel: Record<Language, string>;
  category: Record<Language, string>;
  title: Record<Language, string>;
  venue: Record<Language, string>;
  description: Record<Language, string>;
  initialRsvps: number;
  capacity: number;
}

export interface CommitteeMember {
  id: string;
  initials: string;
  name: Record<Language, string>;
  role: Record<Language, string>;
  ward: Record<Language, string>;
  focus: Record<Language, string>;
  term: string;
}

export interface ImpactMetric {
  value: string;
  label: Record<Language, string>;
  context: Record<Language, string>;
}

export const HERO_IMAGE = '/src/assets/images/hero_kulgaon_youth_unity_1797510003942.jpg';

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '420+',
    label: { en: 'Registered Youth Members', bn: 'নিবন্ধিত তরুণ সদস্য' },
    context: { en: 'Across Kulgaon Wards 01–06', bn: 'কুলগাঁওয়ের ১–৬ নং ওয়ার্ড জুড়ে' },
  },
  {
    value: '1,280+',
    label: { en: 'Emergency Blood Units', bn: 'জরুরি রক্ত সহায়তা' },
    context: { en: 'Coordinated since 2021', bn: '২০২১ সাল থেকে সমন্বিত' },
  },
  {
    value: '38',
    label: { en: 'Neighborhood Civic Drives', bn: 'সামাজিক ও পরিচ্ছন্নতা অভিযান' },
    context: { en: 'Education, greening & relief', bn: 'শিক্ষা, বৃক্ষরোপণ ও ত্রাণ কার্যক্রম' },
  },
  {
    value: '24/7',
    label: { en: 'Community Blood Helpline', bn: 'জরুরি রক্তদাতা হেল্পলাইন' },
    context: { en: 'Direct ward volunteer dispatch', bn: 'ওয়ার্ডভিত্তিক স্বেচ্ছাসেবক সমন্বয়' },
  },
];

export const INITIATIVES: Initiative[] = [
  {
    id: 'alok-study-circle',
    number: '01.',
    category: 'education',
    categoryLabel: { en: 'Education & Mentorship', bn: 'শিক্ষা ও মেন্টরশিপ' },
    schedule: { en: 'Every Tue & Fri', bn: 'প্রতি মঙ্গল ও শুক্র' },
    location: { en: 'Kulgaon Community Library', bn: 'কুলগাঁও কমিউনিটি পাঠাগার' },
    title: {
      en: 'Kulgaon Evening Study Circle & Book Bank',
      bn: 'কুলগাঁও সান্ধ্যকালীন পাঠচক্র ও বই ব্যাংক',
    },
    summary: {
      en: 'Free SSC and HSC academic mentorship, textbook lending, and exam preparation led by university volunteers from the neighborhood.',
      bn: 'এলাকার বিশ্ববিদ্যালয় শিক্ষার্থীদের তত্ত্বাবধানে এসএসসি ও এইচএসসি পরীক্ষার্থীদের জন্য বিনামূল্যে পাঠদান, গাইড ও পাঠ্যবই সহায়তা।',
    },
    details: {
      en: 'Every Tuesday and Friday afternoon, 28 university mentors host structured math, science, and English coaching sessions for local students from low-income families. The Council Book Bank currently maintains 1,100+ curriculum textbooks and reference guides borrowed free of charge each academic term.',
      bn: 'প্রতি মঙ্গল ও শুক্রবার বিকেলে ২৮ জন বিশ্ববিদ্যালয় পড়ুয়া স্বেচ্ছাসেবক স্থানীয় সুবিধাবঞ্চিত শিক্ষার্থীদের গণিত, বিজ্ঞান ও ইংরেজি বিষয়ে পাঠদান করেন। পরিষদের বই ব্যাংকে বর্তমানে ১,১০০-এর বেশি পাঠ্যবই ও সহায়ক বই রয়েছে যা শিক্ষার্থীরা বিনামূল্যে ব্যবহার করতে পারে।',
    },
    impactStat: {
      en: '185 students mentored in 2026',
      bn: '২০২৬ সালে ১৮৫ জন শিক্ষার্থী উপকৃত',
    },
    coordinator: {
      en: 'Tanvir Ahmed · Education Secretary',
      bn: 'তানভীর আহমেদ · শিক্ষা সম্পাদক',
    },
    image: '/src/assets/images/program_education_library_1797510002329.jpg',
    imageAlt: {
      en: 'Youth mentors guiding school students with textbooks at Kulgaon study center',
      bn: 'কুলগাঁও পাঠচক্রে শিক্ষার্থীদের পাঠ্যবইয়ে সহায়তা করছেন তরুণ স্বেচ্ছাসেবকরা',
    },
    featured: true,
  },
  {
    id: 'blood-bank-desk',
    number: '02.',
    category: 'health',
    categoryLabel: { en: 'Health & Blood Bank', bn: 'স্বাস্থ্য ও রক্তদান' },
    schedule: { en: 'Year-Round Dispatch', bn: 'সারা বছর জরুরি সেবা' },
    location: { en: 'Kulgaon & Chattogram Hospitals', bn: 'কুলগাঁও ও চট্টগ্রাম হাসপাতালসমূহ' },
    title: {
      en: 'Voluntary Blood Network & Health Camps',
      bn: 'স্বেচ্ছায় রক্তদান নেটওয়ার্ক ও স্বাস্থ্য ক্যাম্প',
    },
    summary: {
      en: 'Verified ward-level blood donor directory responding to hospital emergencies within 45 minutes, paired with quarterly free health screenings.',
      bn: 'জরুরি মুহূর্তে ৪৫ মিনিটের মধ্যে রক্তদাতা নিশ্চিত করার ওয়ার্ডভিত্তিক ডিরেক্টরি এবং ত্রৈমাসিক বিনামূল্যে স্বাস্থ্য পরীক্ষা ক্যাম্প।',
    },
    details: {
      en: 'Our Blood Response Desk maintains 310 verified active donors categorized by blood group across Kulgaon. In partnership with local physicians, we also organize quarterly blood grouping, diabetes screening, and maternal health awareness camps at the central community ground.',
      bn: 'আমাদের রক্তদান ডেস্কে কুলগাঁওয়ের ৩১০ জন যাচাইকৃত নিয়মিত রক্তদাতার তথ্য সংরক্ষিত আছে। স্থানীয় চিকিৎসকদের সহযোগিতায় প্রতি তিন মাস পরপর বিনামূল্যে রক্তের গ্রুপ নির্ণয়, ডায়াবেটিস পরীক্ষা ও স্বাস্থ্য সচেতনতা ক্যাম্প আয়োজন করা হয়।',
    },
    impactStat: {
      en: '310 active verified donors',
      bn: '৩১০ জন যাচাইকৃত নিয়মিত রক্তদাতা',
    },
    coordinator: {
      en: 'Nusrat Jahan · Health & Welfare Lead',
      bn: 'নুসরাত জাহান · স্বাস্থ্য ও কল্যাণ সম্পাদক',
    },
    image: '/src/assets/images/program_blood_health_camp_1797510002645.jpg',
    imageAlt: {
      en: 'Volunteers registering neighbors at the Kulgaon voluntary blood donation camp',
      bn: 'কুলগাঁও স্বেচ্ছায় রক্তদান ক্যাম্পে নিবন্ধন ও স্বাস্থ্যসেবা কার্যক্রম',
    },
  },
  {
    id: 'green-kulgaon-drive',
    number: '03.',
    category: 'environment',
    categoryLabel: { en: 'Environment & Civic Care', bn: 'পরিবেশ ও পরিচ্ছন্নতা' },
    schedule: { en: 'Monthly First Saturday', bn: 'প্রতি মাসের প্রথম শনিবার' },
    location: { en: 'Kulgaon Main Road & Canals', bn: 'কুলগাঁও প্রধান সড়ক ও খালপাড়' },
    title: {
      en: 'Green Kulgaon Tree Plantation & Canal Care',
      bn: 'সবুজ কুলগাঁও বৃক্ষরোপণ ও খাল পরিচ্ছন্নতা',
    },
    summary: {
      en: 'Neighborhood sapling adoption, monsoon drainage clearing, and plastic-free market awareness drives led by ward youth teams.',
      bn: 'ওয়ার্ডভিত্তিক বৃক্ষরোপণ ও পরিচর্যা, বর্ষার আগে নালা-খাল পরিষ্কার এবং বাজার এলাকায় প্লাস্টিক বর্জন সচেতনতা অভিযান।',
    },
    details: {
      en: 'Over the past three monsoon cycles, Council volunteers have planted and nurtured 940 native shade and fruit trees along school lanes and embankments. Monthly canal-clearing mornings help reduce waterlogging around Kulgaon residential blocks.',
      bn: 'গত তিন বছরে পরিষদের স্বেচ্ছাসেবকরা স্কুলের রাস্তা ও পাড়ার রাস্তার পাশে ৯৪০টি দেশীয় ফলদ ও ছায়াদানকারী গাছ রোপণ ও পরিচর্যা করেছে। প্রতি মাসে খাল ও ড্রেন পরিষ্কারের মাধ্যমে জলাবদ্ধতা কমাতে কাজ করা হয়।',
    },
    impactStat: {
      en: '940 saplings planted & tracked',
      bn: '৯৪০টি চারা রোপণ ও পরিচর্যা',
    },
    coordinator: {
      en: 'Sajidul Islam · Environment Coordinator',
      bn: 'সাজিদুল ইসলাম · পরিবেশ সমন্বয়ক',
    },
    image: '/src/assets/images/program_tree_plantation_1797510004135.jpg',
    imageAlt: {
      en: 'Youth council volunteers planting saplings along a sunlit Kulgaon neighborhood road',
      bn: 'কুলগাঁও সড়কের পাশে বৃক্ষরোপণ করছেন ইয়ুথ কাউন্সিলের স্বেচ্ছাসেবকরা',
    },
  },
  {
    id: 'winter-relief-fund',
    number: '04.',
    category: 'civic',
    categoryLabel: { en: 'Social Welfare & Relief', bn: 'সামাজিক কল্যাণ ও ত্রাণ' },
    schedule: { en: 'Seasonal & Emergency', bn: 'মৌসুমি ও জরুরি সহায়তা' },
    location: { en: 'All Kulgaon Wards', bn: 'কুলগাঁওয়ের সকল ওয়ার্ড' },
    title: {
      en: 'Winter Warmth & Family Solidarity Fund',
      bn: 'শীতবস্ত্র বিতরণ ও পারিবারিক সহায়তা তহবিল',
    },
    summary: {
      en: 'Transparent neighborhood micro-fund delivering winter blankets, Eid essentials, and urgent medical aid to elderly and vulnerable households.',
      bn: 'এলাকার স্বচ্ছ অনুদান তহবিলের মাধ্যমে অসহায় ও প্রবীণ পরিবারগুলোতে শীতবস্ত্র, ঈদ সামগ্রী এবং জরুরি চিকিৎসা সহায়তা পৌঁছে দেওয়া।',
    },
    details: {
      en: 'Every distribution is audited by a three-member youth transparency committee with public ledger summaries shared at monthly council assemblies. Last winter, 360 families received warm blankets and dry rations directly at their doorsteps.',
      bn: 'প্রতিটি ত্রাণ ও সহায়তা কার্যক্রমের হিসাব তিন সদস্যের স্বচ্ছতা কমিটির মাধ্যমে মাসিক সভায় প্রকাশ করা হয়। গত শীতে ৩৬০টি পরিবারের হাতে সরাসরি শীতবস্ত্র ও খাদ্য সামগ্রী পৌঁছে দেওয়া হয়েছে।',
    },
    impactStat: {
      en: '360 households supported last winter',
      bn: 'গত শীতে ৩৬০টি পরিবারে সহায়তা',
    },
    coordinator: {
      en: 'Mahmudul Hasan · Treasurer',
      bn: 'মাহমুদুল হাসান · কোষাধ্যক্ষ',
    },
  },
  {
    id: 'youth-sports-leadership',
    number: '05.',
    category: 'civic',
    categoryLabel: { en: 'Sports & Civic Leadership', bn: 'ক্রীড়া ও নেতৃত্ব বিকাশ' },
    schedule: { en: 'Quarterly Tournaments', bn: 'ত্রৈমাসিক ক্রীড়া আয়োজন' },
    location: { en: 'Kulgaon High School Field', bn: 'কুলগাঁও উচ্চ বিদ্যালয় মাঠ' },
    title: {
      en: 'Neighborhood Unity Cup & Career Workshops',
      bn: 'ইউনিটি কাপ ক্রীড়া ও ক্যারিয়ার কর্মশালা',
    },
    summary: {
      en: 'Inter-ward football and cricket tournaments paired with digital skills, CV writing, and youth entrepreneurship seminars.',
      bn: 'মাদকমুক্ত তারুণ্য গড়তে ওয়ার্ডভিত্তিক ফুটবল-ক্রিকেট টুর্নামেন্ট এবং দক্ষতা উন্নয়ন ও ক্যারিয়ার নির্দেশনা কর্মশালা।',
    },
    details: {
      en: 'Keeping neighborhood youth engaged in healthy athletics and practical career readiness is central to our charter. Twice a year, senior professionals from Kulgaon return to mentor students on university admissions, freelancing, and vocational trades.',
      bn: 'সুস্থ ক্রীড়া সংস্কৃতি ও কর্মমুখী দক্ষতা অর্জনে তরুণদের যুক্ত রাখাই আমাদের মূল লক্ষ্য। বছরে দুবার এলাকার অভিজ্ঞ পেশাজীবীরা শিক্ষার্থীদের উচ্চশিক্ষা ও দক্ষতা উন্নয়নে দিকনির্দেশনা দেন।',
    },
    impactStat: {
      en: '16 ward teams in annual cup',
      bn: 'বার্ষিক টুর্নামেন্টে ১৬টি ওয়ার্ড দল',
    },
    coordinator: {
      en: 'Rafiqul Karim · Sports & Youth Lead',
      bn: 'রফিকুল করিম · ক্রীড়া ও যুব সম্পাদক',
    },
  },
];

export const UPCOMING_EVENTS: CouncilEvent[] = [
  {
    id: 'winter-blanket-drive-2026',
    dateLabel: { en: '26 Dec 2026', bn: '২৬ ডিসেম্বর ২০২৬' },
    timeLabel: { en: '9:00 AM – 1:00 PM', bn: 'সকাল ৯:০০ – দুপুর ১:০০' },
    category: { en: 'Winter Relief', bn: 'শীতবস্ত্র বিতরণ' },
    title: {
      en: 'Annual Winter Blanket & Warmth Distribution',
      bn: 'বার্ষিক শীতবস্ত্র ও কম্বল বিতরণ কর্মসূচি',
    },
    venue: {
      en: 'Kulgaon Central Mosque Courtyard',
      bn: 'কুলগাঁও কেন্দ্রীয় জামে মসজিদ প্রাঙ্গণ',
    },
    description: {
      en: 'Door-to-door and central distribution of 400 heavy blankets for elderly residents and day-laborer families across Wards 01–06.',
      bn: '১ থেকে ৬ নং ওয়ার্ডের প্রবীণ ও শ্রমজীবী ৪০০ পরিবারের মাঝে কম্বল ও শীতবস্ত্র বিতরণ কার্যক্রম।',
    },
    initialRsvps: 46,
    capacity: 60,
  },
  {
    id: 'blood-screening-jan-2027',
    dateLabel: { en: '08 Jan 2027', bn: '০৮ জানুয়ারি ২০২৭' },
    timeLabel: { en: '10:00 AM – 3:00 PM', bn: 'সকাল ১০:০০ – দুপুর ৩:০০' },
    category: { en: 'Health Camp', bn: 'স্বাস্থ্য ও রক্তদান' },
    title: {
      en: 'Voluntary Blood Donation & Free Blood Grouping Camp',
      bn: 'স্বেচ্ছায় রক্তদান ও বিনামূল্যে রক্তের গ্রুপ নির্ণয়',
    },
    venue: {
      en: 'Kulgaon Community Hall, Ground Floor',
      bn: 'কুলগাঁও কমিউনিটি হল, নিচতলা',
    },
    description: {
      en: 'Register new youth donors for the 2027 Kulgaon Blood Directory and offer free blood group & hemoglobin tests for residents.',
      bn: '২০২৭ সালের কুলগাঁও রক্তদাতা ডিরেক্টরিতে নতুন তরুণ দাতা নিবন্ধন এবং সবার জন্য বিনামূল্যে রক্তের গ্রুপ পরীক্ষা।',
    },
    initialRsvps: 38,
    capacity: 80,
  },
  {
    id: 'science-debate-olympiad',
    dateLabel: { en: '22 Jan 2027', bn: '২২ জানুয়ারি ২০২৭' },
    timeLabel: { en: '2:30 PM – 6:00 PM', bn: 'দুপুর ২:৩০ – সন্ধ্যা ৬:০০' },
    category: { en: 'Education', bn: 'শিক্ষা ও বিতর্ক' },
    title: {
      en: 'Kulgaon Inter-School Debate & Quiz Assembly',
      bn: 'কুলগাঁও আন্তঃস্কুল বিতর্ক ও কুইজ প্রতিযোগিতা',
    },
    venue: {
      en: 'Kulgaon High School Auditorium',
      bn: 'কুলগাঁও উচ্চ বিদ্যালয় মিলনায়তন',
    },
    description: {
      en: 'Students from six local schools compete in civic debate, general science quiz, and essay writing with scholarship book awards.',
      bn: 'এলাকার ছয়টি বিদ্যালয়ের শিক্ষার্থীদের অংশগ্রহণে বিতর্ক, বিজ্ঞান কুইজ ও রচনা প্রতিযোগিতা এবং শিক্ষা বৃত্তি প্রদান।',
    },
    initialRsvps: 29,
    capacity: 50,
  },
  {
    id: 'clean-canal-morning',
    dateLabel: { en: '06 Feb 2027', bn: '০৬ ফেব্রুয়ারি ২০২৭' },
    timeLabel: { en: '7:30 AM – 11:00 AM', bn: 'সকাল ৭:৩০ – বেলা ১১:০০' },
    category: { en: 'Environment', bn: 'পরিবেশ অভিযান' },
    title: {
      en: 'Clean Kulgaon Road & Sapling Care Morning',
      bn: 'পরিচ্ছন্ন কুলগাঁও সড়ক ও চারা পরিচর্যা সকাল',
    },
    venue: {
      en: 'Kulgaon Bazar Gate to North Canal',
      bn: 'কুলগাঁও বাজার গেট থেকে উত্তর খালপাড়',
    },
    description: {
      en: 'Community cleanup, bamboo tree-guard installation, and neighborhood waste-bin placement with local shopkeepers.',
      bn: 'স্থানীয় ব্যবসায়ী ও তরুণদের সাথে নিয়ে রাস্তা পরিষ্কার, গাছের বেড়া স্থাপন এবং ময়লার ঝুড়ি বসানোর কর্মসূচি।',
    },
    initialRsvps: 52,
    capacity: 75,
  },
];

export const EXECUTIVE_COMMITTEE: CommitteeMember[] = [
  {
    id: 'president',
    initials: 'AR',
    name: { en: 'Ariful Islam Chowdhury', bn: 'আরিফুল ইসলাম চৌধুরী' },
    role: { en: 'President', bn: 'সভাপতি' },
    ward: { en: 'Ward 02 · Central Kulgaon', bn: 'ওয়ার্ড ০২ · মধ্য কুলগাঁও' },
    focus: {
      en: 'Leads council governance, inter-ward unity assemblies, and local institutional partnerships.',
      bn: 'পরিষদের নীতিনির্ধারণ, ওয়ার্ড সমন্বয় এবং স্থানীয় প্রতিষ্ঠানগুলোর সাথে যৌথ উদ্যোগ পরিচালনা করেন।',
    },
    term: '2025–2027',
  },
  {
    id: 'general-secretary',
    initials: 'TH',
    name: { en: 'Tanvir Hossain', bn: 'তানভীর হোসেন' },
    role: { en: 'General Secretary', bn: 'সাধারণ সম্পাদক' },
    ward: { en: 'Ward 01 · North Kulgaon', bn: 'ওয়ার্ড ০১ · উত্তর কুলগাঁও' },
    focus: {
      en: 'Coordinates executive operations, volunteer onboarding, and monthly community action schedules.',
      bn: 'সাংগঠনিক কার্যক্রম, নতুন স্বেচ্ছাসেবক যুক্ত করা এবং মাসিক কর্মপরিকল্পনা সমন্বয় করেন।',
    },
    term: '2025–2027',
  },
  {
    id: 'organizing-secretary',
    initials: 'NJ',
    name: { en: 'Nusrat Jahan Mim', bn: 'নুসরাত জাহান মিম' },
    role: { en: 'Organizing & Health Secretary', bn: 'সাংগঠনিক ও স্বাস্থ্য সম্পাদক' },
    ward: { en: 'Ward 04 · School Para', bn: 'ওয়ার্ড ০৪ · স্কুল পাড়া' },
    focus: {
      en: 'Directs the 24/7 voluntary blood donor network and quarterly neighborhood medical camps.',
      bn: 'সার্বক্ষণিক স্বেচ্ছায় রক্তদান নেটওয়ার্ক এবং ত্রৈমাসিক ফ্রি মেডিকেল ক্যাম্প পরিচালনা করেন।',
    },
    term: '2025–2027',
  },
  {
    id: 'treasurer',
    initials: 'MH',
    name: { en: 'Mahmudul Hasan', bn: 'মাহমুদুল হাসান' },
    role: { en: 'Finance & Transparency Secretary', bn: 'অর্থ ও স্বচ্ছতা সম্পাদক' },
    ward: { en: 'Ward 03 · Bazar Road', bn: 'ওয়ার্ড ০৩ · বাজার রোড' },
    focus: {
      en: 'Maintains open community relief ledgers and quarterly audit reports for every member.',
      bn: 'ত্রাণ ও সামাজিক তহবিলের স্বচ্ছ হিসাব এবং ত্রৈমাসিক অডিট প্রতিবেদন সংরক্ষণ করেন।',
    },
    term: '2025–2027',
  },
  {
    id: 'education-secretary',
    initials: 'FA',
    name: { en: 'Farhana Akter', bn: 'ফারহানা আক্তার' },
    role: { en: 'Education & Library Lead', bn: 'শিক্ষা ও পাঠাগার সম্পাদক' },
    ward: { en: 'Ward 05 · East Kulgaon', bn: 'ওয়ার্ড ০৫ · পূর্ব কুলগাঁও' },
    focus: {
      en: 'Oversees the Evening Study Circle, textbook lending library, and school quiz competitions.',
      bn: 'সান্ধ্যকালীন পাঠচক্র, বই ব্যাংক এবং আন্তঃস্কুল মেধা প্রতিযোগিতা পরিচালনা করেন।',
    },
    term: '2025–2027',
  },
  {
    id: 'environment-lead',
    initials: 'SI',
    name: { en: 'Sajidul Islam', bn: 'সাজিদুল ইসলাম' },
    role: { en: 'Environment & Sports Lead', bn: 'পরিবেশ ও ক্রীড়া সম্পাদক' },
    ward: { en: 'Ward 06 · South Canal', bn: 'ওয়ার্ড ০৬ · দক্ষিণ খালপাড়' },
    focus: {
      en: 'Organizes tree plantation drives, canal cleanup mornings, and the annual Unity Cup.',
      bn: 'বৃক্ষরোপণ, খাল পরিচ্ছন্নতা অভিযান এবং বার্ষিক ইউনিটি কাপ ক্রীড়া প্রতিযোগিতা আয়োজন করেন।',
    },
    term: '2025–2027',
  },
];

export const TESTIMONIALS = [
  {
    quote: {
      en: 'Before the Evening Study Circle started, many SSC students in Ward 04 struggled to afford extra science coaching. Over the past two years, more than forty students from our neighborhood passed with GPA-5 through the Council mentors.',
      bn: 'সান্ধ্যকালীন পাঠচক্র শুরু হওয়ার আগে ৪ নং ওয়ার্ডের অনেক এসএসসি শিক্ষার্থীর জন্য আলাদা বিজ্ঞান কোচিং করা কঠিন ছিল। গত দুই বছরে কাউন্সিলের তরুণ মেন্টরদের সহায়তায় আমাদের এলাকার চল্লিশের বেশি শিক্ষার্থী জিপিএ-৫ পেয়েছে।',
    },
    author: { en: 'Abul Kalam Azad', bn: 'আবুল কালাম আজাদ' },
    role: {
      en: 'Senior Assistant Teacher, Kulgaon High School',
      bn: 'সিনিয়র সহকারী শিক্ষক, কুলগাঁও উচ্চ বিদ্যালয়',
    },
  },
  {
    quote: {
      en: 'When my father needed two bags of O-negative blood at midnight in Chattogram Medical, one call to the Kulgaon Youth Unity Council helpline arranged two verified donors within thirty-five minutes.',
      bn: 'মধ্যরাতে চট্টগ্রাম মেডিকেলে আমার বাবার জন্য দুই ব্যাগ ও-নেগেটিভ রক্তের প্রয়োজন হলে কুলগাঁও ইয়ুথ ইউনিটি কাউন্সিলের হেল্পলাইনে ফোন করার ৩৫ মিনিটের মধ্যেই দুজন রক্তদাতা পৌঁছে যান।',
    },
    author: { en: 'Kamrul Hasan', bn: 'কামরুল হাসান' },
    role: {
      en: 'Resident, Ward 03, Kulgaon',
      bn: 'বাসিন্দা, ৩ নং ওয়ার্ড, কুলগাঁও',
    },
  },
];
