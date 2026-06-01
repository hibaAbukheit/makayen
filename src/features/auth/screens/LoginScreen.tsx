import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Screen } from '../../../shared/ui/Screen';
import { AppText } from '../../../shared/ui/AppText';
import { AppButton } from '../../../shared/ui/AppButton';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';

export const LoginScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const {
    loginAsGuest,
    loginWithGoogle,
    loginWithApple,
    loginWithEmail,
    signUpWithEmail,
  } = useAuth();
  const { theme } = useAppTheme();

  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);

  const isArabic = i18n.language === 'ar';
  const textAlign = isArabic ? 'right' : 'left';
  const writingDirection = isArabic ? 'rtl' : 'ltr';
  const rowDirection = isArabic ? 'row-reverse' : 'row';

  const handleGuest = () => {
    setErrorKey(null);
    setLoading(true);
    setTimeout(() => {
      loginAsGuest();
      setLoading(false);
    }, 300);
  };

  const handleGoogle = async () => {
    setErrorKey(null);
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch {
      setErrorKey('errors.loginFailed');
      Alert.alert(t('errors.unknown'), 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleApple = async () => {
    setErrorKey(null);
    setLoading(true);
    try {
      await loginWithApple();
    } catch {
      setErrorKey('errors.loginFailed');
      Alert.alert(t('errors.unknown'), 'Apple sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async () => {
    setErrorKey(null);

    if (!email.trim() || !password.trim()) {
      Alert.alert(t('errors.unknown'), 'Email and password are required.');
      return;
    }

    if (isSignup && !name.trim()) {
      Alert.alert(t('login.missingNameTitle'), t('login.missingNameMessage'));
      return;
    }

    setLoading(true);
    try {
      if (isSignup) {
        await signUpWithEmail(name.trim(), email.trim(), password);
        Alert.alert(t('feed.postedTitle'), 'Account created successfully.');
      } else {
        await loginWithEmail(email.trim(), password);
      }
    } catch (error: any) {
      console.log('AUTH ERROR', error?.code, error?.message);

      if (error?.code === 'auth/user-not-found') {
        Alert.alert('Login failed', 'No account found for this email.');
      } else if (error?.code === 'auth/wrong-password') {
        Alert.alert('Login failed', 'Wrong password.');
      } else if (error?.code === 'auth/invalid-email') {
        Alert.alert('Login failed', 'Invalid email format.');
      } else if (error?.code === 'auth/too-many-requests') {
        Alert.alert('Login failed', 'Too many attempts. Try again later.');
      } else if (error?.code === 'auth/email-already-in-use') {
        Alert.alert('Sign up failed', 'Email is already in use.');
      } else if (error?.code === 'auth/weak-password') {
        Alert.alert('Sign up failed', 'Password is too weak.');
      } else {
        Alert.alert('Auth error', error?.message || 'Unknown auth error.');
      }

      setErrorKey('errors.loginFailed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen loading={loading} errorKey={errorKey}>
      <View style={styles.container}>
        <AppText style={[styles.title, { textAlign, writingDirection }]}>
          {isSignup ? t('login.createAccount') : t('login.welcomeBack')}
        </AppText>

        <AppText
          style={[
            styles.subtitle,
            { color: theme.colors.muted, textAlign, writingDirection },
          ]}
        >
          {isSignup ? t('login.signupSubtitle') : t('login.loginSubtitle')}
        </AppText>

        <View style={styles.form}>
          {isSignup && (
            <>
              <AppText style={[styles.label, { textAlign, writingDirection }]}>
                {t('common.name')}
              </AppText>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder={t('login.enterName')}
                placeholderTextColor={theme.colors.muted}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.card,
                    borderColor: theme.colors.border,
                    color: theme.colors.text,
                    textAlign,
                    writingDirection,
                  },
                ]}
              />
            </>
          )}

          <AppText style={[styles.label, { textAlign, writingDirection }]}>
            {t('common.email')}
          </AppText>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t('login.enterEmail')}
            placeholderTextColor={theme.colors.muted}
            autoCapitalize="none"
            keyboardType="email-address"
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                color: theme.colors.text,
                textAlign,
                writingDirection,
              },
            ]}
          />

          <AppText style={[styles.label, { textAlign, writingDirection }]}>
            {t('common.password')}
          </AppText>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={t('login.enterPassword')}
            placeholderTextColor={theme.colors.muted}
            secureTextEntry
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                color: theme.colors.text,
                textAlign,
                writingDirection,
              },
            ]}
          />

          {!isSignup && (
            <View style={[styles.row, { flexDirection: rowDirection }]}>
              <TouchableOpacity
                style={[styles.checkRow, { flexDirection: rowDirection }]}
                onPress={() => setKeepLoggedIn(prev => !prev)}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      borderColor: theme.colors.primary,
                      backgroundColor: keepLoggedIn
                        ? theme.colors.primary
                        : 'transparent',
                    },
                  ]}
                />
                <AppText style={{ writingDirection }}>
                  {t('login.keepLoggedIn')}
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity>
                <AppText
                  style={{
                    color: theme.colors.primary,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {t('login.forgotPassword')}
                </AppText>
              </TouchableOpacity>
            </View>
          )}

          <AppButton
            label={isSignup ? t('login.signUp') : t('login.login')}
            onPress={handleEmailAuth}
          />

          <AppButton
            label={t('login.guest')}
            onPress={handleGuest}
            style={{
              backgroundColor: theme.colors.card,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
            textColor={theme.colors.text}
          />
        </View>

        <View style={styles.socialSection}>
          <AppText style={[styles.orText, { color: theme.colors.muted }]}>
            {t('login.orContinueWith')}
          </AppText>

          <AppButton label={t('login.google')} onPress={handleGoogle} />

          {Platform.OS === 'ios' && (
            <AppButton label={t('login.apple')} onPress={handleApple} />
          )}
        </View>

        <TouchableOpacity
          style={styles.bottomLink}
          onPress={() => setIsSignup(prev => !prev)}
        >
          <AppText style={{ textAlign: 'center', writingDirection }}>
            {isSignup
              ? t('login.alreadyHaveAccount')
              : t('login.dontHaveAccount')}{' '}
            <AppText style={{ color: theme.colors.primary, fontWeight: '700' }}>
              {isSignup ? t('login.login') : t('login.signUp')}
            </AppText>
          </AppText>
        </TouchableOpacity>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 24,
  },
  form: {
    gap: 10,
  },
  label: {
    fontWeight: '600',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  row: {
    marginTop: 8,
    marginBottom: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkRow: {
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderRadius: 4,
  },
  socialSection: {
    marginTop: 24,
    gap: 10,
  },
  orText: {
    textAlign: 'center',
    marginBottom: 4,
  },
  bottomLink: {
    marginTop: 24,
    alignItems: 'center',
  },
});