import '@react-native-firebase/app';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import './src/shared/i18n';
import { ThemeProvider } from './src/shared/theme/ThemeProvider';
import { AuthProvider } from './src/app/providers/AuthProvider';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { NotificationsProvider } from './src/app/providers/NotificationsProvider';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationsProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </NotificationsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;