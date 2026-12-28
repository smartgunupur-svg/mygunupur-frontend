import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NexTechFooterProps {
  className?: string;
}

const NexTechFooter: React.FC<NexTechFooterProps> = ({ className = '' }) => {
  return (
    <div
      className={`w-full flex justify-center items-center pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] ${className}`}
    >
      <a
        href="https://www.nextechinfo.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Powered by NexTech"
        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 text-xs leading-none"
      >
        <img
          src="/nextech-favicon.png"
          alt=""
          width={18}
          height={18}
          aria-hidden="true"
          className="w-[18px] h-[18px] rounded-sm object-contain shrink-0"
        />
        <span className="text-slate-500 dark:text-slate-400 font-medium">
          Powered by{' '}
          <strong className="font-bold text-slate-900 dark:text-white tracking-tight">
            NexTech
          </strong>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
        />
      </a>
    </div>
  );
};

export default NexTechFooter;
