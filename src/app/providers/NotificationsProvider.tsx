import '@react-native-firebase/app';
import React, { useEffect, ReactNode } from 'react';
import messaging from '@react-native-firebase/messaging';
import { Platform, PermissionsAndroid } from 'react-native';

type Props = {
  children: ReactNode;
};
export const NotificationsProvider: React.FC<Props> = ({ children }) => {
  useEffect(() => {
    const init = async () => {
      console.log('Notifications init starting'); // <--- add this

      try {
        if (Platform.OS === 'android' && Platform.Version >= 33) {
          await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          );
        } else {
          await messaging().requestPermission();
        }

        const token = await messaging().getToken();
        if (!token) {
          console.log('No FCM token returned');
        } else {
          console.log('FCM token:', token);
        }

        console.log('FCM token:', token);

        const unsubscribe = messaging().onMessage(async remoteMessage => {
          console.log('Foreground message:', remoteMessage);
        });

        return unsubscribe;
      } catch (error) {
        console.log('Notifications init error:', error);
      }
    };

    const unsubscribePromise = init();

    return () => {
      Promise.resolve(unsubscribePromise)
        .then(unsubscribe => {
          if (typeof unsubscribe === 'function') {
            unsubscribe();
          }
        })
        .catch(() => {});
    };
  }, []);

  return <>{children}</>;
};
