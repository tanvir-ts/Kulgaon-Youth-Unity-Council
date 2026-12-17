import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import type { CouncilEvent, Language } from '../data/councilData';

interface EventRsvpModalProps {
  event: CouncilEvent | null;
  lang: Language;
  alreadyJoined: boolean;
  onClose: () => void;
  onConfirm: (eventId: string, attendeeName: string, ward: string) => void;
  onCancelRsvp: (eventId: string) => void;
}

export function EventRsvpModal({
  event,
  lang,
  alreadyJoined,
  onClose,
  onConfirm,
  onCancelRsvp,
}: EventRsvpModalProps) {
  const [name, setName] = useState('');
  const [ward, setWard] = useState('Ward 01 · North Kulgaon');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setName('');
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [event, onClose]);

  if (!event) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError(
        lang === 'en'
          ? 'Please enter your full name to reserve a volunteer spot.'
          : 'নিবন্ধনের জন্য অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।'
      );
      return;
    }
    onConfirm(event.id, trimmed, ward);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141A18]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#FAF9F6] border border-[#DCE3DE] rounded-xl shadow-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5EAE6]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#526059]">
              <span className="font-mono">{event.dateLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{event.category[lang]}</span>
            </div>
            <h3
              id="rsvp-modal-title"
              className="mt-1.5 font-display text-xl font-semibold text-[#141A18]"
            >
              {event.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close' : 'বন্ধ করুন'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE3DE] text-[#44504A] hover:bg-[#F1F4F2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {alreadyJoined ? (
          <div className="pt-5 space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#ECFDF5] border border-[#BBF7D0] text-[#14532D]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold">
                  {lang === 'en'
                    ? 'Your volunteer spot is confirmed.'
                    : 'এই আয়োজনে আপনার অংশগ্রহণ নিশ্চিত হয়েছে।'}
                </p>
                <p className="mt-1 text-[#166534]">
                  {event.venue[lang]} · {event.timeLabel[lang]}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => onCancelRsvp(event.id)}
                className="px-4 py-2 text-sm font-medium text-[#991B1B] hover:bg-[#FEF2F2] border border-[#FECACA] rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Cancel RSVP' : 'অংশগ্রহণ বাতিল করুন'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Done' : 'সম্পন্ন'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-4">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-sm font-medium text-[#1F2A24] mb-1.5"
              >
                {lang === 'en' ? 'Your Full Name' : 'আপনার পূর্ণ নাম'}
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder={lang === 'en' ? 'e.g. Mehedi Hasan' : 'যেমন: মেহেদী হাসান'}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-ward"
                className="block text-sm font-medium text-[#1F2A24] mb-1.5"
              >
                {lang === 'en' ? 'Kulgaon Ward / Neighborhood' : 'ওয়ার্ড / মহল্লা'}
              </label>
              <select
                id="rsvp-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CED6D1] rounded-lg text-[#141A18] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              >
                <option value="Ward 01 · North Kulgaon">Ward 01 · North Kulgaon</option>
                <option value="Ward 02 · Central Kulgaon">Ward 02 · Central Kulgaon</option>
                <option value="Ward 03 · Bazar Road">Ward 03 · Bazar Road</option>
                <option value="Ward 04 · School Para">Ward 04 · School Para</option>
                <option value="Ward 05 · East Kulgaon">Ward 05 · East Kulgaon</option>
                <option value="Ward 06 · South Canal">Ward 06 · South Canal</option>
              </select>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#44504A] border border-[#DCE3DE] rounded-lg hover:bg-[#F1F4F2] cursor-pointer"
              >
                {lang === 'en' ? 'Cancel' : 'বাতিল'}
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Confirm Attendance' : 'অংশগ্রহণ নিশ্চিত করুন'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
