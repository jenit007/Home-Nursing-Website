import React, { useState, useRef } from 'react';
import { FileText, Upload, Trash2, AlertCircle } from 'lucide-react';
import { documentCategories } from '../data/requestData';

const FileUpload = ({ files = [], onChange }) => {
  const [selectedCategory, setSelectedCategory] = useState(documentCategories[0]);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError('');
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    const file = selectedFiles[0];
    const extension = file.name.split('.').pop().toLowerCase();
    const allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png'];

    if (!allowedExtensions.includes(extension)) {
      setError('Only PDF, JPG, and PNG files are supported.');
      return;
    }

    // Create a demo file object
    const newFile = {
      id: Math.random().toString(36).substring(2, 9),
      name: file.name,
      type: selectedCategory,
      size: (file.size / 1024).toFixed(1) + ' KB',
    };

    onChange([...files, newFile]);

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (id) => {
    onChange(files.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Selector & Upload trigger */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category Dropdown */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
            Document Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
          >
            {documentCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* File Trigger */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
            Choose File (PDF/JPG/PNG)
          </label>
          <div className="relative">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              id="file-upload-input"
            />
            <label
              htmlFor="file-upload-input"
              className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 border border-dashed border-slate-300 hover:border-teal-400 bg-slate-50/50 hover:bg-teal-50/20 text-slate-600 hover:text-teal-900 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <Upload className="h-4 w-4 stroke-[2.2]" />
              <span>Browse File</span>
            </label>
          </div>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1.5 bg-rose-50/50 border border-rose-100 rounded-lg p-2.5">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
          <span>{error}</span>
        </p>
      )}

      {/* Note message */}
      <div className="bg-amber-50/40 border border-amber-100/60 rounded-xl p-3.5 flex items-start space-x-2.5">
        <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 leading-relaxed font-medium">
          <strong>Note:</strong> Only upload documents relevant to the requested care (e.g. recent prescriptions or hospital discharge summaries). Maximum size 5MB.
        </p>
      </div>

      {/* Selected files list */}
      {files.length > 0 ? (
        <div className="space-y-2 pt-2">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
            Attached Documents ({files.length})
          </h4>
          <div className="border border-slate-100 rounded-xl divide-y divide-slate-100 overflow-hidden bg-white">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 text-xs hover:bg-slate-50/40 transition-colors"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="bg-teal-50 text-teal-700 p-2 rounded-lg shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-800 truncate" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {file.type} • {file.size}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(file.id)}
                  className="text-slate-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete document"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center p-6 border border-slate-100 rounded-xl bg-slate-50/50">
          <p className="text-xs text-slate-400 font-medium">No medical documents uploaded yet.</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
