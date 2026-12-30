import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GuideBot } from '../components/GuideBot';
import { Reveal } from '../components/landing/Reveal';
import { DemoTourModal } from '../components/landing/DemoTourModal';
import { LazyVideo } from '../components/landing/LazyVideo';

const HERO_REELS = [
  {
    id: 'mumbai',
    src: '/videos/mumbai-dusk-2k.mp4',
    poster: '/images/mumbai-dusk-poster.jpg',
  },
  {
    id: 'project',
    src: '/videos/students-project-2k.mp4',
    poster: '/images/students-project-poster.jpg',
  },
  {
    id: 'studio',
    src: '/videos/coding-studio-1080.mp4',
    poster: '/images/coding-studio-poster.jpg',
  },
];

const MODE_CARDS = [
  {
    num: '01',
    title: 'Paid Tasks',
    tag: 'Micro-Bounties',
    image: '/images/design-wireframe.jpg',
    alt: 'Laptop, drawing tablet, and wireframe notebook workspace',
    description:
      'Need UI feedback, bug fixing, tutoring, or an edit before a deadline? Post a task with an explicit INR budget and review offers from verified students.',
    details: 'Counter-rates & proposed slots locked atomically into a Task.',
  },
  {
    num: '02',
    title: 'Skill Exchange',
    tag: 'Zero-Fee Barter',
    image: '/images/pair-coding.jpg',
    alt: 'Two students reviewing code together on a laptop',
    description:
      'Learn without spending money. List the skill you can teach — like Python or video editing — and trade sessions with someone offering Figma, DSA, or design.',
    details: 'Matched directly on complementary skills and free weekly hours.',
  },
  {
    num: '03',
    title: 'Study & Social',
    tag: 'Campus Jams',
    image: '/images/students-cafe-wide.jpg',
    alt: 'College students collaborating at a cafe table with laptops',
    description:
      'Step outside your campus bubble for hackathon teams, exam prep sprints, and project brainstorming with peers along the same Mumbai transit corridor.',
    details: 'Broadcast open sessions or send targeted invites.',
  },
];

const TRUST_PILLARS = [
  {
    image: '/images/campus-library-1.jpg',
    alt: 'Student sketching on a tablet in a brick library cafe',
    label: 'Verification',
    title: 'Real students only.',
    text: 'Instant approval with an institutional email domain (like @tcetmumbai.in) or manual ID review keeps unverified strangers and spam out.',
  },
  {
    image: '/images/campus-lounge.jpg',
    alt: 'Students collaborating in a sunlit loft lounge',
    label: 'Privacy & Chat',
    title: 'Chat unlocks on match.',
    text: 'Private 1:1 Socket.IO messaging opens only when an active Request, Offer, or Task connects you — backed by silent blocking and anonymous reports.',
  },
  {
    image: '/images/mumbai-sunset.jpg',
    alt: 'Golden sunset over Mumbai skyline and Arabian Sea',
    label: 'Reputation',
    title: 'Trust beyond money.',
    text: 'Both students confirm task completion before leaving 5-star behavioral tags and peer endorsements that earn verified skill badges.',
  },
];

const AI_FACTORS = [
  { num: '01', name: 'Semantic similarity', note: 'Understands intent even when wording differs' },
  { num: '02', name: 'Skill & proficiency', note: 'Matches Beginner, Intermediate, or Advanced levels' },
  { num: '03', name: 'Availability overlap', note: 'Aligns recurring weekly slots and target days' },
  { num: '04', name: 'MMR distance band', note: 'Ranks nearby corridors via Haversine centroids' },
  { num: '05', name: 'College verification', note: 'Signals institutional email or ID-reviewed status' },
  { num: '06', name: 'Profile completeness', note: 'Prioritizes students with clear bios and skills' },
  { num: '07', name: 'Behavioral reputation', note: 'Completion rate, ratings, and repeat collaborators' },
];

