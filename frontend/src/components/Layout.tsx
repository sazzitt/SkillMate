import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { FloatingDock } from './FloatingDock';
import { GuideBot } from './GuideBot';
import { useAuth } from '../context/AuthContext';

export const Layout: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#f4f0e8] text-[#111110] flex flex-col font-whatsapp selection:bg-[#111110] selection:text-[#f0ebe1]">
      <Navbar />
      <main
        className={`flex-1 min-w-0 max-w-[1360px] w-full mx-auto px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10 ${
          user ? 'pb-32 sm:pb-28' : ''
        }`}
      >
        <Outlet />
      </main>
      {user && <FloatingDock />}
      <GuideBot liftOnMobile={Boolean(user)} />
    </div>
  );
};
