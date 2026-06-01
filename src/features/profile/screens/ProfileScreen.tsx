import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { Screen } from '../../../shared/ui/Screen';
import { AppText } from '../../../shared/ui/AppText';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useFeed } from '../../feed/FeedProvider';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { changeLanguage } from '../../../shared/i18n';
import { useTranslation } from 'react-i18next';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const { items } = useFeed();
  const { theme, toggleTheme } = useAppTheme();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language === 'ar';
  const textAlign = isArabic ? 'right' : 'left';
  const writingDirection = isArabic ? 'rtl' : 'ltr';
  const rowDirection = isArabic ? 'row-reverse' : 'row';

  const myPosts = items.filter(
    item => item.author === (user?.name || user?.email || 'You'),
  );

  const currentLang = isArabic ? 'ar' : 'en';

  const handleLanguageToggle = () => {
    changeLanguage(currentLang === 'en' ? 'ar' : 'en');
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      Alert.alert(t('errors.unknown'), t('common.retry'));
    }
  };

  return (
    <Screen>
      <View
        style={[
          styles.headerCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={[styles.topRow, { flexDirection: rowDirection }]}>
          <View style={{ flex: 1 }}>
            <AppText style={[styles.name, { textAlign, writingDirection }]}>
              {user?.name || user?.email || 'User'}
            </AppText>
            {!!user?.email && (
              <AppText
                style={{ color: theme.colors.muted, textAlign, writingDirection }}
              >
                {user.email}
              </AppText>
            )}
          </View>

          <TouchableOpacity style={styles.gearButton}>
            <AppText>⚙️</AppText>
          </TouchableOpacity>
        </View>

        <AppText style={[styles.bio, { textAlign, writingDirection }]}>
          {t('profile.defaultBio')}
        </AppText>

        <TouchableOpacity
          style={[styles.editButton, { backgroundColor: theme.colors.primary }]}
        >
          <AppText style={{ color: '#111', fontWeight: '700' }}>
            {t('common.editProfile')}
          </AppText>
        </TouchableOpacity>

        <View style={[styles.settingsRow, { flexDirection: rowDirection }]}>
          <TouchableOpacity
            style={[styles.smallButton, { borderColor: theme.colors.border }]}
            onPress={handleLanguageToggle}
          >
            <AppText>{currentLang === 'en' ? 'AR' : 'EN'}</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.smallButton, { borderColor: theme.colors.border }]}
            onPress={toggleTheme}
          >
            <AppText>
              {theme.mode === 'light'
                ? t('common.darkMode')
                : t('common.lightMode')}
            </AppText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, { borderColor: theme.colors.border }]}
          onPress={handleLogout}
        >
          <AppText style={styles.logoutText}>{t('common.logout')}</AppText>
        </TouchableOpacity>
      </View>

      <AppText style={[styles.sectionTitle, { textAlign, writingDirection }]}>
        {t('feed.myPosts')}
      </AppText>

      <FlatList
        data={myPosts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.postCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Image source={{ uri: item.mediaUrl }} style={styles.postImage} />
            {!!item.description && (
              <AppText style={[styles.caption, { textAlign, writingDirection }]}>
                {item.description}
              </AppText>
            )}
          </View>
        )}
        ListEmptyComponent={
          <AppText style={{ textAlign, writingDirection }}>
            {t('feed.noPosts')}
          </AppText>
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  topRow: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  gearButton: {
    padding: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  bio: {
    marginTop: 12,
    marginBottom: 16,
  },
  editButton: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  settingsRow: {
    gap: 10,
    marginTop: 14,
  },
  smallButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  logoutButton: {
    marginTop: 14,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  logoutText: {
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  postCard: {
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#ddd',
  },
  caption: {
    padding: 12,
  },
});