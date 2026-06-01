import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Screen } from '../../../shared/ui/Screen';
import { AppText } from '../../../shared/ui/AppText';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useFeed } from '../FeedProvider';
import { launchImageLibrary, Asset } from 'react-native-image-picker';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';

export const CreatePostScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { theme } = useAppTheme();
  const { user } = useAuth();
  const { addItem } = useFeed();
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState<Asset | null>(null);

  const isArabic = i18n.language === 'ar';
  const textAlign = isArabic ? 'right' : 'left';
  const writingDirection = isArabic ? 'rtl' : 'ltr';

  const handlePickMedia = () => {
    launchImageLibrary(
      {
        mediaType: 'mixed',
        selectionLimit: 1,
      },
      response => {
        if (response.didCancel) return;
        if (response.errorMessage) {
          Alert.alert(t('errors.unknown'), response.errorMessage);
          return;
        }
        const asset = response.assets && response.assets[0];
        if (asset) {
          setMedia(asset);
        }
      },
    );
  };

  const handlePost = () => {
    if (!media?.uri) {
      Alert.alert(
        t('feed.missingMediaTitle'),
        t('feed.missingMediaMessage'),
      );
      return;
    }

    const mediaType = media.type?.startsWith('video') ? 'video' : 'image';

    addItem({
      author: user?.name || user?.email || 'You',
      title: caption || t('feed.createPostTitle'),
      description: caption,
      mediaType,
      mediaUrl: media.uri,
    });

    setCaption('');
    setMedia(null);
    Alert.alert(t('feed.postedTitle'), t('feed.postedMessage'));
  };

  return (
    <Screen>
      <View style={styles.container}>
        <AppText style={[styles.label, { textAlign, writingDirection }]}>
          {t('feed.createPostTitle')}
        </AppText>

        <TextInput
          style={[
            styles.input,
            {
              color: theme.colors.text,
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.card,
              textAlign,
              writingDirection,
            },
          ]}
          placeholder={t('feed.writeCaption')}
          placeholderTextColor={theme.colors.muted}
          value={caption}
          onChangeText={setCaption}
          multiline
        />

        <TouchableOpacity
          onPress={handlePickMedia}
          style={[
            styles.button,
            {
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.card,
            },
          ]}
        >
          <AppText style={{ writingDirection }}>
            {media ? t('feed.changeMedia') : t('feed.pickMedia')}
          </AppText>
        </TouchableOpacity>

        {media?.uri && (
          <Image source={{ uri: media.uri }} style={styles.preview} />
        )}

        <TouchableOpacity
          onPress={handlePost}
          style={[
            styles.button,
            styles.postButton,
            {
              backgroundColor: theme.colors.primary,
              borderColor: theme.colors.primary,
            },
          ]}
        >
          <AppText style={{ color: '#111111', fontWeight: '700' }}>
            {t('feed.post')}
          </AppText>
        </TouchableOpacity>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  input: {
    minHeight: 80,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 12,
  },
  postButton: {},
  preview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
});