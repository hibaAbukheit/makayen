import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../providers/AuthProvider';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { FeedScreen } from '../../features/feed/screens/FeedScreen';
import { CreatePostScreen } from '../../features/feed/screens/CreatePostScreen';
import { CommentsScreen } from '../../features/feed/screens/CommentsScreen';
import { FeedProvider } from '../../features/feed/FeedProvider';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
  CreatePost: undefined;
  Comments: { itemId: string; itemTitle: string };
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { user } = useAuth();
  return (
    <FeedProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="App" component={FeedScreen} />
            <Stack.Screen name="CreatePost" component={CreatePostScreen} />
            <Stack.Screen name="Comments" component={CommentsScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </FeedProvider>
  );
};
