import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

if (import.meta.env.VITE_PUSHER_APP_KEY) {
    window.Pusher = Pusher;

    const pusherClient = new Pusher(import.meta.env.VITE_PUSHER_APP_KEY, {
        cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER ?? 'mt1',
        forceTLS: true,
        ...(import.meta.env.VITE_PUSHER_HOST
            ? {
                  wsHost: import.meta.env.VITE_PUSHER_HOST,
                  wsPort: Number(import.meta.env.VITE_PUSHER_PORT ?? 80),
                  wssPort: Number(import.meta.env.VITE_PUSHER_PORT ?? 443),
                  enabledTransports: ['ws', 'wss'],
              }
            : {}),
    });

    window.Echo = new Echo({
        broadcaster: 'pusher',
        client: pusherClient,
    });
}