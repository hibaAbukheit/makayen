import React from 'react';
import {
  FlatList,
  Share,
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Screen } from '../../../shared/ui/Screen';
import { AppText } from '../../../shared/ui/AppText';
import { useTranslation } from 'react-i18next';
import { useFeed } from '../FeedProvider';
import { FeedItemCard } from '../components/FeedItemCard';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../app/navigation/RootNavigator';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const FeedScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const {
    items,
    loading,
    errorKey,
    setErrorKey,
    toggleLike,
    incrementShare,
    incrementRepost,
  } = useFeed();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useAppTheme();

  const isArabic = i18n.language === 'ar';
  const textAlign = isArabic ? 'right' : 'left';
  const rowDirection = isArabic ? 'row-reverse' : 'row';

  const handleRetry = () => {
    setErrorKey(null);
  };

  const handleShare = async (itemId: string, itemTitle: string) => {
    incrementShare(itemId);
    try {
      await Share.share({
        message: itemTitle,
      });
    } catch {}
  };

  return (
    <Screen loading={loading} errorKey={errorKey} onRetry={handleRetry}>
      <View style={[styles.headerRow, { flexDirection: rowDirection }]}>
        <AppText style={[styles.titleText, { textAlign }]}>
          {t('feed.title')}
        </AppText>

        <View style={[styles.headerActions, { flexDirection: rowDirection }]}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
            style={[
              styles.iconButton,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.card,
              },
            ]}
          >
            <AppText style={styles.iconText}>👤</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('CreatePost')}
            style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
          >
            <AppText style={styles.addButtonText}>+</AppText>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FeedItemCard
            item={item}
            onLike={() => toggleLike(item.id)}
            onComment={() =>
              navigation.navigate('Comments', {
                itemId: item.id,
                itemTitle: item.title,
              })
            }
            onShare={() => handleShare(item.id, item.title)}
            onRepost={() => incrementRepost(item.id)}
          />
        )}
        ListEmptyComponent={
          <AppText style={{ textAlign }}>{t('feed.noItems')}</AppText>
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleText: {
    fontSize: 22,
    fontWeight: '700',
  },
  headerActions: {
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
});