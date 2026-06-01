// // src/features/profile/services/profileService.ts
// import auth from '@react-native-firebase/auth';
// import storage from '@react-native-firebase/storage';
// import type { EditableProfile, ImageAsset } from '../types';

// const getExtension = (fileName?: string, type?: string) => {
//   if (fileName?.includes('.')) return fileName.split('.').pop();
//   if (type?.includes('/')) return type.split('/').pop();
//   return 'jpg';
// };

// export const uploadProfileImage = async (
//   uid: string,
//   asset: ImageAsset,
// ): Promise<string> => {
//   const ext = getExtension(asset.fileName, asset.type);
//   const ref = storage().ref(`users/${uid}/profile.${ext}`);
//   await ref.putFile(asset.uri);
//   return await ref.getDownloadURL();
// };

// export const updateMyProfile = async (data: EditableProfile) => {
//   const user = auth().currentUser;
//   if (!user) throw new Error('No authenticated user');

//   await user.updateProfile({
//     displayName: data.username,
//     photoURL: data.photoURL || undefined,
//   });

//   return {
//     uid: user.uid,
//     email: user.email,
//     displayName: data.username,
//     bio: data.bio,
//     photoURL: data.photoURL || null,
//   };
// };

// export const sendResetPassword = async (email: string) => {
//   await auth().sendPasswordResetEmail(email.trim());
// };

// export const changePassword = async (
//   currentPassword: string,
//   newPassword: string,
// ) => {
//   const user = auth().currentUser;
//   if (!user?.email) throw new Error('No email/password user');

//   const credential = auth.EmailAuthProvider.credential(
//     user.email,
//     currentPassword,
//   );

//   await user.reauthenticateWithCredential(credential);
//   await user.updatePassword(newPassword);
// };

// export const changeEmail = async (
//   currentPassword: string,
//   newEmail: string,
// ) => {
//   const user = auth().currentUser;
//   if (!user?.email) throw new Error('No email/password user');

//   const credential = auth.EmailAuthProvider.credential(
//     user.email,
//     currentPassword,
//   );

//   await user.reauthenticateWithCredential(credential);
//   await user.updateEmail(newEmail.trim());
// };