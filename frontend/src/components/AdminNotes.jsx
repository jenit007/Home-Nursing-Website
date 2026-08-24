import React, { useState, useEffect } from 'react';
import { Notebook, Lock, Save, Check } from 'lucide-react';

const AdminNotes = ({ notes, onSaveNotes }) => {
  const [text, setText] = useState(notes || '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setText(notes || '');
  }, [notes]);

  const handleSave = () => {
    onSaveNotes(text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100/40">
        <div className="flex items-center space-x-3">
          <div className="bg-slate-100 text-slate-600 p-2.5 rounded-xl">
            <Notebook className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Admin Notes</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Internal comments & observations
            </p>
          </div>
        </div>
        
        {/* Private Banner Badge */}
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[9px] font-black bg-slate-900 text-slate-400 uppercase tracking-wider border border-slate-800">
          <Lock className="h-3 w-3" />
          <span>Internal Only</span>
        </span>
      </div>

      {/* Editor Textarea */}
      <div className="space-y-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type private administrative notes here..."
          rows={5}
          className="w-full bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl p-3 text-xs font-semibold text-slate-700 focus:outline-hidden transition-all"
        />

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-slate-400 font-bold leading-normal">
            Private details visible to management only. Under no conditions is this shown to user layouts.
          </p>
          <button
            onClick={handleSave}
            className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none ${
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Notes Saved</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Notes</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminNotes;
