import React from 'react';
import { NavLink } from 'react-router-dom';
import { Gauge, BookOpen, LineChart, Settings, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const navItems = [
    { to: '/', icon: Gauge, label: 'Dashboard' },
    { to: '/curriculum', icon: BookOpen, label: 'Curriculum' },
    { to: '/progress', icon: LineChart, label: 'Stats' },
    { to: '/hardware', icon: Settings, label: 'Setup' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-t border-border/80 md:hidden pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `
              flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all
              ${isActive ? 'text-primary font-bold scale-105' : 'text-text-secondary hover:text-text-primary'}
            `}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
