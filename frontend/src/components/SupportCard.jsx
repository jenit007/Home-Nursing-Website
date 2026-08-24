import React from 'react';
import * as LucideIcons from 'lucide-react';

const SupportCard = ({ title, description, iconName, buttonText, onClick, href }) => {
  const Icon = LucideIcons[iconName] || LucideIcons.HelpCircle;

  const buttonProps = href
    ? { as: 'a', href }
    : { as: 'button', onClick };

  const RenderedButton = href ? (
    <a
      href={href}
      className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-3xs cursor-pointer w-full text-center"
    >
      <span>{buttonText}</span>
    </a>
  ) : (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-3xs cursor-pointer w-full"
    >
      <span>{buttonText}</span>
    </button>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between items-center text-center space-y-4">
      <div className="space-y-3 flex flex-col items-center">
        {/* Icon container */}
        <div className="bg-teal-50 text-teal-700 p-3 rounded-2xl border border-teal-100 flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5 stroke-[2.5]" />
        </div>

        {/* Content */}
        <div className="space-y-1">
          <h3 className="text-sm md:text-base font-bold text-slate-800 tracking-tight">{title}</h3>
          <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-[200px]">
            {description}
          </p>
        </div>
      </div>

      {/* Action Button */}
      <div className="w-full pt-1">
        {RenderedButton}
      </div>
    </div>
  );
};

export default SupportCard;
