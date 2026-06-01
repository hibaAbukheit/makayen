import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager, Platform } from 'react-native';
import en from './locales/en.json';
import ar from './locales/ar.json';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export const isArabicLanguage = (lng?: string) => (lng || i18n.language) === 'ar';

export const getDirectionStyles = (lng?: string) => {
  const isArabic = isArabicLanguage(lng);
  return {
    isArabic,
    isRTL: isArabic,
    textAlign: isArabic ? 'right' as const : 'left' as const,
    writingDirection: isArabic ? 'rtl' as const : 'ltr' as const,
    rowDirection: isArabic ? 'row-reverse' as const : 'row' as const,
  };
};

export const changeLanguage = async (lng: 'en' | 'ar') => {
  await i18n.changeLanguage(lng);

  const shouldBeRTL = lng === 'ar';

  if (I18nManager.isRTL !== shouldBeRTL) {
    I18nManager.allowRTL(shouldBeRTL);
    I18nManager.forceRTL(shouldBeRTL);

    // IMPORTANT:
    // After changing between EN and AR, fully restart the app.
    // RTL/LTR changes usually do not apply correctly without restart.
  }
};

export default i18n;