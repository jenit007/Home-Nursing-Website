import React from 'react';
import { Download } from 'lucide-react';

const ExportButton = ({ data }) => {
  const handleExport = () => {
    if (!data || data.length === 0) {
      alert('No data available to export.');
      return;
    }

    const headers = [
      'Request ID',
      'Patient',
      'Service',
      'Status',
      'Start Date',
      'Duration',
      'Created Date'
    ];

    const getDuration = (req) => {
      if (!req.schedule) return '';
      return req.schedule.duration === 'Other'
        ? `${req.schedule.customHours || 0} Hours`
        : req.schedule.duration || '';
    };

    const formatDate = (dateStr) => {
      if (!dateStr) return '';
      try {
        return new Date(dateStr).toISOString().split('T')[0];
      } catch (e) {
        return dateStr;
      }
    };

    const rows = data.map((req) => [
      req.requestId || '',
      req.patientInfo?.fullName || '',
      req.selectedService || '',
      req.status || '',
      req.schedule?.startDate || '',
      getDuration(req),
      formatDate(req.createdAt)
    ]);

    // Construct CSV content with escaping
    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        row
          .map((val) => {
            const escaped = String(val).replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(',')
      )
    ].join('\n');

    // Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'home-nursing-report.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="inline-flex items-center justify-center space-x-2 px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border border-transparent hover:border-transparent"
    >
      <Download className="h-4 w-4 text-white" />
      <span>Export Report</span>
    </button>
  );
};

export default ExportButton;
