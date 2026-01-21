import React from 'react';
import { SOSButton } from '../components/SOSButton';
import { LocationCard } from '../components/LocationCard';
import { QuickActions } from '../components/QuickActions';

export const Home = () => {
  return (
    <div className="p-4 space-y-6 pb-24">
      <section>
        <SOSButton />
      </section>

      <section>
        <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3 px-1">
          Emergency Services
        </h2>
        <QuickActions />
      </section>

      <section>
        <LocationCard />
      </section>
    </div>
  );
};
