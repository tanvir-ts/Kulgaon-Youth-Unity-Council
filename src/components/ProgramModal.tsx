import { useEffect } from 'react';
import { X, MapPin, Calendar, UserCheck, ArrowRight } from 'lucide-react';
import type { Initiative, Language } from '../data/councilData';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  initiative: Initiative | null;
  lang: Language;
  onClose: () => void;
  onVolunteer: (initiative: Initiative) => void;
}

export function ProgramModal({
  initiative,
  lang,
  onClose,
  onVolunteer,
}: ProgramModalProps) {
  useEffect(() => {
    if (!initiative) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [initiative, onClose]);

  if (!initiative) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141A18]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#DCE3DE] rounded-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-[#E5EAE6]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#526059]">
              <span className="font-mono font-medium text-[#14532D]">{initiative.number}</span>
              <span aria-hidden="true">·</span>
              <span>{initiative.categoryLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{initiative.impactStat[lang]}</span>
            </div>
            <h3
              id="program-modal-title"
              className="mt-2 font-display text-2xl font-semibold text-[#141A18] leading-snug"
            >
              {initiative.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close details' : 'বিস্তারিত বন্ধ করুন'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE3DE] text-[#44504A] hover:text-[#141A18] hover:bg-[#F1F4F2] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {initiative.image && (
            <div className="overflow-hidden rounded-lg border border-[#E2E6E1] aspect-[16/9]">
              <ResilientImage
                src={initiative.image}
                alt={initiative.imageAlt?.[lang] ?? initiative.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p className="text-base text-[#27332D] leading-relaxed">
            {initiative.details[lang]}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5EAE6] text-sm">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#5A6861]">
                <Calendar className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Schedule' : 'সময়সূচি'}</span>
              </dt>
              <dd className="mt-1 font-medium text-[#141A18]">{initiative.schedule[lang]}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#5A6861]">
                <MapPin className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Location' : 'স্থান'}</span>
              </dt>
              <dd className="mt-1 font-medium text-[#141A18]">{initiative.location[lang]}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#5A6861]">
                <UserCheck className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Coordinator' : 'সমন্বয়ক'}</span>
              </dt>
              <dd className="mt-1 font-medium text-[#141A18]">{initiative.coordinator[lang]}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E5EAE6]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#44504A] hover:text-[#141A18] rounded-lg border border-[#DCE3DE] hover:bg-[#F1F4F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
            </button>
            <button
              type="button"
              onClick={() => onVolunteer(initiative)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
            >
              <span>
                {lang === 'en' ? 'Volunteer for This Program' : 'এই কার্যক্রমে যুক্ত হোন'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
