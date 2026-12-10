import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

declare global {
  interface Window {
    Pusher: typeof Pusher;
  }
}

if (typeof window !== 'undefined') {
  window.Pusher = Pusher;
}

const PUSHER_KEY = '01c02b56ace89f22c528'; // ⚠️ Vérifie que c'est bien ta vraie clé Pusher
const PUSHER_CLUSTER = 'eu';

/**
 * Configuration pour canal PUBLIC (sans authentification)
 */
export const createPublicEcho = (): Echo<'pusher'> => {
  const pusherClient = new Pusher(PUSHER_KEY, {
    cluster: PUSHER_CLUSTER,
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
  });

  return new Echo({
    broadcaster: 'pusher',
    client: pusherClient,
  });
};

/**
 * Configuration pour canal PRIVÉ (avec authentification)
 */
export const createPrivateEcho = (token: string): Echo<'pusher'> => {
  const pusherClient = new Pusher(PUSHER_KEY, {
    cluster: PUSHER_CLUSTER,
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
    authEndpoint: 'https://bois-decoration-production.up.railway.app/broadcasting/auth',
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
    },
  });

  return new Echo({
    broadcaster: 'pusher',
    client: pusherClient,
  });
};