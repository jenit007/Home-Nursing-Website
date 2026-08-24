import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Notebook, CalendarCheck, CheckCircle2 } from 'lucide-react';

const AssessmentCard = ({ assessment, currentStatus, onScheduleAssessment, onCompleteAssessment }) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (assessment) {
      setDate(assessment.date || '');
      setTime(assessment.time || '');
      setNotes(assessment.notes || '');
    }
  }, [assessment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time) {
      alert('Please select both a date and time for the assessment.');
      return;
    }
    onScheduleAssessment({ date, time, notes });
    setIsEditing(false);
  };

  const hasAssessment = !!assessment;
  const isCompleted = currentStatus === 'Home Assessment Completed' || 
                      currentStatus === 'assessment_completed';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3.5 border-b border-slate-100/40">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-50 text-indigo-700 p-2.5 rounded-xl">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Home Assessment</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Clinical environmental & patient evaluation
            </p>
          </div>
        </div>

        {isCompleted ? (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100/40">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Assessment Completed</span>
          </span>
        ) : hasAssessment ? (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-100/40">
            <CalendarCheck className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
            <span>Scheduled</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-50 text-slate-500 border border-slate-200">
            <span>Unscheduled</span>
          </span>
        )}
      </div>

      {/* Main Area */}
      {hasAssessment && !isEditing ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-slate-50 border border-slate-200/50 rounded-xl">
              <Calendar className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Assessment Date</span>
                <span className="text-slate-800 text-xs font-bold">{date}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-slate-50 border border-slate-200/50 rounded-xl">
              <Clock className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Assessment Time</span>
                <span className="text-slate-800 text-xs font-bold">{time}</span>
              </div>
            </div>
          </div>

          {notes && (
            <div className="p-3.5 bg-slate-50/50 border border-slate-200/40 rounded-xl space-y-1">
              <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold flex items-center space-x-1">
                <Notebook className="h-3.5 w-3.5 text-slate-400" />
                <span>Assessment Instructions & Notes</span>
              </span>
              <p className="text-slate-700 text-xs font-semibold leading-relaxed whitespace-pre-line">
                {notes}
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {!isCompleted && (
              <button
                onClick={onCompleteAssessment}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Mark as Completed</span>
              </button>
            )}
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <span>Reschedule Assessment</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                Assessment Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                Assessment Time *
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
              Assessment Notes / Instructions
            </label>
            <textarea
              placeholder="Provide nursing instructions, gate codes, parking notes, or goals for the assessor..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="flex gap-2 pt-1.5">
            <button
              type="submit"
              className="inline-flex items-center space-x-1.5 px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
            >
              <span>Schedule Assessment</span>
            </button>
            {hasAssessment && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};

export default AssessmentCard;
