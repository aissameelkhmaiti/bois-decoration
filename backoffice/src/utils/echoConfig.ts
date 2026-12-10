import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Rendre Pusher disponible globalement pour Laravel Echo
declare global {
  interface Window {
    Pusher: typeof Pusher;
  }
}

if (typeof window !== 'undefined') {
  window.Pusher = Pusher;
}
(globalThis as any).Pusher = Pusher;

/**
 * Configuration pour canal PUBLIC (sans authentification)
 */
export const createPublicEcho = (): Echo<any> => {
  return new Echo({
    broadcaster: 'pusher',
    client: Pusher,
    key: '01c02b56ace89f22c528',
    cluster: 'eu',
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
  });
};

/**
 * Configuration pour canal PRIVÉ (avec authentification)
 */
export const createPrivateEcho = (token: string): Echo<any> => {
  return new Echo({
    broadcaster: 'pusher',
    client: Pusher,
    key: '01c02b56ace89f22c528',
    cluster: 'eu',
    forceTLS: true,
    authEndpoint: 'https://bois-decoration-production.up.railway.app/broadcasting/auth',
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
    },
    enabledTransports: ['ws', 'wss'],
  });
};

/**
 * Types pour les notifications
 */
export interface NotificationData {
  title: string;
  message: string;
  type: string;
  timestamp?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  time: string;
  type: string;
}

/**
 * Couleurs par type de notification
 */
export const NOTIFICATION_COLORS: Record<string, string> = {
  contact: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#A66D3B',
};

export const getNotificationColor = (type: string): string => {
  return NOTIFICATION_COLORS[type] || NOTIFICATION_COLORS.info;
};