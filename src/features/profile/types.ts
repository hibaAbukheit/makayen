// src/features/profile/types.ts
export type EditableProfile = {
  username: string;
  bio: string;
  photoURL?: string | null;
};

export type ImageAsset = {
  uri: string;
  type?: string;
  fileName?: string;
};