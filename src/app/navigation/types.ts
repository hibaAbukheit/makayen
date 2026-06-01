// src/app/navigation/types.ts
export type RootStackParamList = {
  Feed: undefined;
  Profile: undefined;
  EditProfile: undefined;
  Settings: undefined;
  ChangePassword: undefined;
  ChangeEmail: undefined;
  ForgotPassword: { email?: string } | undefined;
  Comments: { itemId: string; itemTitle: string };
  CreatePost: undefined;
};