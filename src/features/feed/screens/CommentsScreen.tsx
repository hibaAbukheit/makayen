import React, { useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Screen } from '../../../shared/ui/Screen';
import { AppText } from '../../../shared/ui/AppText';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useFeed } from '../FeedProvider';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { useDirection } from '../../../shared/i18n/direction';

type RootStackParamList = {
  Comments: {
    itemId: string;
    itemTitle: string;
  };
};

type CommentsRouteProp = RouteProp<RootStackParamList, 'Comments'>;

export const CommentsScreen: React.FC = () => {
  const { t } = useTranslation();
  const { theme } = useAppTheme();
  const { user } = useAuth();
  const { getCommentsForItem, addComment } = useFeed();
  const route = useRoute<CommentsRouteProp>();
  const { itemId, itemTitle } = route.params;
  const { textAlign, writingDirection, rowDirection } = useDirection();

  const [text, setText] = useState('');
  const comments = getCommentsForItem(itemId);

  const handleAddComment = () => {
    if (!text.trim()) return;

    if (user?.provider === 'guest') {
      Alert.alert(t('errors.guestNotAllowed'));
      return;
    }

    addComment(itemId, user?.name || user?.email || 'You', text.trim());
    setText('');
  };

  return (
    <Screen>
      <View style={styles.container}>
        <AppText style={[styles.title, { textAlign, writingDirection }]}>
          {itemTitle}
        </AppText>

        <FlatList
          data={comments}
          keyExtractor={c => c.id}
          renderItem={({ item }) => (
            <View style={[styles.commentRow, { borderBottomColor: theme.colors.border }]}>
              <AppText style={[styles.commentAuthor, { textAlign, writingDirection }]}>
                {item.author}
              </AppText>
              <AppText style={{ textAlign, writingDirection }}>
                {item.text}
              </AppText>
            </View>
          )}
          ListEmptyComponent={
            <AppText style={{ marginTop: 8, textAlign, writingDirection }}>
              {t('feed.noComments')}
            </AppText>
          }
        />

        <View style={[styles.inputRow, { flexDirection: rowDirection }]}>
          <TextInput
            style={[
              styles.input,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                textAlign,
                writingDirection,
              },
            ]}
            placeholder={t('comments.writeComment')}
            placeholderTextColor={theme.colors.muted}
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity
            onPress={handleAddComment}
            style={[styles.sendButton, { backgroundColor: theme.colors.primary }]}
          >
            <AppText style={{ color: '#111111', fontWeight: '700' }}>
              {t('comments.send')}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  commentRow: {
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  commentAuthor: {
    fontWeight: '600',
  },
  inputRow: {
    marginTop: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    minHeight: 44,
    marginEnd: 8,
  },
  sendButton: {
    paddingHorizontal: 12,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 8,
  },
});