const PROMPT_SUGGESTIONS = [
  'UI/UX designer near Bandra',
  'Python project help',
  'DSA study partner',
];

const STEPS = [
  {
    num: '01',
    title: 'Verify & set availability',
    text: 'Confirm your college email or ID, list the skills you offer, and add the weekly hours you are free.',
  },
  {
    num: '02',
    title: 'Post or search with AI',
    text: 'Browse nearby students, type a natural-language prompt into AI Match, or publish a Paid, Swap, or Study request.',
  },
  {
    num: '03',
    title: 'Agree terms & collaborate',
    text: 'Negotiate offers and counter-terms. Accepting launches a formal Task and unlocks scoped real-time 1:1 chat.',
  },
  {
    num: '04',
    title: 'Confirm & endorse',
    text: 'Both sides confirm completion, exchange behavioral ratings, and grant verified skill endorsements.',
  },
];

export const LandingPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeReel, setActiveReel] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [viewportH, setViewportH] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 900,
  );
  const [introDone, setIntroDone] = useState(false);
  const [secondaryReelsReady, setSecondaryReelsReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [prompt, setPrompt] = useState('');

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Release intro color override once brand wordmark docks in navbar
  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 1950);
    return () => window.clearTimeout(t);
  }, []);

  // Defer secondary hero video downloads until after initial hero clip paints smoothly
  useEffect(() => {
    const t = window.setTimeout(() => setSecondaryReelsReady(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  // Lock Escape key to close menu drawer
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Smooth scroll progress for navbar morph & hero parallax
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking = false;
      });
    };
    const onResize = () => setViewportH(window.innerHeight);

    setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Automatically cross-fade through hero videos every 6 seconds (like reference video)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveReel((idx) => (idx + 1) % HERO_REELS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const heroInView = scrollY < viewportH;

  // Keep only the active hero video decoding, and pause all hero clips when scrolled off-screen
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (heroInView && idx === activeReel) {
        vid.play().catch(() => {
          /* ignore autoplay rejection */
        });
      } else {
        vid.pause();
      }
    });
  }, [activeReel, heroInView, secondaryReelsReady]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = prompt.trim();
    navigate(q ? `/match?q=${encodeURIComponent(q)}` : '/match');
  };

  const heroProgress = Math.min(1, Math.max(0, scrollY / Math.max(viewportH, 1)));
  const navSolid = scrollY > viewportH - 80;
  const showGuideBot = scrollY > viewportH * 0.55;

  return (
    <div className="min-h-screen bg-[#f0ebe1] text-[#111110] font-whatsapp overflow-x-clip selection:bg-[#111110] selection:text-[#f0ebe1]">
      {/* ==================== EXACT 3-COLUMN ANIMATED NAVBAR (DAMAI-STYLE) ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
          navSolid
            ? 'bg-[#f0ebe1]/95 backdrop-blur-md text-[#111110]'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 h-[76px] grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left Cluster: Thin 3-line Menu + Vertical Hairline + Staggered Links */}
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="sm-nav-item sm-nav-d0 group p-2 -ml-2 flex flex-col justify-center gap-[5px] w-9 h-9 shrink-0"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-[1px] w-5 bg-current transition-all duration-300 ${
                  menuOpen ? 'translate-y-[6px] rotate-45' : 'group-hover:w-4'
                }`}
              />
              <span
                className={`block h-[1px] w-5 bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1px] w-5 bg-current transition-all duration-300 ${
                  menuOpen ? '-translate-y-[6px] -rotate-45' : 'group-hover:w-3.5'
                }`}
              />
            </button>

            <span
              className={`sm-nav-divider hidden md:block h-5 w-px shrink-0 transition-colors duration-500 ${
                navSolid ? 'bg-[#111110]/20' : 'bg-white/30'
              }`}
              aria-hidden="true"
            />

            <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-[13px] font-medium tracking-[0.02em]">
              <a href="#about" className="sm-nav-item sm-nav-d1 sm-nav-link opacity-90 hover:opacity-100 transition">
                About
              </a>
              <a href="#modes" className="sm-nav-item sm-nav-d2 sm-nav-link opacity-90 hover:opacity-100 transition">
                Modes
              </a>
              <a href="#mumbai" className="sm-nav-item sm-nav-d3 sm-nav-link opacity-90 hover:opacity-100 transition">
                Mumbai
              </a>
              <a href="#ai-match" className="sm-nav-item sm-nav-d4 sm-nav-link opacity-90 hover:opacity-100 transition">
                Discover
              </a>
            </nav>
          </div>

          {/* Dead-Center Stacked Brand Wordmark (flies from screen center into navbar on load!) */}
          <Link
            to={user ? '/dashboard' : '/'}
            className={`flex flex-col items-center justify-center leading-none whitespace-nowrap mx-auto will-change-transform ${
              !introDone && scrollY < 10 ? 'sm-brand-fly' : ''
            }`}
          >
            <span
              className={`text-[9px] uppercase tracking-[0.3em] mb-1 transition-colors duration-500 ${
                !introDone && scrollY < 10
                  ? 'sm-brand-fly-sub'
                  : navSolid
                    ? 'text-[#57534e]'
                    : 'text-white/80'
              }`}
            >
              Mumbai · MMR
            </span>
            <span className="text-[15px] sm:text-[21px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase">
              SkillMate
            </span>
          </Link>

          {/* Right Rounded Pill CTA (matches reference video pill shape!) */}
          <div className="flex items-center justify-end">
            <Link
              to={user ? '/dashboard' : '/register'}
              className={`sm-nav-item sm-nav-d5 whitespace-nowrap px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-medium tracking-[0.02em] transition-all duration-300 border ${
                navSolid
                  ? 'bg-[#1b1b18] text-[#f0ebe1] border-[#1b1b18] hover:bg-[#31302b]'
                  : 'bg-[#1b1b18]/75 text-white border-white/15 hover:bg-[#1b1b18]/95 backdrop-blur-md'
              }`}
            >
              {user ? (
                'Dashboard'
              ) : (
                <>
                  <span className="sm:hidden">Join</span>
                  <span className="hidden sm:inline">Join SkillMate</span>
                </>
              )}
            </Link>
          </div>
        </div>

        {/* Full-Width Animated Bottom Hairline Border (draws outward from center) */}
        <div
          className={`sm-nav-line h-px w-full transition-colors duration-500 ${
            navSolid ? 'bg-[#111110]/15' : 'bg-white/25'
          }`}
        />
      </header>

      {/* ==================== SLIDE-OUT NAVIGATION DRAWER (DESKTOP & MOBILE) ==================== */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[#0c0c0b]/55 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 left-0 h-full w-full max-w-sm bg-[#f0ebe1] text-[#111110] p-8 sm:p-10 flex flex-col justify-between shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#111110]/15 pb-6">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase">SkillMate</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="p-2 -mr-2 hover:opacity-65 transition"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-10">
            {[
              { label: 'About', href: '#about' },
              { label: 'Collaboration Modes', href: '#modes' },
              { label: 'Mumbai & Privacy', href: '#mumbai' },
              { label: 'AI Match', href: '#ai-match' },
              { label: 'How it works', href: '#how-it-works' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-medium tracking-[-0.02em] hover:translate-x-1.5 transition-transform"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTourOpen(true);
              }}
              className="text-left text-2xl font-medium tracking-[-0.02em] text-[#57534e] hover:text-[#111110] hover:translate-x-1.5 transition"
            >
              Interactive Walkthrough
            </button>
          </nav>

          <div className="border-t border-[#111110]/15 pt-6 flex flex-col gap-3">
            <Link
              to={user ? '/dashboard' : '/register'}
              onClick={() => setMenuOpen(false)}
              className="py-3 rounded-full bg-[#111110] text-[#f0ebe1] text-center text-sm font-medium hover:bg-[#2a2926] transition"
            >
              {user ? 'Open Dashboard' : 'Join SkillMate'}
            </Link>
            {!user && (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="py-3 rounded-full border border-[#111110]/25 text-center text-sm font-medium hover:bg-[#111110]/5 transition"
              >
                Student Login
              </Link>
            )}
          </div>
        </aside>
      </div>

      {/* ==================== 1. PURE MINIMAL VIDEO HERO + CURTAIN EXPAND ==================== */}
      <section className="relative h-[100svh] min-h-[600px] bg-[#f0ebe1] overflow-hidden">
        {/* Expanding full-bleed multi-video canvas (outer = scroll parallax, inner = curtain reveal) */}
        <div
          className="absolute inset-0 z-20"
          style={{
            transform: `translate3d(0, ${Math.round(scrollY * 0.14)}px, 0)`,
          }}
        >
          <div className="sm-curtain absolute inset-0 overflow-hidden bg-[#171715]">
            {HERO_REELS.map((reel, idx) => {
              const shouldAttachSrc = idx === 0 || secondaryReelsReady || idx === activeReel;
              return (
                <video
                  key={reel.id}
                  ref={(el) => { videoRefs.current[idx] = el; }}
                  src={shouldAttachSrc ? reel.src : undefined}
                  poster={reel.poster}
                  autoPlay={idx === 0}
                  muted
                  loop
                  playsInline
                  preload={idx === 0 ? 'auto' : 'none'}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                    idx === activeReel ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              );
            })}

            {/* Balanced film scrim for effortless white text readability */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(12,12,11,0.46) 0%, rgba(12,12,11,0.18) 38%, rgba(12,12,11,0.28) 70%, rgba(12,12,11,0.52) 100%)',
              }}
            />
          </div>
        </div>

        {/* Minimal Emblem Mark Centered Right Below Navbar Hairline (like reference video) */}
        <div
          className="sm-crest-enter pointer-events-none absolute top-[96px] inset-x-0 z-30 flex justify-center"
          style={{ opacity: Math.max(0, 1 - heroProgress * 2.2) }}
          aria-hidden="true"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="text-white/90"
          >
            <path d="M14 2L16.4 11.6L26 14L16.4 16.4L14 26L11.6 16.4L2 14L11.6 11.6L14 2Z" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="14" cy="14" r="2.2" fill="currentColor" />
          </svg>
        </div>

        {/* Ultra-minimal dead-center headline (matches reference video) */}
        <div
          className="relative z-30 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          style={{
            transform: `translate3d(0, ${Math.round(scrollY * -0.22)}px, 0)`,
            opacity: Math.max(0, 1 - heroProgress * 1.45),
          }}
        >
          <p className="sm-hero-enter text-[11px] sm:text-xs uppercase tracking-[0.26em] text-white/85 mb-5">
            Student Network · Mumbai, MMR
          </p>
          <h1 className="sm-hero-enter sm-delay-1 max-w-4xl text-4xl sm:text-6xl lg:text-[78px] font-medium tracking-[-0.025em] leading-[1.05] text-white">
            Find the right peer
            <br />
            across Mumbai
          </h1>
        </div>

        {/* Vertical Hairline + Single Centered Pill Button Near Bottom (matches reference video) */}
        <div
          className="absolute bottom-9 sm:bottom-11 inset-x-0 z-30 flex flex-col items-center gap-6 px-4 pointer-events-none"
          style={{
            opacity: Math.max(0, 1 - heroProgress * 1.8),
          }}
        >
          <span className="sm-vline block w-px h-12 sm:h-16 bg-white/40" aria-hidden="true" />
          <a
            href="#modes"
            className="sm-hero-enter sm-delay-2 pointer-events-auto inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0f3835]/90 hover:bg-[#144743] text-white text-xs sm:text-[13px] font-medium tracking-wide border border-white/15 backdrop-blur-md shadow-xl transition hover:scale-[1.03]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/75" />
            <span>Explore SkillMate</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/75" />
          </a>
        </div>
      </section>

      {/* ==================== 2. STAGGERED PHOTO REVEAL + WHY SKILLMATE ==================== */}
      <section id="about" className="relative z-30 bg-[#f0ebe1] text-[#111110] pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Staggered peeking photo pair right beneath the hero edge */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start mb-20 sm:mb-28">
            <Reveal className="md:col-span-5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#e0d9cb] group">
                <img
                  src="/images/design-wireframe.jpg"
                  alt="Laptop, drawing tablet, and wireframe notebook workspace"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="md:col-span-7 md:pt-12">
              <div className="space-y-6 max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#57534e]">
                  Why SkillMate
                </p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#111110]">
                  One city. Twenty localities.{' '}
                  <span className="font-normal text-[#57534e]">Zero strangers.</span>
                </h2>
                <p className="text-sm sm:text-base text-[#3f3c37] leading-relaxed">
                  Students stay stuck inside single-campus bubbles, while open gig boards mix real learners with spam and long commutes. SkillMate opens a closed, verified network across Mumbai so you can collaborate safely with peers one train stop away.
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-[#111110]/15 pt-5">
                  <div>
                    <div className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums leading-none">20</div>
                    <div className="text-xs text-[#57534e] mt-1.5">MMR localities</div>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums leading-none">3</div>
                    <div className="text-xs text-[#57534e] mt-1.5">Collab modes</div>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums leading-none">7</div>
                    <div className="text-xs text-[#57534e] mt-1.5">AI match factors</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 2-Up Equal-Height Video Showcase with clear explanations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-7">
              <figure className="group h-full flex flex-col gap-4">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[420px] rounded-lg overflow-hidden bg-[#171715]">
                  <LazyVideo
                    src="/videos/students-project-2k.mp4"
                    poster="/images/students-project-poster.jpg"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-t border-[#111110]/15 pt-4">
                  <div className="space-y-1 max-w-lg">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em]">
                      Cross-campus projects
                    </h3>
                    <p className="text-sm text-[#3f3c37] leading-relaxed">
                      Publish an open request for a hackathon teammate, group study sprint, or project review and receive structured offers from verified students nearby.
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#57534e] shrink-0 pt-1">
                    2K · 25fps
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-5">
              <figure className="group h-full flex flex-col gap-4">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[420px] rounded-lg overflow-hidden bg-[#171715]">
                  <LazyVideo
                    src="/videos/coding-studio-1080.mp4"
                    poster="/images/coding-studio-poster.jpg"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-t border-[#111110]/15 pt-4">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em]">
                      1:1 tutoring &amp; reviews
                    </h3>
                    <p className="text-sm text-[#3f3c37] leading-relaxed">
                      Negotiate rates, swap hours, or study slots up front — then track everything inside a single agreed task.
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#57534e] shrink-0 pt-1">
                    1080p · 25fps
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 3. THREE MODES — DARK CONTRAST BAND ==================== */}
      <section id="modes" className="bg-[#0e100f] text-[#f4f1ea] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#a8a298]">
                  Collaboration Modes
                </p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">
                  Three ways to <span className="font-normal text-[#a8a298]">collaborate.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:items-end gap-3">
                <p className="text-sm text-[#a8a298] sm:text-right max-w-sm leading-relaxed">
                  Unlike freelance sites built only around paid gigs, SkillMate treats barter and peer study as first-class workflows.
                </p>
                <Link
                  to={user ? '/requests/new' : '/register'}
                  className="inline-flex items-center gap-1.5 text-sm text-[#f4f1ea]/90 hover:text-white border-b border-[#f4f1ea]/35 pb-1 self-start sm:self-end"
                >
                  Start a request <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MODE_CARDS.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 80}>
                <article className="group h-full flex flex-col">
                  <Link
                    to={user ? '/requests/new' : '/register'}
                    className="relative block aspect-[4/3] rounded-lg overflow-hidden bg-[#1a1c1a]"
                  >
                    <img
                      src={card.image}
                      alt={card.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(12,12,11,0.52) 0%, rgba(12,12,11,0.08) 38%, rgba(12,12,11,0.45) 100%)',
                      }}
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/90">
                      <span>{card.num} · {card.tag}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>

                  <div className="flex-1 flex flex-col justify-between pt-5 border-b border-[#f4f1ea]/15 pb-6 space-y-4">
                    <div className="space-y-2.5">
                      <h3 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#c7c2b8] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <p className="text-xs text-[#a8a298] pt-1">{card.details}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. LOCATION, PRIVACY & TRUST (IVORY SPREAD) ==================== */}
      <section id="mumbai" className="bg-[#f0ebe1] text-[#111110] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-lg overflow-hidden bg-[#e0d9cb] group">
                <img
                  src="/images/mumbai-twilight.jpg"
                  alt="Student overlooking the Mumbai skyline and coast"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#57534e]">
                Location &amp; Privacy
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.025em] leading-[1.06]">
                Close enough to meet.{' '}
                <span className="font-normal text-[#57534e]">Private enough to stay safe.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#3f3c37] max-w-xl leading-relaxed">
                Commuting across Mumbai kills momentum. SkillMate groups 20 MMR localities using approximate centroid coordinates and the Haversine formula, so discovery surfaces peers near your college or train line without ever revealing your home address or live GPS.
              </p>
              <div className="border-t border-[#111110]/15 pt-5 space-y-2">
                <div className="text-xs uppercase tracking-[0.18em] text-[#57534e]">
                  Active corridors
                </div>
                <p className="text-sm text-[#111110] leading-relaxed">
                  Kandivali · Borivali · Malad · Goregaon · Andheri · Vile Parle · Santacruz · Bandra · Dadar · Matunga · Lower Parel · Powai · Ghatkopar · Chembur · Kurla · Mulund · Thane · Navi Mumbai · Churchgate · Byculla
                </p>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-[#111110]/15 pt-16 sm:pt-20">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-tight">
                  Safety built into <span className="font-normal text-[#57534e]">every step.</span>
                </h3>
                <p className="text-sm text-[#57534e] max-w-sm sm:text-right">
                  Designed specifically around student trust, quiet boundaries, and verifiable work.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TRUST_PILLARS.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 80}>
                  <article className="group h-full flex flex-col gap-4">
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#e0d9cb]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#57534e]">
                        {item.label}
                      </p>
                      <h4 className="text-2xl font-semibold tracking-[-0.015em] leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-sm text-[#3f3c37] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. AI MATCHING + 4-STEP LIFECYCLE ==================== */}
      <section id="ai-match" className="bg-[#0e100f] text-[#f4f1ea] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start mb-24 sm:mb-28">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#a8a298]">
                Explainable AI Matching
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">
                Ask for who <span className="font-normal text-[#a8a298]">you need.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#c7c2b8] max-w-lg leading-relaxed">
                Skip rigid filter menus. Describe what you are working on in plain English — Gemini 1.5 Flash parses skills, timing, and collaboration mode, then ranks peers using vector similarity and deterministic constraints.
              </p>

              <form
                onSubmit={handleSearch}
                className="flex items-center gap-4 border-b border-[#f4f1ea]/35 pb-3 focus-within:border-[#f4f1ea] transition pt-2"
              >
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Figma designer near Powai this weekend..."
                  className="flex-1 min-w-0 bg-transparent text-base sm:text-lg text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#f4f1ea] hover:opacity-75 transition"
                >
                  Search <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="flex flex-wrap gap-2 pt-1">
                {PROMPT_SUGGESTIONS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setPrompt(chip)}
                    className="px-3.5 py-1.5 rounded-full border border-[#f4f1ea]/20 text-xs text-[#c7c2b8] hover:text-white hover:border-[#f4f1ea]/50 transition"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="border-t border-[#f4f1ea]/15">
                <div className="flex items-center justify-between py-3 text-[11px] uppercase tracking-[0.2em] text-[#a8a298]">
                  <span>7-Factor Hybrid Scoring</span>
                  <span>0–100 Scale</span>
                </div>
                {AI_FACTORS.map((f) => (
                  <div
                    key={f.num}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 border-t border-[#f4f1ea]/10 py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-sm font-medium tabular-nums text-[#a8a298] w-7 shrink-0">
                        {f.num}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#f4f1ea]">
                        {f.name}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#a8a298] pl-11 sm:pl-0 sm:text-right">
                      {f.note}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div id="how-it-works" className="border-t border-[#f4f1ea]/15 pt-16">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#a8a298]">
                    How it works
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-tight">
                    From first search to <span className="font-normal text-[#a8a298]">endorsed skill.</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTourOpen(true)}
                  className="inline-flex items-center gap-1.5 text-sm text-[#f4f1ea]/90 hover:text-white border-b border-[#f4f1ea]/35 pb-1 self-start"
                >
                  Open interactive walkthrough <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {STEPS.map((s, idx) => (
                <Reveal key={s.num} delayMs={idx * 70}>
                  <div className="space-y-3 border-t border-[#f4f1ea]/15 pt-5">
                    <div className="text-sm font-medium tabular-nums text-[#a8a298] leading-none">
                      {s.num}
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">{s.title}</h3>
                    <p className="text-sm text-[#a8a298] leading-relaxed">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. CLOSING CINEMA CTA + FOOTER ==================== */}
      <section className="bg-[#0e100f] text-[#f4f1ea] max-w-none px-5 sm:px-8 lg:px-12 pb-20">
        <div className="max-w-[1440px] mx-auto">
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden min-h-[440px] sm:min-h-[500px] flex items-center justify-center text-center px-6">
              <LazyVideo
                src="/videos/mumbai-dusk-2k.mp4"
                poster="/images/mumbai-dusk-poster.jpg"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0c0c0b]/60" />

              <div className="relative z-10 max-w-2xl space-y-6">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/75">
                  Start Free · Mumbai Campuses
                </p>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.04] text-white">
                  Bring your craft.{' '}
                  <span className="font-normal text-[#e5dfd3]">Meet your city.</span>
                </h2>
                <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto leading-relaxed">
                  Create your verified student profile in minutes, list what you can teach or need help with, and connect safely across MMR.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    to={user ? '/dashboard' : '/register'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f0ebe1] text-[#111110] text-sm font-semibold hover:bg-white transition"
                  >
                    {user ? 'Open Dashboard' : 'Join with Student ID'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/match"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/35 text-white text-sm hover:bg-white/10 transition"
                  >
                    Explore AI Match
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-[#0e100f] text-[#a8a298] border-t border-[#f4f1ea]/10 pt-8 pb-24 sm:py-10 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 sm:pr-44 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-[0.16em] uppercase text-[#f4f1ea]">
              SkillMate
            </span>
            <span>·</span>
            <span>Verified Student Network, MMR</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#about" className="hover:text-[#f4f1ea] transition">About</a>
            <a href="#modes" className="hover:text-[#f4f1ea] transition">Modes</a>
            <Link to="/match" className="hover:text-[#f4f1ea] transition">AI Match</Link>
            <Link to="/login" className="hover:text-[#f4f1ea] transition">Log in</Link>
            <Link to="/register" className="hover:text-[#f4f1ea] transition">Register</Link>
          </div>
        </div>
      </footer>

      <DemoTourModal open={tourOpen} onClose={() => setTourOpen(false)} />
      {showGuideBot && <GuideBot />}
    </div>
  );
};
