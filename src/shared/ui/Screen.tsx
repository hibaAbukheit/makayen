import React, { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { AppButton } from './AppButton';

type Props = {
  children: ReactNode;
  loading?: boolean;
  errorKey?: string | null;
  onRetry?: () => void;
};

export const Screen: React.FC<Props> = ({
  children,
  loading,
  errorKey,
  onRetry,
}) => {
  const { t, i18n } = useTranslation();
  const { theme } = useAppTheme();

  const isArabic = i18n.language === 'ar';

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            direction: isArabic ? 'rtl' : 'ltr',
          },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (errorKey) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            direction: isArabic ? 'rtl' : 'ltr',
          },
        ]}
      >
        <View
          style={[
            styles.errorBox,
            { borderColor: theme.colors.error },
          ]}
        >
          <AppText style={{ color: theme.colors.error, marginBottom: 8 }}>
            {t(errorKey)}
          </AppText>
          {onRetry && (
            <AppButton
              label={t('common.retry')}
              onPress={onRetry}
            />
          )}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          direction: isArabic ? 'rtl' : 'ltr',
        },
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  errorBox: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
});