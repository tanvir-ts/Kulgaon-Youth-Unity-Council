import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import {
  HERO_IMAGE,
  IMPACT_METRICS,
  INITIATIVES,
  UPCOMING_EVENTS,
  EXECUTIVE_COMMITTEE,
  TESTIMONIALS,
  type Language,
  type ProgramCategory,
  type Initiative,
  type CouncilEvent,
} from './data/councilData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ProgramModal } from './components/ProgramModal';
import { EventRsvpModal } from './components/EventRsvpModal';

interface MemberApplication {
  id: string;
  fullName: string;
  phone: string;
  ward: string;
  bloodGroup: string;
  interest: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_RSVP_KEY = 'kyuc_event_rsvps_v1';
const STORAGE_APPLICATIONS_KEY = 'kyuc_member_applications_v1';

const COPY: Record<
  Language,
  {
    kicker: string;
    heroTitle: string;
    heroBody: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroCaption: string;
    missionHeading: string;
    missionLead: string;
    missionBody: string;
    programsEyebrow: string;
    programsTitle: string;
    programsSubtitle: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsSubtitle: string;
    committeeEyebrow: string;
    committeeTitle: string;
    committeeSubtitle: string;
    voicesTitle: string;
    joinEyebrow: string;
    joinTitle: string;
    joinSubtitle: string;
    contactTitle: string;
  }
> = {
  en: {
    kicker: 'Est. 2021 · Kulgaon, Chattogram · Community Youth Organization',
    heroTitle: 'Youth solidarity in action across every ward of Kulgaon.',
    heroBody:
      'Kulgaon Youth Unity Council brings local students, young professionals, and neighborhood volunteers together to run free study circles, coordinate a 24/7 voluntary blood network, and lead seasonal civic care.',
    heroPrimaryCta: 'Become a Member',
    heroSecondaryCta: 'Explore Active Programs',
    heroCaption:
      'Fig. 01 — Council volunteers sorting curriculum textbooks and native saplings at the Kulgaon courtyard.',
    missionHeading: 'Rooted in accountability, open to every young neighbor.',
    missionLead:
      'Built by local youth who believe civic improvement begins on our own street.',
    missionBody:
      'Every initiative is organized by ward-level teams with open financial ledgers, verified volunteer rosters, and direct coordination with local schools, clinics, and elders.',
    programsEyebrow: 'Active Initiatives',
    programsTitle: 'Five neighborhood programs running year-round.',
    programsSubtitle:
      'Filter by focus area or select any program to read its schedule, coordinator contact, and volunteer requirements.',
    eventsEyebrow: 'Community Calendar',
    eventsTitle: 'Upcoming drives & neighborhood assemblies.',
    eventsSubtitle:
      'Reserve your volunteer spot for upcoming distributions, health camps, and civic mornings in Kulgaon.',
    committeeEyebrow: 'Executive Council · 2025–2027 Term',
    committeeTitle: 'Elected ward coordinators & office bearers.',
    committeeSubtitle:
      'Six elected youth coordinators oversee program execution, emergency dispatch, and transparent fund management.',
    voicesTitle: 'Community Accountability & Neighborhood Voices',
    joinEyebrow: 'Membership & Volunteer Desk',
    joinTitle: 'Join Kulgaon Youth Unity Council.',
    joinSubtitle:
      'Register as a general council member, evening study mentor, or voluntary blood donor. Applications are reviewed weekly at our Friday assembly.',
    contactTitle: 'Council Office & Weekly Assembly',
  },
  bn: {
    kicker: 'প্রতিষ্ঠিত ২০২১ · কুলগাঁও, চট্টগ্রাম · সামাজিক ও যুব সংগঠন',
    heroTitle: 'কুলগাঁওয়ের প্রতিটি ওয়ার্ডে ঐক্যবদ্ধ তারুণ্যের মানবিক উদ্যোগ।',
    heroBody:
      'কুলগাঁও ইয়ুথ ইউনিটি কাউন্সিল স্থানীয় শিক্ষার্থী, তরুণ পেশাজীবী ও স্বেচ্ছাসেবকদের সমন্বয়ে বিনামূল্যে পাঠচক্র, সার্বক্ষণিক স্বেচ্ছায় রক্তদান নেটওয়ার্ক এবং পরিবেশ ও সামাজিক কল্যাণ কার্যক্রম পরিচালনা করে।',
    heroPrimaryCta: 'সদস্য হিসেবে যুক্ত হোন',
    heroSecondaryCta: 'চলমান কার্যক্রম দেখুন',
    heroCaption:
      'চিত্র ০১ — কুলগাঁও প্রাঙ্গণে পাঠ্যবই ও দেশীয় গাছের চারা প্রস্তুত করছেন পরিষদের স্বেচ্ছাসেবকরা।',
    missionHeading: 'স্বচ্ছতা ও দায়বদ্ধতায় গড়া স্থানীয় তরুণদের সম্মিলিত মঞ্চ।',
    missionLead:
      'আমরা বিশ্বাস করি এলাকার ইতিবাচক পরিবর্তন শুরু হয় নিজেদের পাড়া ও ওয়ার্ড থেকেই।',
    missionBody:
      'প্রতিটি কার্যক্রম ওয়ার্ডভিত্তিক স্বেচ্ছাসেবক দল, উন্মুক্ত হিসাববিবরণী এবং স্থানীয় বিদ্যালয়, চিকিৎসক ও মুরুব্বিদের পরামর্শক্রমে পরিচালিত হয়।',
    programsEyebrow: 'চলমান কার্যক্রম',
    programsTitle: 'সারা বছর জুড়ে পরিচালিত পাঁচটি মূল উদ্যোগ।',
    programsSubtitle:
      'বিষয়ভিত্তিক ফিল্টার ব্যবহার করুন অথবা যেকোনো কার্যক্রমে ক্লিক করে সময়সূচি ও স্বেচ্ছাসেবক তথ্য দেখুন।',
    eventsEyebrow: 'আসন্ন কর্মসূচি',
    eventsTitle: 'আগামী সামাজিক অভিযান ও কমিউনিটি আয়োজন।',
    eventsSubtitle:
      'কুলগাঁওয়ের আসন্ন শীতবস্ত্র বিতরণ, রক্তদান ক্যাম্প ও পরিচ্ছন্নতা অভিযানে স্বেচ্ছাসেবক হিসেবে আপনার উপস্থিতি নিশ্চিত করুন।',
    committeeEyebrow: 'কার্যনির্বাহী পরিষদ · ২০২৫–২০২৭ মেয়াদ',
    committeeTitle: 'ওয়ার্ড সমন্বয়ক ও দায়িত্বপ্রাপ্ত নেতৃবৃন্দ।',
    committeeSubtitle:
      'ছয়জন নির্বাচিত তরুণ সমন্বয়ক প্রকল্প বাস্তবায়ন, জরুরি রক্ত সহায়তা এবং স্বচ্ছ তহবিল ব্যবস্থাপনা তদারকি করেন।',
    voicesTitle: 'এলাকাবাসীর আস্থা ও অভিজ্ঞতা',
    joinEyebrow: 'সদস্য ও স্বেচ্ছাসেবক নিবন্ধন',
    joinTitle: 'কুলগাঁও ইয়ুথ ইউনিটি কাউন্সিলে যোগ দিন।',
    joinSubtitle:
      'সাধারণ সদস্য, সান্ধ্যকালীন পাঠচক্র মেন্টর অথবা স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধন করুন। প্রতি শুক্রবারের সভায় আবেদন পর্যালোচনা করা হয়।',
    contactTitle: 'পরিষদ কার্যালয় ও সাপ্তাহিক সভা',
  },
};

const FILTER_OPTIONS: { id: ProgramCategory; label: Record<Language, string> }[] = [
  { id: 'all', label: { en: 'All Programs', bn: 'সকল কার্যক্রম' } },
  { id: 'education', label: { en: 'Education', bn: 'শিক্ষা' } },
  { id: 'health', label: { en: 'Health & Blood', bn: 'স্বাস্থ্য ও রক্তদান' } },
  { id: 'environment', label: { en: 'Environment', bn: 'পরিবেশ' } },
  { id: 'civic', label: { en: 'Civic & Relief', bn: 'সামাজিক কল্যাণ' } },
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

const WARDS = [
  'Ward 01 · North Kulgaon',
  'Ward 02 · Central Kulgaon',
  'Ward 03 · Bazar Road',
  'Ward 04 · School Para',
  'Ward 05 · East Kulgaon',
  'Ward 06 · South Canal',
];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CouncilEvent | null>(null);

  const [rsvps, setRsvps] = useState<Record<string, { name: string; ward: string }>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RSVP_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [applications, setApplications] = useState<MemberApplication[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_APPLICATIONS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Membership Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState(WARDS[0]);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [interest, setInterest] = useState('General Council Member');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [lastReceipt, setLastReceipt] = useState<MemberApplication | null>(null);
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(rsvps));
    } catch {
      // Ignore storage quota issues
    }
  }, [rsvps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APPLICATIONS_KEY, JSON.stringify(applications));
    } catch {
      // Ignore storage quota issues
    }
  }, [applications]);

  const copy = COPY[lang];

  const filteredInitiatives =
    activeCategory === 'all'
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === activeCategory);

  const scrollToJoin = () => {
    const el = document.getElementById('join');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleVolunteerForProgram = (initiative: Initiative) => {
    setInterest(initiative.title.en);
    setSelectedInitiative(null);
    setLastReceipt(null);
    setTimeout(scrollToJoin, 60);
  };

  const handleConfirmRsvp = (eventId: string, attendeeName: string, attendeeWard: string) => {
    setRsvps((prev) => ({
      ...prev,
      [eventId]: { name: attendeeName, ward: attendeeWard },
    }));
    setSelectedEvent(null);
  };

  const handleCancelRsvp = (eventId: string) => {
    setRsvps((prev) => {
      const next = { ...prev };
      delete next[eventId];
      return next;
    });
    setSelectedEvent(null);
  };

  const handleSubmitApplication = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/[\s-]/g, '');

    if (cleanName.length < 3) {
      setFormError(
        lang === 'en'
          ? 'Please enter your full name (at least 3 characters).'
          : 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন (কমপক্ষে ৩ অক্ষর)।'
      );
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone) && cleanPhone.length < 10) {
      setFormError(
        lang === 'en'
          ? 'Please enter a valid mobile number (e.g. 017XXXXXXXX).'
          : 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।'
      );
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newApp: MemberApplication = {
      id: `KYUC-2026-${randomCode}`,
      fullName: cleanName,
      phone: cleanPhone,
      ward,
      bloodGroup,
      interest,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    setApplications((prev) => [newApp, ...prev]);
    setLastReceipt(newApp);
    setFormError('');
    setFullName('');
    setPhone('');
    setNotes('');
  };

  const handleRemoveApplication = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
    if (lastReceipt?.id === id) {
      setLastReceipt(null);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#141A18]">
      <Navbar lang={lang} onJoinClick={scrollToJoin} />

      <main>
        {/* Hero & Operational Utility Bar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pb-24">
          {/* Sub-header Utility Strip (Language toggle & local identity live here, not in header) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E6E1]">
            <p className="text-xs sm:text-sm text-[#4A5750] font-medium">
              {copy.kicker}
            </p>
            <div
              className="inline-flex items-center p-1 bg-[#EFECE4] rounded-lg border border-[#E2DFD5]"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#141A18] shadow-xs'
                    : 'text-[#526059] hover:text-[#141A18]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-white text-[#141A18] shadow-xs'
                    : 'text-[#526059] hover:text-[#141A18]'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* 2-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h1
                className="font-display font-semibold tracking-tight text-[#141A18] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                {copy.heroTitle}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#3D4A43] leading-relaxed max-w-xl">
                {copy.heroBody}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={scrollToJoin}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#programs"
                  className="text-sm font-semibold text-[#14532D] hover:text-[#166534] underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
                >
                  {copy.heroSecondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <div className="flex-1 overflow-hidden rounded-xl border border-[#DCE3DE] bg-[#EBEFE9] min-h-[280px] sm:min-h-[360px]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt={copy.heroCaption}
                    className="w-full h-full object-cover"
                    fallbackLabel="Kulgaon Youth Unity Council"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#5A6861]">
                  {copy.heroCaption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-Column Impact & Operational Strip (Full-Width Row Below Hero Split) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-[#DCE3DE] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#E5EAE6]">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.value} className="p-6">
                <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#14532D] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#141A18]">
                  {metric.label[lang]}
                </div>
                <div className="mt-0.5 text-xs text-[#5A6861]">{metric.context[lang]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Mission Statement Section */}
        <section
          id="mission"
          className="border-y border-[#E2E6E1] bg-[#F3F5F2] py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
                {lang === 'en' ? 'Council Charter' : 'পরিষদ সনদ'}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#141A18] leading-snug text-balance">
                {copy.missionHeading}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-lg font-medium text-[#1F2A24] leading-relaxed">
                {copy.missionLead}
              </p>
              <p className="text-base text-[#44504A] leading-relaxed max-w-prose">
                {copy.missionBody}
              </p>
            </div>
          </div>
        </section>

        {/* Programs & Initiatives Section */}
        <section
          id="programs"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E6E1]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
                {copy.programsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#141A18] text-balance">
                {copy.programsTitle}
              </h2>
              <p className="mt-3 text-base text-[#4A5750]">{copy.programsSubtitle}</p>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] rounded-lg border border-[#E2DFD5] self-start lg:self-auto"
              role="tablist"
              aria-label={lang === 'en' ? 'Filter programs' : 'কার্যক্রম ফিল্টার'}
            >
              {FILTER_OPTIONS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-white text-[#141A18] shadow-xs'
                      : 'text-[#526059] hover:text-[#141A18]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Bento / Editorial Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInitiatives.map((initiative, idx) => {
              const isWideFeatured =
                activeCategory === 'all' && idx === 0 && Boolean(initiative.image);

              return (
                <article
                  key={initiative.id}
                  className={`group flex flex-col bg-white border border-[#DCE3DE] rounded-xl overflow-hidden transition-colors hover:border-[#14532D]/45 ${
                    isWideFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {initiative.image && (
                    <div
                      className={`overflow-hidden bg-[#EBEFE9] border-b border-[#E5EAE6] ${
                        isWideFeatured ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ResilientImage
                        src={initiative.image}
                        alt={initiative.imageAlt?.[lang] ?? initiative.title[lang]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6861]">
                        <span className="font-mono font-medium text-[#14532D]">
                          {initiative.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{initiative.categoryLabel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{initiative.schedule[lang]}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-[#141A18] leading-snug">
                        {initiative.title[lang]}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#44504A] leading-relaxed">
                        {initiative.summary[lang]}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#ECEFEA] flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#14532D] tabular-nums">
                        {initiative.impactStat[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedInitiative(initiative)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141A18] hover:text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm py-1"
                      >
                        <span>{lang === 'en' ? 'Program Details' : 'বিস্তারিত দেখুন'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Upcoming Events & Community Notices */}
        <section
          id="events"
          className="border-y border-[#E2E6E1] bg-white py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl pb-8 border-b border-[#E2E6E1]">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
                {copy.eventsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#141A18] text-balance">
                {copy.eventsTitle}
              </h2>
              <p className="mt-3 text-base text-[#4A5750]">{copy.eventsSubtitle}</p>
            </div>

            <div className="mt-8 divide-y divide-[#E5EAE6]">
              {UPCOMING_EVENTS.map((ev) => {
                const isJoined = Boolean(rsvps[ev.id]);
                const totalRsvps = ev.initialRsvps + (isJoined ? 1 : 0);

                return (
                  <div
                    key={ev.id}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center"
                  >
                    <div className="lg:col-span-3">
                      <div className="font-mono text-sm font-semibold text-[#14532D] tabular-nums">
                        {ev.dateLabel[lang]}
                      </div>
                      <div className="mt-1 text-xs text-[#5A6861] tabular-nums">
                        {ev.timeLabel[lang]}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6861]">
                        <span>{ev.category[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.venue[lang]}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#141A18]">
                        {ev.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#44504A] leading-relaxed">
                        {ev.description[lang]}
                      </p>
                    </div>

                    <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end justify-between gap-3">
                      <div className="text-xs text-[#526059] font-mono tabular-nums">
                        {totalRsvps} / {ev.capacity}{' '}
                        {lang === 'en' ? 'volunteers' : 'জন স্বেচ্ছাসেবক'}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(ev)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                          isJoined
                            ? 'bg-[#ECFDF5] text-[#14532D] border border-[#BBF7D0] hover:bg-[#DCFCE7]'
                            : 'bg-[#14532D] text-white hover:bg-[#166534]'
                        }`}
                      >
                        {isJoined ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {lang === 'en' ? 'Spot Reserved' : 'অংশগ্রহণ নিশ্চিত'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'en' ? 'RSVP / Volunteer' : 'যোগ দিন'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Executive Committee & Attributable Community Voices */}
        <section
          id="committee"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
        >
          <div className="max-w-2xl pb-8 border-b border-[#E2E6E1]">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
              {copy.committeeEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#141A18] text-balance">
              {copy.committeeTitle}
            </h2>
            <p className="mt-3 text-base text-[#4A5750]">{copy.committeeSubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXECUTIVE_COMMITTEE.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-[#DCE3DE] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-lg bg-[#EBEFE9] border border-[#DCE3DE] flex items-center justify-center font-display text-sm font-semibold text-[#14532D]"
                    >
                      {member.initials}
                    </div>
                    <span className="font-mono text-xs text-[#5A6861] tabular-nums">
                      {member.term}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[#141A18]">
                    {member.name[lang]}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#14532D] font-medium">
                    <span>{member.role[lang]}</span>
                    <span aria-hidden="true" className="text-[#94A39B]">
                      ·
                    </span>
                    <span className="text-[#5A6861] font-normal">{member.ward[lang]}</span>
                  </div>

                  <p className="mt-3 text-sm text-[#44504A] leading-relaxed">
                    {member.focus[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Adjacent Community Testimonials */}
          <div className="mt-14 pt-12 border-t border-[#E2E6E1]">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#526059]">
              {copy.voicesTitle}
            </h3>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author.en}
                  className="bg-[#F3F5F2] border border-[#DCE3DE] rounded-xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <p className="font-display text-lg text-[#141A18] leading-relaxed">
                    “{item.quote[lang]}”
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#DCE3DE] text-xs text-[#4A5750]">
                    <span className="font-semibold text-[#141A18]">{item.author[lang]}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{item.role[lang]}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Registration & Contact Section */}
        <section
          id="join"
          className="border-t border-[#E2E6E1] bg-white py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Registration Form */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
                {copy.joinEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#141A18] text-balance">
                {copy.joinTitle}
              </h2>
              <p className="mt-3 text-base text-[#4A5750] max-w-xl">{copy.joinSubtitle}</p>

              {lastReceipt && (
                <div
                  role="status"
                  className="mt-6 p-5 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#14532D]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm">
                      <p className="font-semibold">
                        {lang === 'en'
                          ? 'Membership registration received.'
                          : 'আপনার সদস্য আবেদন সফলভাবে গৃহীত হয়েছে।'}
                      </p>
                      <p className="mt-1 text-[#166534]">
                        {lang === 'en' ? 'Reference ID:' : 'রেফারেন্স নম্বর:'}{' '}
                        <span className="font-mono font-semibold">{lastReceipt.id}</span> ·{' '}
                        {lastReceipt.fullName} ({lastReceipt.bloodGroup})
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmitApplication} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="member-name"
                      className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                    >
                      {lang === 'en' ? 'Full Name' : 'পূর্ণ নাম'}
                    </label>
                    <input
                      id="member-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={lang === 'en' ? 'e.g. Tariqul Islam' : 'যেমন: তারিকুল ইসলাম'}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="member-phone"
                      className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                    >
                      {lang === 'en' ? 'Mobile Number' : 'মোবাইল নম্বর'}
                    </label>
                    <input
                      id="member-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] font-mono focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="member-ward"
                      className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                    >
                      {lang === 'en' ? 'Neighborhood / Ward' : 'ওয়ার্ড / এলাকা'}
                    </label>
                    <select
                      id="member-ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                    >
                      {WARDS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="member-blood"
                      className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                    >
                      {lang === 'en' ? 'Blood Group (For Emergency Directory)' : 'রক্তের গ্রুপ'}
                    </label>
                    <select
                      id="member-blood"
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] font-mono focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                    >
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="member-interest"
                    className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                  >
                    {lang === 'en' ? 'Primary Wing / Program Interest' : 'আগ্রহের কার্যক্রম'}
                  </label>
                  <select
                    id="member-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  >
                    <option value="General Council Member">General Council Member</option>
                    {INITIATIVES.map((init) => (
                      <option key={init.id} value={init.title.en}>
                        {init.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="member-notes"
                    className="block text-sm font-medium text-[#1F2A24] mb-1.5"
                  >
                    {lang === 'en'
                      ? 'Skills or Availability (Optional)'
                      : 'দক্ষতা বা সময় দেওয়ার সুযোগ (ঐচ্ছিক)'}
                  </label>
                  <textarea
                    id="member-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g. Available Friday afternoons, can mentor SSC Math or coordinate blood requests.'
                        : 'যেমন: প্রতি শুক্রবার বিকেলে সময় দিতে পারব, গণিত পাঠদানে বা রক্তদাতা সমন্বয়ে আগ্রহী।'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                  >
                    <span>
                      {lang === 'en' ? 'Submit Membership Application' : 'আবেদন জমা দিন'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {applications.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowSavedList((prev) => !prev)}
                      className="text-xs font-semibold text-[#14532D] hover:underline underline-offset-4 cursor-pointer tabular-nums"
                    >
                      {showSavedList
                        ? lang === 'en'
                          ? 'Hide Submitted Applications'
                          : 'জমা দেওয়া আবেদন লুকান'
                        : lang === 'en'
                        ? `View Submitted (${applications.length})`
                        : `জমা দেওয়া আবেদন (${applications.length})`}
                    </button>
                  )}
                </div>
              </form>

              {showSavedList && applications.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#E5EAE6] space-y-3">
                  <h3 className="text-sm font-semibold text-[#141A18]">
                    {lang === 'en'
                      ? 'Your Saved Applications on This Device'
                      : 'এই ডিভাইসে সংরক্ষিত আপনার আবেদনসমূহ'}
                  </h3>
                  <div className="divide-y divide-[#ECEFEA] border border-[#DCE3DE] rounded-xl bg-[#FAF9F6]">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="p-4 flex items-start justify-between gap-4 text-sm"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6861]">
                            <span className="font-mono font-medium text-[#14532D]">
                              {app.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{app.submittedAt}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{app.bloodGroup}</span>
                          </div>
                          <div className="mt-1 font-semibold text-[#141A18]">
                            {app.fullName}
                          </div>
                          <div className="text-xs text-[#44504A]">
                            {app.ward} · {app.interest}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveApplication(app.id)}
                          aria-label={
                            lang === 'en'
                              ? `Remove application ${app.id}`
                              : `আবেদন ${app.id} মুছুন`
                          }
                          className="p-2 text-[#5A6861] hover:text-[#B91C1C] rounded-lg hover:bg-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Council Office & Contact Details */}
            <aside id="contact" className="lg:col-span-5">
              <div className="bg-[#F3F5F2] border border-[#DCE3DE] rounded-xl p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#14532D]">
                    {lang === 'en' ? 'Direct Contact' : 'সরাসরি যোগাযোগ'}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#141A18]">
                    {copy.contactTitle}
                  </h3>
                </div>

                <dl className="space-y-5 text-sm border-t border-[#DCE3DE] pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#141A18]">
                        {lang === 'en' ? 'Council Secretariat' : 'পরিষদ কার্যালয়'}
                      </dt>
                      <dd className="mt-0.5 text-[#44504A]">
                        {lang === 'en'
                          ? 'Kulgaon Central Road, Opposite Kulgaon High School Gate, Chattogram'
                          : 'কুলগাঁও কেন্দ্রীয় সড়ক, কুলগাঁও উচ্চ বিদ্যালয় গেটের বিপরীতে, চট্টগ্রাম'}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#141A18]">
                        {lang === 'en' ? 'Weekly Youth Assembly' : 'সাপ্তাহিক সাধারণ সভা'}
                      </dt>
                      <dd className="mt-0.5 text-[#44504A] tabular-nums">
                        {lang === 'en'
                          ? 'Every Friday · 4:30 PM – 6:30 PM'
                          : 'প্রতি শুক্রবার · বিকেল ৪:৩০ – সন্ধ্যা ৬:৩০'}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#141A18]">
                        {lang === 'en'
                          ? '24/7 Emergency Blood Helpline'
                          : '২৪ ঘণ্টা জরুরি রক্ত সহায়তা'}
                      </dt>
                      <dd className="mt-0.5 font-mono text-[#14532D] font-medium tabular-nums">
                        +880 1810-000420
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#141A18]">
                        {lang === 'en' ? 'Official Email' : 'অফিসিয়াল ইমেইল'}
                      </dt>
                      <dd className="mt-0.5 text-[#44504A]">
                        contact@kulgaonyouthcouncil.org
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-5 border-t border-[#DCE3DE] text-xs text-[#526059] leading-relaxed">
                  {lang === 'en'
                    ? 'Non-partisan, community-funded youth council serving all six wards of Kulgaon since 2021.'
                    : '২০২১ সাল থেকে কুলগাঁওয়ের ছয়টি ওয়ার্ডে অরাজনৈতিক ও সামাজিক কল্যাণমূলক যুব সংগঠন হিসেবে কর্মরত।'}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#E2E6E1] bg-[#FAF9F6] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5A6861]">
          <div>
            <span className="font-display font-semibold text-sm text-[#141A18]">
              {lang === 'en'
                ? 'Kulgaon Youth Unity Council'
                : 'কুলগাঁও ইয়ুথ ইউনিটি কাউন্সিল'}
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>
              {lang === 'en'
                ? 'Unity, Service & Civic Progress'
                : 'ঐক্য, সেবা ও নাগরিক প্রগতি'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#mission" className="hover:text-[#141A18]">
              {lang === 'en' ? 'Mission' : 'লক্ষ্য'}
            </a>
            <a href="#programs" className="hover:text-[#141A18]">
              {lang === 'en' ? 'Programs' : 'কার্যক্রম'}
            </a>
            <a href="#events" className="hover:text-[#141A18]">
              {lang === 'en' ? 'Events' : 'আয়োজন'}
            </a>
            <a href="#committee" className="hover:text-[#141A18]">
              {lang === 'en' ? 'Committee' : 'কমিটি'}
            </a>
            <span>© 2026 Kulgaon Youth Unity Council</span>
          </div>
        </div>
      </footer>

      <ProgramModal
        initiative={selectedInitiative}
        lang={lang}
        onClose={() => setSelectedInitiative(null)}
        onVolunteer={handleVolunteerForProgram}
      />

      <EventRsvpModal
        event={selectedEvent}
        lang={lang}
        alreadyJoined={Boolean(selectedEvent && rsvps[selectedEvent.id])}
        onClose={() => setSelectedEvent(null)}
        onConfirm={handleConfirmRsvp}
        onCancelRsvp={handleCancelRsvp}
      />
    </div>
  );
}
