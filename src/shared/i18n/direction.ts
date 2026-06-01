import i18n from './index';

export const useDirection = () => {
  const isArabic = i18n.language === 'ar';

  return {
    isArabic,
    isRTL: isArabic,
    textAlign: isArabic ? 'right' as const : 'left' as const,
    writingDirection: isArabic ? 'rtl' as const : 'ltr' as const,
    rowDirection: isArabic ? 'row-reverse' as const : 'row' as const,
    start: isArabic ? 'right' : 'left',
    end: isArabic ? 'left' : 'right',
  };
};