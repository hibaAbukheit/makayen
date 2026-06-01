export type Comment = {
  id: string;
  itemId: string;
  author: string;
  text: string;
  createdAt: string;
};

export type MediaType = 'image' | 'video';

export type FeedItem = {
  id: string;
  author: string;
  title: string;
  description?: string;
  mediaType: MediaType;
  mediaUrl: string;
  likedByUser: boolean;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  repostsCount: number;
  createdAt: string;
};