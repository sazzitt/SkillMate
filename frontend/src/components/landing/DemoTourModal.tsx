import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

interface DemoTourModalProps {
  open: boolean;
  onClose: () => void;
}

const TOUR_STEPS = [
  {
    id: 'verify',
    badge: 'Step 01 · Identity',
    title: 'Verify Your Campus Identity',
    desc: 'Instant approval with an institutional email domain (like @tcetmumbai.in) or upload your college ID for manual review. Zero random spam accounts.',
    highlight: 'Verified Student Badge unlocked',
    icon: ShieldCheck,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
    preview: (
      <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">College Verification</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
          </span>
        </div>
        <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3 text-sm text-white font-mono">
          student@tcetmumbai.in
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
          <span className="rounded-lg bg-white/5 px-2.5 py-1">Domain matched</span>
          <span className="rounded-lg bg-white/5 px-2.5 py-1">Kandivali East</span>
          <span className="rounded-lg bg-white/5 px-2.5 py-1">Skills &amp; slots ready</span>
        </div>
      </div>
    ),
  },
  {
    id: 'match',
    badge: 'Step 02 · Discovery',
    title: 'Search Naturally with 7-Factor AI Match',
    desc: 'Type what you need in plain English. SkillMate parses skills, time windows, intent, and MMR distance bands to rank peers with a transparent score breakdown.',
    highlight: 'Explainable "Why This Match?" breakdown',
    icon: Sparkles,
    accent: 'text-indigo-400 bg-indigo-500/15 border-indigo-500/30',
    preview: (
      <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 space-y-3">
        <div className="rounded-xl bg-slate-950/70 border border-indigo-500/30 px-3.5 py-2.5 text-xs text-indigo-100">
          "Need a Figma designer near Powai this Saturday"
        </div>
        <div className="space-y-2">
          {[
            ['Semantic Similarity', 94, 'bg-indigo-500'],
            ['Availability Overlap', 100, 'bg-emerald-500'],
            ['Distance Band (MMR)', 86, 'bg-violet-500'],
          ].map(([label, pct, bar]) => (
            <div key={String(label)} className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>{label}</span>
                <span className="font-semibold text-white">{pct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'chat',
    badge: 'Step 03 · Collaboration',
    title: 'Negotiate Offers & Chat in Real Time',
    desc: 'Exchange counter-terms on Paid, Skill Exchange, or Social requests. Once accepted, an atomic Task opens along with scoped 1:1 Socket.IO messaging.',
    highlight: 'Chat unlocks strictly after matching',
    icon: MessageSquare,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
    preview: (
      <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 space-y-2.5 text-xs">
        <div className="flex justify-between text-slate-400 pb-2 border-b border-white/10">
          <span>Task #SM-204 · Active</span>
          <span className="text-sky-300 font-semibold">IN_PROGRESS</span>
        </div>
        <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-white/10 px-3 py-2 text-slate-200">
          Hey! I can review your dashboard wireframes on Sat 4 PM.
        </div>
        <div className="ml-auto max-w-[82%] rounded-xl rounded-tr-sm bg-indigo-600 px-3 py-2 text-white">
          Perfect. Swapping 2 hrs of Python + FastAPI walkthrough.
        </div>
      </div>
    ),
  },
  {
    id: 'endorse',
    badge: 'Step 04 · Reputation',
    title: 'Dual Confirm & Earn Verified Endorsements',
    desc: 'Both students confirm task completion, leave 5-star behavioral tags (punctual, skilled, great communicator), and endorse real skills permanently.',
    highlight: 'Reputation decoupled from money',
    icon: Award,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
    preview: (
      <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-semibold">Mutual Completion</span>
          <span className="text-xs font-bold text-amber-300">2 / 2 Confirmed</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-indigo-500/20 border border-indigo-400/30 px-2.5 py-1 text-indigo-200 font-semibold">
            ✓ Figma Endorsed
          </span>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-emerald-200">
            punctual
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-slate-200">
            great communicator
          </span>
        </div>
      </div>
    ),
  },
];

export const DemoTourModal: React.FC<DemoTourModalProps> = ({ open, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setStepIndex((i) => Math.min(i + 1, TOUR_STEPS.length - 1));
      if (e.key === 'ArrowLeft') setStepIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setStepIndex(0);
  }, [open]);

  if (!open) return null;

  const step = TOUR_STEPS[stepIndex];
  const Icon = step.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c0c0b]/85 backdrop-blur-md font-whatsapp"
      role="dialog"
      aria-modal="true"
      aria-label="SkillMate Interactive Product Tour"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl border border-[#f4f1ea]/15 bg-[#121210] text-[#f4f1ea] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f4f1ea]/10">
          <div className="flex items-center gap-2.5">
            <div>
              <h3 className="text-sm font-semibold text-[#f4f1ea]">How SkillMate works</h3>
              <p className="text-xs text-[#a8a298]">Sign-up to verified endorsement</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
            aria-label="Close walkthrough"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step progress strip */}
        <div className="grid grid-cols-4 gap-1.5 px-6 pt-4">
          {TOUR_STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              className="group text-left py-1"
              aria-label={`Go to ${s.title}`}
            >
              <div
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx <= stepIndex ? 'bg-[#f4f1ea]' : 'bg-[#f4f1ea]/15 group-hover:bg-[#f4f1ea]/30'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Active step content */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${step.accent}`}>
              <Icon className="w-3.5 h-3.5" />
              <span>{step.badge}</span>
            </div>
            <h4 className="text-2xl font-semibold tracking-[-0.02em] leading-tight text-[#f4f1ea]">{step.title}</h4>
            <p className="text-sm text-[#c7c2b8] leading-relaxed">{step.desc}</p>
            <p className="text-xs font-medium text-[#f4f1ea]/75">{step.highlight}</p>
          </div>
          <div>{step.preview}</div>
        </div>

        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              type="button"
              disabled={stepIndex === TOUR_STEPS.length - 1}
              onClick={() => setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none transition"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <Link
            to="/register"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f1ea] hover:bg-white text-[#0c0c0b] text-xs font-semibold transition"
          >
            <span>Join with Student ID</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
