import { useState, useEffect } from 'react';
import Echo from 'laravel-echo';

import {
  createPublicEcho,
  type NotificationData,
  type NotificationItem,
} from '../utils/echoConfig';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let echo: Echo<any> | null = null;

    try {
      const echoInstance = createPublicEcho();
      echo = echoInstance;

      const connection = echoInstance.connector?.pusher?.connection;

      if (connection) {
        connection.bind('connected', () => {
          console.log('✅ Pusher connecté avec succès');
          setIsConnected(true);
        });

        connection.bind('disconnected', () => {
          console.log('🔌 Pusher déconnecté');
          setIsConnected(false);
        });

        connection.bind('error', (err: any) => {
          console.error('❌ Erreur de connexion Pusher:', err);
          setIsConnected(false);
        });
      }

      const channel = echoInstance.channel('admin-notifications');

      channel
        .listen('.app.notification', (data: NotificationData) => {
          console.log('📩 Notification reçue:', data);

          const newNotif: NotificationItem = {
            id: Date.now(),
            title: data.title,
            message: data.message,
            type: data.type || 'info',
            time: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          };

          setNotifications((prev) => [newNotif, ...prev]);
          setUnreadCount((prev) => prev + 1);
        })
        .error((error: any) => {
          console.error('❌ Erreur sur le canal:', error);
        });

      channel.subscribed(() => {
        console.log('✅ Souscription au canal admin-notifications réussie');
      });
    } catch (error) {
      console.error("❌ Erreur lors de l'initialisation d'Echo:", error);
      setIsConnected(false);
    }

    return () => {
      if (echo !== null) {
        try {
          echo.leave('admin-notifications');
          echo.disconnect();
          setIsConnected(false);
        } catch (error) {
          console.error('⚠️ Erreur lors de la déconnexion:', error);
        }
      }
    };
  }, []);

  const clearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const markAsRead = () => {
    setUnreadCount(0);
  };

  return {
    notifications,
    unreadCount,
    isConnected,
    clearNotifications,
    markAsRead,
  };
};