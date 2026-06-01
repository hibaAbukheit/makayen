export type AuthProviderType = 'email' | 'google' | 'apple' | 'guest';

export type AuthUser = {
  id: string;
  name: string;
  email?: string;
  provider: AuthProviderType;
  avatarUrl?: string;
};