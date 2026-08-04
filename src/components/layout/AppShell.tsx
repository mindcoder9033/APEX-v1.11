import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { SessionOverlay } from './SessionOverlay';

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col selection:bg-primary selection:text-white">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-20 pb-24 md:pb-12">
        <Outlet />
      </main>

      <SessionOverlay />
      <MobileNav />
    </div>
  );
};
