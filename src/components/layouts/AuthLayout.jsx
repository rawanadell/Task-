import React from 'react';
import {
  LuCircleCheck,
  LuClipboardList,
  LuLayoutDashboard,
  LuTrendingUp,
} from 'react-icons/lu';

const FEATURE_ITEMS = [
  {
    icon: LuLayoutDashboard,
    title: 'Visual Dashboard',
    desc: 'Track all your tasks at a glance with charts and stats.',
  },
  {
    icon: LuClipboardList,
    title: 'Organised Checklists',
    desc: 'Break every task into steps and mark them off as you go.',
  },
  {
    icon: LuTrendingUp,
    title: 'Progress Tracking',
    desc: "See how far you've come and what still needs attention.",
  },
  {
    icon: LuCircleCheck,
    title: 'Stay On Schedule',
    desc: 'Due dates and priorities keep you focused and on time.',
  },
];

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-white dark:bg-[#0f1117] transition-colors">
      {/* ── Left: form panel ── */}
      <div className="flex flex-col w-full md:w-[55vw] min-h-screen px-8 sm:px-16 pt-10 pb-14 bg-white dark:bg-[#0f1117] transition-colors">
        {/* Logo / brand */}
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <LuCircleCheck className="text-white text-lg" />
          </div>
          <span className="text-[15px] font-semibold text-gray-800 dark:text-slate-100 tracking-tight">
            TaskFlow
          </span>
        </div>

        {/* Form content injected here */}
        <div className="flex-1 flex flex-col justify-center">{children}</div>
      </div>

      {/* ── Right: decorative panel ── */}
      <div className="hidden md:flex flex-col w-[45vw] min-h-screen bg-gradient-to-br from-[#1368EC] to-[#6B21A8] dark:from-[#0f2c6b] dark:to-[#3b1261] px-12 py-16 text-white justify-between overflow-hidden relative transition-colors">

        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-10 -left-16 w-56 h-56 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-0 w-40 h-40 rounded-full bg-white/5" />

        {/* Headline */}
        <div className="relative z-10">
          <h1 className="text-3xl font-bold leading-snug mb-3">
            Everything you need<br />to stay productive.
          </h1>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            Manage your tasks, track your progress, and never miss a deadline — all in one place.
          </p>
        </div>

        {/* Feature cards */}
        <div className="relative z-10 flex flex-col gap-4">
          {FEATURE_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10"
            >
              <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="text-white text-base" />
              </div>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-white/65 mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer quote */}
        <p className="relative z-10 text-xs text-white/40 mt-4">
          "A goal without a plan is just a wish."
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;