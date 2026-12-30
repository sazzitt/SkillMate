import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { VerifiedBadge } from './Badges';
import { LogOut, User as UserIcon, Plus, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, isVerified } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-[#f4f0e8]/95 backdrop-blur-md border-b border-[#111110]/10 sticky top-0 z-30">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-[68px] gap-4">
          <div className="flex items-center gap-6 lg:gap-8 min-w-0">
            <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 shrink-0 group">
              <svg
                width="22"
                height="22"
                viewBox="0 0 28 28"
                fill="none"
                className="text-[#111110] transition-transform duration-500 group-hover:rotate-45 shrink-0"
                aria-hidden="true"
              >
                <path d="M14 2L16.4 11.6L26 14L16.4 16.4L14 26L11.6 16.4L2 14L11.6 11.6L14 2Z" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="14" cy="14" r="2.2" fill="currentColor" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[8px] uppercase tracking-[0.26em] text-[#57534e] mb-0.5 hidden sm:block">
                  Mumbai · MMR
                </span>
                <span className="text-[15px] sm:text-[17px] font-semibold tracking-[0.16em] uppercase text-[#111110]">
                  SkillMate
                </span>
              </div>
            </Link>

            {user && (
              <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium">
                <NavLink
                  to="/discover/requests"
                  className={({ isActive }) =>
                    `transition ${isActive ? 'text-[#111110] underline underline-offset-8' : 'text-[#57534e] hover:text-[#111110]'}`
                  }
                >
                  Explore
                </NavLink>
                <NavLink
                  to="/discover/students"
                  className={({ isActive }) =>
                    `transition ${isActive ? 'text-[#111110] underline underline-offset-8' : 'text-[#57534e] hover:text-[#111110]'}`
                  }
                >
                  Students
                </NavLink>
                <NavLink
                  to="/match"
                  className={({ isActive }) =>
                    `px-3 py-1 rounded-full text-xs font-medium border transition ${
                      isActive
                        ? 'bg-[#0f3835] text-[#f4f0e8] border-[#0f3835]'
                        : 'border-[#0f3835]/30 text-[#0f3835] hover:bg-[#0f3835] hover:text-[#f4f0e8]'
                    }`
                  }
                >
                  AI Match
                </NavLink>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {user ? (
              <>
                <Link
                  to="/requests/new"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111110] hover:bg-[#0f3835] text-[#f0ebe1] font-medium text-xs transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Post Request</span>
                </Link>

                <div className="h-5 w-px bg-[#111110]/15 mx-0.5 hidden sm:block" />

                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 p-1 pr-2 rounded-full hover:bg-[#111110]/[0.05] transition"
                  title="Your Profile"
                >
                  <div className="w-8 h-8 rounded-full bg-[#111110] text-[#f0ebe1] flex items-center justify-center font-semibold text-xs shrink-0">
                    {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-xs font-semibold text-[#111110] leading-tight flex items-center gap-1.5">
                      <span className="truncate max-w-[120px]">{user.name}</span>
                      <VerifiedBadge
                        status={user.verification?.status || (isVerified ? 'VERIFIED' : user.verificationStatus || 'UNVERIFIED')}
                        showText={false}
                      />
                    </div>
                    <div className="text-[11px] text-[#57534e] truncate max-w-[130px]">
                      {user.email}
                    </div>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 text-[#57534e] hover:text-[#111110] rounded-full hover:bg-[#111110]/[0.06] transition"
                  title="Sign Out"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#3f3c37] hover:text-[#111110] transition"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-medium bg-[#111110] text-[#f0ebe1] rounded-full hover:bg-[#2a2926] transition whitespace-nowrap"
                >
                  Join SkillMate
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {user && !isVerified && (
        <div className="bg-[#eae2d3] border-t border-[#111110]/10 px-4 sm:px-8 lg:px-10 py-2.5">
          <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-[#2b2620]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0f3835] shrink-0" />
              <span>
                {user.verification?.status === 'PENDING' || user.verificationStatus === 'PENDING'
                  ? 'Your student verification is currently under review.'
                  : 'Verify your college identity to unlock requests, offers, and 1:1 chat.'}
              </span>
            </div>
            <Link
              to="/verification"
              className="font-semibold text-[#0f3835] border-b border-[#0f3835]/40 hover:border-[#0f3835] pb-0.5 shrink-0"
            >
              {user.verification?.status === 'PENDING' || user.verificationStatus === 'PENDING'
                ? 'Check status'
                : 'Verify Student ID →'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
