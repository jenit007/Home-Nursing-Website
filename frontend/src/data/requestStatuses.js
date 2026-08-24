export const requestStatuses = [
  {
    key: "submitted",
    label: "Request Submitted",
    description: "Your request has been received.",
    order: 1
  },
  {
    key: "under_review",
    label: "Under Review",
    description: "Our team is reviewing the information you provided.",
    order: 2
  },
  {
    key: "documents_required",
    label: "Documents Required",
    description: "Additional information or documents may be required.",
    order: 3
  },
  {
    key: "assessment_scheduled",
    label: "Home Assessment Scheduled",
    description: "A home assessment has been scheduled.",
    order: 4
  },
  {
    key: "assessment_completed",
    label: "Home Assessment Completed",
    description: "The home assessment has been completed.",
    order: 5
  },
  {
    key: "under_approval",
    label: "Under Approval",
    description: "Your request is currently being reviewed for final approval.",
    order: 6
  },
  {
    key: "staff_matching",
    label: "Staff Matching",
    description: "Our team is identifying suitable care staff.",
    order: 7
  },
  {
    key: "staff_assigned",
    label: "Staff Assigned",
    description: "A caregiver/nurse has been assigned.",
    order: 8
  },
  {
    key: "service_scheduled",
    label: "Service Scheduled",
    description: "Your service start date has been confirmed.",
    order: 9
  },
  {
    key: "service_active",
    label: "Service Active",
    description: "Your home care service has started.",
    order: 10
  },
  {
    key: "service_completed",
    label: "Service Completed",
    description: "Your service has been completed.",
    order: 11
  },
  {
    key: "cancelled",
    label: "Request Cancelled",
    description: "This service request has been cancelled.",
    order: 12
  }
];

/**
 * Gets a status configuration object by checking the key or label.
 * Case-insensitive and handles trimmed text.
 */
export const getStatusConfig = (statusStr) => {
  if (!statusStr) return requestStatuses[0];
  const normalized = statusStr.toLowerCase().trim();
  
  // Try to match label or key
  const matched = requestStatuses.find(
    s => s.key.toLowerCase() === normalized || s.label.toLowerCase() === normalized
  );

  return matched || requestStatuses[0];
};
