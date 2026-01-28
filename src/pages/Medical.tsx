import React from 'react';
import { Activity, Heart, AlertCircle, Droplet } from 'lucide-react';

export const Medical = () => {
  return (
    <div className="p-4 pb-24">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">Medical ID</h1>
      
      <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl p-4 mb-6 flex gap-3">
        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-red-900 dark:text-red-200">Emergency Access</h3>
          <p className="text-sm text-red-700 dark:text-red-300 mt-1">
            This information is accessible from your lock screen to first responders.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <User className="w-4 h-4 text-blue-500" />
              Personal Info
            </h3>
          </div>
          <div className="p-4 grid grid-cols-2 gap-4">
            <div>
              <span className="text-xs text-zinc-500 block">Name</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">Gopi Pikachu</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">Date of Birth</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">Dec 12 2004</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">Weight</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">52 kg</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">Height</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">167 cm</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <Droplet className="w-4 h-4 text-red-500" />
              Blood Type
            </h3>
          </div>
          <div className="p-4">
            <span className="text-3xl font-bold text-zinc-900 dark:text-white">B+</span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-500" />
              Allergies & Reactions
            </h3>
          </div>
          <div className="p-4">
            <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-1">
              <li>Penicillin (Severe)</li>
              <li>Peanuts (Mild)</li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <Heart className="w-4 h-4 text-pink-500" />
              Medical Conditions
            </h3>
          </div>
          <div className="p-4">
            <p className="text-zinc-700 dark:text-zinc-300">Heart Attack (Carries Inhaler)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

import { User } from 'lucide-react';
