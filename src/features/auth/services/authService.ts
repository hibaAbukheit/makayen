import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Platform } from 'react-native';
import { AuthUser } from '../types';
import appleAuth, {
  AppleRequestOperation,
  AppleRequestScope,
} from '@invertase/react-native-apple-authentication';

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId:
      '610596967741-k5f38raqtoqsdifrklkrjpe6teobrssr.apps.googleusercontent.com',
  });
};

export const signInWithEmailPassword = async (
  email: string,
  password: string,
): Promise<AuthUser> => {
  try {
    const result = await auth().signInWithEmailAndPassword(email.trim(), password);
    const user = result.user;

    return {
      id: user.uid,
      name: user.displayName || user.email || 'User',
      email: user.email || undefined,
      provider: 'email',
      avatarUrl: user.photoURL || undefined,
    };
  } catch (error: any) {
    console.log('signInWithEmailPassword error:', error?.code, error?.message);
    throw error;
  }
};

export const signUpWithEmailPassword = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthUser> => {
  try {
    const result = await auth().createUserWithEmailAndPassword(email.trim(), password);
    const user = result.user;

    await user.updateProfile({
      displayName: name.trim(),
    });

    return {
      id: user.uid,
      name: name.trim() || user.email || 'User',
      email: user.email || undefined,
      provider: 'email',
      avatarUrl: user.photoURL || undefined,
    };
  } catch (error: any) {
    console.log('signUpWithEmailPassword error:', error?.code, error?.message);
    throw error;
  }
};

export const signInWithGoogle = async (): Promise<AuthUser> => {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

  const response = await GoogleSignin.signIn();
  const anyResponse: any = response;
  const user = anyResponse.user || anyResponse.data || anyResponse;

  return {
    id: user.id,
    name: user.name ?? 'Google User',
    email: user.email ?? undefined,
    provider: 'google',
    avatarUrl: user.photo ?? undefined,
  };
};

export const signInWithApple = async (): Promise<AuthUser> => {
  if (Platform.OS !== 'ios') {
    throw new Error('APPLE_ONLY_ON_IOS');
  }

  const appleAuthRequestResponse = await appleAuth.performRequest({
    requestedOperation: AppleRequestOperation.LOGIN,
    requestedScopes: [AppleRequestScope.FULL_NAME, AppleRequestScope.EMAIL],
  });

  const { user, email, fullName, identityToken } = appleAuthRequestResponse;

  if (!identityToken) {
    throw new Error('NO_IDENTITY_TOKEN');
  }

  const displayName =
    `${fullName?.givenName ?? ''}${
      fullName?.familyName ? ` ${fullName.familyName}` : ''
    }`.trim();

  return {
    id: user,
    name: displayName || 'Apple User',
    email: email ?? undefined,
    provider: 'apple',
  };
};

export const logoutUser = async () => {
  try {
    await GoogleSignin.signOut();
  } catch {}

  try {
    await auth().signOut();
  } catch {}
};