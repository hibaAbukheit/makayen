import { useState, useEffect } from 'react';
import { FeedItem, Comment, MediaType } from '../../../shared/types';

const initialItems: FeedItem[] = [
  {
    id: '1',
    author: 'Makayen Team',
    title: 'Welcome post',
    description: 'This is your first Makayen item.',
    mediaType: 'image',
    mediaUrl: 'https://placekitten.com/300/200',
    likedByUser: false,
    likesCount: 3,
    commentsCount: 1,
    sharesCount: 0,
    repostsCount: 0,
    createdAt: new Date().toISOString(),
  }
];

const initialComments: Comment[] = [
  {
    id: 'c1',
    itemId: '1',
    author: 'Makayen Team',
    text: 'Welcome to Makayen!',
    createdAt: new Date().toISOString()
  }
];

let nextItemId = 2;
let nextCommentId = 2;

export const useFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setItems(initialItems);
      setComments(initialComments);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timeout);
  }, []);

  const toggleLike = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              likedByUser: !item.likedByUser,
              likesCount: item.likesCount + (item.likedByUser ? -1 : 1)
            }
          : item
      )
    );
  };

  const addItem = (params: {
    author: string;
    title: string;
    description?: string;
    mediaType: MediaType;
    mediaUrl: string;
  }) => {
    const newItem: FeedItem = {
      id: String(nextItemId++),
      likedByUser: false,
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      repostsCount: 0,
      createdAt: new Date().toISOString(),
      ...params
    };

    setItems((prev) => [newItem, ...prev]);
  };

  const getCommentsForItem = (itemId: string) =>
    comments.filter((c) => c.itemId === itemId);

  const addComment = (itemId: string, author: string, text: string) => {
    const newComment: Comment = {
      id: 'c' + nextCommentId++,
      itemId,
      author,
      text,
      createdAt: new Date().toISOString()
    };

    setComments((prev) => [...prev, newComment]);
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, commentsCount: item.commentsCount + 1 }
          : item
      )
    );
  };

  return {
    items,
    loading,
    errorKey,
    setErrorKey,
    toggleLike,
    addItem,
    getCommentsForItem,
    addComment
  };
};