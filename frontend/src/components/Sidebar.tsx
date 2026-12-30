import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Compass,
  PlusCircle,
  FileText,
  Handshake,
  CheckSquare,
  MessageSquare,
  UserCheck,
  CalendarCheck,
  ShieldCheck,
  Settings,
  Sparkles,
} from 'lucide-react';

export const SIDEBAR_GROUPS = [
  {
    label: 'Discover',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/match', label: 'Find with AI', icon: Sparkles },
      { to: '/discover/students', label: 'Find Students', icon: Users },
      { to: '/discover/requests', label: 'Explore Requests', icon: Compass },
    ],
  },
  {
    label: 'Collaborate',
    items: [
      { to: '/requests/new', label: 'Post a Request', icon: PlusCircle },
      { to: '/requests/mine', label: 'My Requests', icon: FileText },
      { to: '/offers', label: 'My Offers', icon: Handshake },
      { to: '/tasks', label: 'My Tasks', icon: CheckSquare },
      { to: '/chat', label: 'Messages', icon: MessageSquare },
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

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 shrink-0 bg-[#f0ebe1]/70 border-r border-[#111110]/10 min-h-[calc(100vh-4.25rem)] px-4 py-6 hidden md:block">
      <div className="sticky top-[5.5rem] space-y-7">
        {SIDEBAR_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1.5">
            <div className="px-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#57534e]">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/dashboard'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-full text-[13px] font-medium transition-all ${
                        isActive
                          ? 'bg-[#111110] text-[#f0ebe1]'
                          : 'text-[#3f3c37] hover:text-[#111110] hover:bg-[#111110]/[0.06]'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0 opacity-85" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
