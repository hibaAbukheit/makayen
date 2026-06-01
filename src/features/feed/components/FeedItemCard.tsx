import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FeedItem } from '../../../shared/types';
import { AppText } from '../../../shared/ui/AppText';
import { useTranslation } from 'react-i18next';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { useDirection } from '../../../shared/i18n/direction';

type Props = {
  item: FeedItem;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onRepost: () => void;
};

export const FeedItemCard: React.FC<Props> = ({
  item,
  onLike,
  onComment,
  onShare,
  onRepost,
}) => {
  const { t } = useTranslation();
  const { theme } = useAppTheme();
  const { textAlign, writingDirection, rowDirection, isArabic } = useDirection();

  const formattedDate = new Date(item.createdAt).toLocaleDateString(
    isArabic ? 'ar' : 'en',
  );

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <AppText style={[styles.author, { textAlign, writingDirection }]}>
        {item.author}
      </AppText>

      <Image source={{ uri: item.mediaUrl }} style={styles.media} />

      <View style={[styles.actionsRow, { flexDirection: rowDirection }]}>
        <TouchableOpacity onPress={onLike} style={styles.actionButton}>
          <AppText style={[styles.actionText, { textAlign, writingDirection }]}>
            {t('feed.like')} {item.likesCount}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity onPress={onComment} style={styles.actionButton}>
          <AppText style={[styles.actionText, { textAlign, writingDirection }]}>
            {t('feed.comment')} {item.commentsCount}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity onPress={onShare} style={styles.actionButton}>
          <AppText style={[styles.actionText, { textAlign, writingDirection }]}>
            {t('feed.share')} {item.sharesCount}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity onPress={onRepost} style={styles.actionButton}>
          <AppText style={[styles.actionText, { textAlign, writingDirection }]}>
            {t('feed.repost')} {item.repostsCount}
          </AppText>
        </TouchableOpacity>
      </View>

      {!!item.description && (
        <AppText style={[styles.caption, { textAlign, writingDirection }]}>
          {item.description}
        </AppText>
      )}

      <AppText
        style={[
          styles.date,
          {
            color: theme.colors.muted,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {formattedDate}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  author: {
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 8,
  },
  media: {
    width: '100%',
    height: 260,
    backgroundColor: '#ddd',
  },
  actionsRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 12,
    alignItems: 'center',
  },
  actionButton: {
    flex: 1,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  caption: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  date: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
    fontSize: 13,
  },
});