import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  Compass,
  CheckSquare,
  MessageSquare,
  LayoutGrid,
  Users,
  PlusCircle,
  FileText,
  Handshake,
  UserCheck,
  CalendarCheck,
  ShieldCheck,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MORE_GROUPS = [
  {
    label: 'Discover & Post',
    items: [
      { to: '/discover/students', label: 'Find Students', icon: Users },
      { to: '/requests/new', label: 'Post a Request', icon: PlusCircle },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { to: '/requests/mine', label: 'My Requests', icon: FileText },
      { to: '/offers', label: 'My Offers', icon: Handshake },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/profile', label: 'My Profile', icon: UserCheck },
      { to: '/profile/skills', label: 'Daily Schedule', icon: CalendarCheck },
      { to: '/verification', label: 'Verification', icon: ShieldCheck },
      { to: '/settings', label: 'Safety & Settings', icon: Settings },
    ],
  },
];

const MORE_ROUTES = MORE_GROUPS.flatMap((g) => g.items.map((i) => i.to));

export const FloatingDock: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [moreOpen, setMoreOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);

  const isMoreRouteActive = MORE_ROUTES.some((route) =>
    location.pathname.startsWith(route),
  );

  // Close popover on route change
  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname]);

  // Close on Escape or outside click
  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [moreOpen]);

  const handleLogout = () => {
    setMoreOpen(false);
    logout();
    navigate('/login');
  };

  const dockItems = [
    { to: '/dashboard', label: 'Home', icon: LayoutDashboard, end: true },
    { to: '/match', label: 'AI', icon: Sparkles, end: false },
    { to: '/discover/requests', label: 'Explore', icon: Compass, end: false },
    { to: '/tasks', label: 'Tasks', icon: CheckSquare, end: false },
    { to: '/chat', label: 'Chat', icon: MessageSquare, end: false },
  ];

  return (
    <div
      ref={dockRef}
      className="fixed bottom-4 sm:bottom-5 inset-x-0 z-40 flex flex-col items-center px-3 pointer-events-none font-whatsapp"
    >
      {/* Floating "More" Popover Sheet */}
      {moreOpen && (
        <div
          role="menu"
          aria-label="More SkillMate navigation"
          className="pointer-events-auto mb-3 w-full max-w-[360px] rounded-3xl bg-[#141412]/95 text-[#f0ebe1] border border-white/15 backdrop-blur-2xl shadow-2xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a8a298]">
              All Workspace Pages
            </span>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="p-1 rounded-full text-[#a8a298] hover:text-white hover:bg-white/10 transition"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5 max-h-[55vh] overflow-y-auto pr-0.5">
            {MORE_GROUPS.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <div className="px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a8a298]">
                  {group.label}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-medium transition ${
                          active
                            ? 'bg-[#f0ebe1] text-[#111110]'
                            : 'bg-white/5 text-[#f0ebe1]/90 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 opacity-85" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-medium text-[#e5dfd3] bg-white/5 hover:bg-white/10 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Floating Charcoal Pill Dock */}
      <nav
        aria-label="Primary navigation dock"
        className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 px-2 py-2 rounded-full bg-[#111110]/95 text-[#f0ebe1] border border-white/15 backdrop-blur-xl shadow-2xl max-w-full"
      >
        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={item.label}
              className={({ isActive }) =>
                `group flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#f0ebe1] text-[#111110] shadow-sm'
                    : 'text-[#e5dfd3]/85 hover:text-white hover:bg-white/10'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          );
        })}

        <span className="w-px h-5 bg-white/15 mx-1 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          aria-label={moreOpen ? 'Close more pages' : 'Open more pages'}
          className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
            moreOpen || isMoreRouteActive
              ? 'bg-[#0f3835] text-[#f0ebe1] border border-white/15'
              : 'text-[#e5dfd3]/85 hover:text-white hover:bg-white/10'
          }`}
        >
          {moreOpen ? (
            <X className="w-4 h-4 shrink-0" />
          ) : (
            <LayoutGrid className="w-4 h-4 shrink-0" />
          )}
          <span className="hidden sm:inline">More</span>
        </button>
      </nav>
    </div>
  );
};
