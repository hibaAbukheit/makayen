import React from 'react';
import { Text, TextProps } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';
import { useTranslation } from 'react-i18next';

export const AppText: React.FC<TextProps> = ({ style, children, ...rest }) => {
  const { theme } = useAppTheme();
  const { i18n } = useTranslation();

  const isArabic = i18n.language === 'ar';

  return (
    <Text
      style={[
        {
          color: theme.colors.text,
          fontSize: 16,
          textAlign: isArabic ? 'right' : 'left',
          writingDirection: isArabic ? 'rtl' : 'ltr',
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};