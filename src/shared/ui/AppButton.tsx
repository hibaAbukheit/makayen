import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';
import { useTranslation } from 'react-i18next';

type Props = {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  textColor?: string;
};

export const AppButton: React.FC<Props> = ({
  label,
  onPress,
  style,
  textColor,
}) => {
  const { theme } = useAppTheme();
  const { i18n } = useTranslation();

  const isArabic = i18n.language === 'ar';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor: theme.colors.primary },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: textColor || '#111111',
            textAlign: isArabic ? 'right' : 'left',
            writingDirection: isArabic ? 'rtl' : 'ltr',
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  label: {
    fontWeight: '700',
    fontSize: 16,
  },
});