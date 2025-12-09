import React from 'react';
import {
  Stethoscope,
  FlaskConical,
  Pill,
  Users,
  ClipboardCheck,
  Settings2,
  FileText
} from 'lucide-react';

// --- Stat Data ---
const statData = [
  { title: "Inlinic Evaluation", value: 500, Icon: Stethoscope },
  { title: "Lab Tests", value: 246, Icon: FlaskConical },
  { title: "Diagnosis", value: 73427, Icon: ClipboardCheck },
  { title: "Medication", value: 2279, Icon: Pill },
  { title: "Management", value: 71, Icon: Settings2 },
  { title: "Users", value: 18, Icon: Users },
  { title: "Cases", value: 5, Icon: FileText },
];

// --- Single Card ---
const StatCard = ({ title, value, Icon }) => (
  <div
    className="
      group relative p-4 rounded-2xl h-full 
      bg-white dark:bg-slate-950
      border border-purple-100 dark:border-purple-900/30
      shadow-[0_8px_20px_rgba(168,85,247,0.15)]
      hover:shadow-[0_12px_40px_rgba(147,51,234,0.35)]
      transition-all duration-500
      hover:-translate-y-1
    "
  >
    {/* Gradient overlay (light) */}
    <div className="
      absolute inset-0 rounded-2xl pointer-events-none 
      bg-gradient-to-br from-purple-50/50 to-white/10 
      dark:from-purple-900/10 dark:to-transparent
      opacity-0 group-hover:opacity-100 transition-opacity duration-500
    "></div>

    <div className="relative z-10">
      {/* Number + Icon */}
      <div className="flex justify-between items-start mb-4">
        <div className="font-extrabold text-4xl text-cyan-600 dark:text-secondary leading-tight">
          {value.toLocaleString()}
        </div>

        <div
          className="
            p-2 rounded-xl 
            bg-cyan-600  text-white
            shadow-md
            group-hover:scale-110 transition-transform duration-500
          "
        >
          <Icon size={26} />
        </div>
      </div>

      {/* Title */}
      <div className="
        text-slate-600 dark:text-slate-300 
        text-sm tracking-wide opacity-90
      ">
        {title}
      </div>
    </div>
  </div>
);

// --- Grid Container ---
const TopStatsCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {statData.map((stat, i) => (
        <StatCard key={i} {...stat} />
      ))}
    </div>
  );
};

export default TopStatsCard;
