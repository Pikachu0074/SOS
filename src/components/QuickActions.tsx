import React from 'react';
import { Phone, Shield, Flame, Stethoscope } from 'lucide-react';

const ActionButton = ({ icon: Icon, label, number, color }: { icon: any, label: string, number: string, color: string }) => (
  <a
    href={`tel:${number}`}
    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-transform active:scale-95 ${color}`}
  >
    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div className="text-center">
      <span className="block text-white font-bold text-sm">{label}</span>
      <span className="block text-white/80 text-xs font-medium">{number}</span>
    </div>
  </a>
);

export const QuickActions = () => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <ActionButton 
        icon={Shield} 
        label="Police" 
        number="100" 
        color="bg-blue-600 shadow-lg shadow-blue-600/20" 
      />
      <ActionButton 
        icon={Stethoscope} 
        label="Ambulance" 
        number="108" 
        color="bg-red-500 shadow-lg shadow-red-500/20" 
      />
      <ActionButton 
        icon={Flame} 
        label="Fire Dept" 
        number="113" 
        color="bg-orange-500 shadow-lg shadow-orange-500/20" 
      />
      <ActionButton 
        icon={Phone} 
        label="Helpline" 
        number="112" 
        color="bg-emerald-600 shadow-lg shadow-emerald-600/20" 
      />
    </div>
  );
};
