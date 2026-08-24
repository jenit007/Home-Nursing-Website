/**
 * Local Notification Service
 * Stores and manages demo notifications in localStorage.
 * Handles deduplication and cross-tab synchronization.
 */

const STORAGE_KEY = 'homeNursingNotifications';

// Helper to generate a unique random ID
const generateId = () => `notif-${Math.floor(100000 + Math.random() * 900000)}`;

/**
 * Creates a notification if it doesn't already exist.
 * Uses a combination of recipientRole, requestId, and title (or custom dedupeKey) for deduplication.
 */
export const createNotification = ({ recipientRole, requestId, title, message, type = 'info', dedupeKey }) => {
  if (!recipientRole || (recipientRole !== 'user' && recipientRole !== 'admin')) {
    console.error('Invalid recipient role. Must be "user" or "admin".');
    return null;
  }

  // Load all notifications
  const notifications = getNotifications();

  // Deduplication check: status notifications should not be recreated.
  // We use the custom dedupeKey if provided, or default to recipientRole + requestId + title.
  const checkKey = dedupeKey || `${recipientRole}_${requestId}_${title}`;
  
  const isDuplicate = notifications.some(notif => {
    const existingKey = notif.dedupeKey || `${notif.recipientRole}_${notif.requestId}_${notif.title}`;
    return existingKey === checkKey;
  });

  if (isDuplicate) {
    console.log(`[Notification Service] Duplicate prevented: ${checkKey}`);
    return null;
  }

  const newNotification = {
    id: generateId(),
    recipientRole,
    requestId,
    title,
    message,
    type,
    createdAt: new Date().toISOString(),
    read: false,
    dedupeKey: checkKey
  };

  notifications.unshift(newNotification);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));

  // Trigger storage event to notify other components/tabs
  window.dispatchEvent(new Event('storage'));

  return newNotification;
};

/**
 * Retrieves notifications, optionally filtered by role.
 */
export const getNotifications = (role) => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const parsed = data ? JSON.parse(data) : [];
    
    if (role) {
      return parsed.filter(n => n.recipientRole === role);
    }
    return parsed;
  } catch (e) {
    console.error('Failed to parse notifications from localStorage', e);
    return [];
  }
};

/**
 * Marks a specific notification as read.
 */
export const markNotificationAsRead = (id) => {
  try {
    const notifications = getNotifications();
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      notifications[index].read = true;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
      window.dispatchEvent(new Event('storage'));
      return true;
    }
    return false;
  } catch (e) {
    console.error('Failed to mark notification as read', e);
    return false;
  }
};

/**
 * Marks all notifications belonging to a specific role as read.
 */
export const markAllNotificationsAsRead = (role) => {
  try {
    const notifications = getNotifications();
    const updated = notifications.map(notif => {
      if (!role || notif.recipientRole === role) {
        return { ...notif, read: true };
      }
      return notif;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return true;
  } catch (e) {
    console.error('Failed to mark all notifications as read', e);
    return false;
  }
};

/**
 * Gets the number of unread notifications for a specific role.
 */
export const getUnreadNotificationCount = (role) => {
  const list = getNotifications(role);
  return list.filter(n => !n.read).length;
};
