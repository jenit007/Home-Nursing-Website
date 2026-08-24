import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Calendar, Plus } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import RequestCard from '../../components/RequestCard';

const UserRequests = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // Read from localStorage
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Filter requests matching the logged-in user's email
        const userEmail = user?.email || 'user@example.com';
        const filtered = parsed.filter(req => req.userEmail === userEmail);
        setRequests(filtered);
      } catch (e) {
        console.error('Error parsing requests', e);
      }
    }
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Requests</h2>
          <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
            Track and manage your home care service requests.
          </p>
        </div>
        {requests.length > 0 && (
          <button
            onClick={() => navigate('/user/services')}
            className="inline-flex items-center space-x-1.5 px-4.5 py-2.5 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 transition-all shadow-xs cursor-pointer self-start"
          >
            <Plus className="h-4 w-4 stroke-[3]" />
            <span>New Request</span>
          </button>
        )}
      </div>

      {/* Requests Listing or Empty State */}
      {requests.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((req) => (
            <RequestCard key={req.requestId} request={req} />
          ))}
        </div>
      ) : (
        <div className="py-6">
          <EmptyState
            title="No service requests yet."
            description="Track and manage your home care service requests by submitting an application."
            icon={Calendar}
            actionText="Explore Services"
            onActionClick={() => navigate('/user/services')}
          />
        </div>
      )}
    </div>
  );
};

export default UserRequests;
