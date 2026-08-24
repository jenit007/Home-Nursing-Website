import React from 'react';
import { Check } from 'lucide-react';

const CheckboxGroup = ({ options, selectedValues = [], onChange, gridCols = "grid-cols-1 sm:grid-cols-2" }) => {
  const handleToggle = (option) => {
    let updated;
    if (selectedValues.includes(option)) {
      updated = selectedValues.filter(val => val !== option);
    } else {
      updated = [...selectedValues, option];
    }
    onChange(updated);
  };

  return (
    <div className={`grid gap-3 ${gridCols}`}>
      {options.map((option) => {
        const isChecked = selectedValues.includes(option);
        return (
          <button
            key={option}
            type="button"
            onClick={() => handleToggle(option)}
            className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer focus:outline-hidden ${
              isChecked
                ? 'bg-teal-50/70 border-teal-500 text-teal-950 font-bold shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
            }`}
          >
            <span className="text-xs">{option}</span>
            <div
              className={`h-4.5 w-4.5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                isChecked
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default CheckboxGroup;
