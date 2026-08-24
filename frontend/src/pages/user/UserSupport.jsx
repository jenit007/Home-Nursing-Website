import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { HelpCircle } from 'lucide-react';
import SupportCard from '../../components/SupportCard';
import ComplaintForm from '../../components/ComplaintForm';
import ComplaintList from '../../components/ComplaintList';
import EmergencyNotice from '../../components/EmergencyNotice';

const UserSupport = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);

  // Load complaints for current user
  const loadComplaints = () => {
    const saved = localStorage.getItem('homeNursingComplaints');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const filtered = parsed.filter(cmp => cmp.userEmail === user?.email);
        setComplaints(filtered);
      } catch (e) {
        console.error('Error parsing complaints in support page', e);
      }
    }
  };

  useEffect(() => {
    loadComplaints();
  }, [user]);

  const handleComplaintSubmitted = () => {
    loadComplaints();
  };

  const faqs = [
    {
      q: "How do I request a nursing service?",
      a: "Navigate to the Services tab, browse our available care services, and click 'Request Service' on the desired service package. Fill in the requirements form in the next steps."
    },
    {
      q: "Can I cancel or reschedule my requests?",
      a: "Yes. You can view all your active submissions under the 'My Requests' tab and contact our coordinator to amend schedule arrangements."
    },
    {
      q: "Are the caregivers certified?",
      a: "All home nursing personnel and caregivers on CareBahrain are fully trained, verified, and certified healthcare specialists."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Title & Subtitle */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Help & Support</h2>
        <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
          We're here to help with your home care service.
        </p>
      </div>

      {/* Support Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Call Support Card */}
        <SupportCard
          title="Call Us"
          description="Speak with our support team."
          iconName="Phone"
          buttonText="Call Support"
          href="tel:+97317000000"
        />

        {/* WhatsApp Support Card */}
        <SupportCard
          title="WhatsApp"
          description="Contact our support team through WhatsApp."
          iconName="MessageCircle"
          buttonText="Open WhatsApp"
          href="https://wa.me/97317000000"
        />

        {/* Email Support Card */}
        <SupportCard
          title="Email"
          description="Send us your questions or service concerns."
          iconName="Mail"
          buttonText="Email Support"
          href="mailto:support@carebahrain.bh"
        />

      </div>

      {/* Emergency Notice Info Section */}
      <EmergencyNotice />

      {/* Complaint Form & FAQs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
        
        {/* Left Form: Submit Complaint */}
        <div className="md:col-span-3">
          <ComplaintForm onSubmitSuccess={handleComplaintSubmitted} />
        </div>

        {/* Right Info: FAQs */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5 h-full">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight flex items-center space-x-2">
            <HelpCircle className="h-5 w-5 text-slate-400" />
            <span>Frequently Asked Questions</span>
          </h3>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-1 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <h4 className="text-xs font-bold text-slate-800 leading-tight">{faq.q}</h4>
                <p className="text-[11px] font-semibold text-slate-500 leading-relaxed mt-0.5">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* My Complaints Listing section */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
        <div>
          <h3 className="text-base font-bold text-slate-800 tracking-tight">My Complaints</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            Track the status of your submitted complaints and resolutions.
          </p>
        </div>

        <ComplaintList complaints={complaints} />
      </div>

    </div>
  );
};

export default UserSupport;
