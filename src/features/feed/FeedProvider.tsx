import React, { createContext, useContext, useState, useEffect } from 'react';
import { FeedItem, Comment, MediaType } from '../../shared/types';

type FeedContextValue = {
  items: FeedItem[];
  comments: Comment[];
  loading: boolean;
  errorKey: string | null;
  setErrorKey: (key: string | null) => void;
  toggleLike: (id: string) => void;
  incrementShare: (id: string) => void;
  incrementRepost: (id: string) => void;
  addItem: (params: {
    author: string;
    title: string;
    description?: string;
    mediaType: MediaType;
    mediaUrl: string;
  }) => void;
  getCommentsForItem: (itemId: string) => Comment[];
  addComment: (itemId: string, author: string, text: string) => void;
};

const FeedContext = createContext<FeedContextValue | undefined>(undefined);

const initialItems: FeedItem[] = [
  {
    id: '1',
    author: 'Makayen Team',
    title: 'Welcome post',
    description: 'This is your first Makayen post.',
    mediaType: 'image',
    mediaUrl: 'https://placekitten.com/400/300',
    likedByUser: false,
    likesCount: 3,
    commentsCount: 1,
    sharesCount: 0,
    repostsCount: 0,
    createdAt: new Date().toISOString()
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

export const FeedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setItems(initialItems);
      setComments(initialComments);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, []);

  const toggleLike = (id: string) => {
    setItems(prev =>
      prev.map(item =>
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

  const incrementShare = (id: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, sharesCount: item.sharesCount + 1 } : item
      )
    );
  };

  const incrementRepost = (id: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, repostsCount: item.repostsCount + 1 } : item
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

    setItems(prev => [newItem, ...prev]);
  };

  const getCommentsForItem = (itemId: string) =>
    comments.filter(c => c.itemId === itemId);

  const addComment = (itemId: string, author: string, text: string) => {
    const newComment: Comment = {
      id: 'c' + nextCommentId++,
      itemId,
      author,
      text,
      createdAt: new Date().toISOString()
    };

    setComments(prev => [...prev, newComment]);
    setItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? { ...item, commentsCount: item.commentsCount + 1 }
          : item
      )
    );
  };

  return (
    <FeedContext.Provider
      value={{
        items,
        comments,
        loading,
        errorKey,
        setErrorKey,
        toggleLike,
        incrementShare,
        incrementRepost,
        addItem,
        getCommentsForItem,
        addComment
      }}
    >
      {children}
    </FeedContext.Provider>
  );
};

export const useFeed = () => {
  const ctx = useContext(FeedContext);
  if (!ctx) {
    throw new Error('useFeed must be used within FeedProvider');
  }
  return ctx;
};