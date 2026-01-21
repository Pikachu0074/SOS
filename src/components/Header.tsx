import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-50">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2 text-red-600 dark:text-red-500">
          <ShieldAlert className="w-6 h-6" />
          <span className="font-bold text-lg tracking-tight">SafeGuard</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">System Active</span>
        </div>
      </div>
    </header>
  );
};
