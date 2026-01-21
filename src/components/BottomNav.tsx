import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Settings, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

export const BottomNav = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Users, label: 'Contacts', path: '/contacts' },
    { icon: FileText, label: 'Medical ID', path: '/medical' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 pb-safe">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
                isActive
                  ? "text-red-600 dark:text-red-500"
                  : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              )
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
