// // src/features/profile/screens/EditProfileScreen.tsx
// import React, { useMemo, useState } from 'react';
// import {
//   View,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   Image,
//   TextInput,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { Screen } from '../../../shared/ui/Screen';
// import { AppText } from '../../../shared/ui/AppText';
// import { useAuth } from '../../../app/providers/AuthProvider';
// import { useAppTheme } from '../../../shared/theme/ThemeProvider';
// import { useTranslation } from 'react-i18next';
// import {
//   pickImageFromGallery,
//   takeImageFromCamera,
// } from '../services/imagePickerService';
// import {
//   updateMyProfile,
//   uploadProfileImage,
// } from '../services/profileService';

// export const EditProfileScreen: React.FC = () => {
//   const navigation = useNavigation();
//   const { user, setUser } = useAuth() as any;
//   const { theme } = useAppTheme();
//   const { t, i18n } = useTranslation();

//   const isArabic = i18n.language === 'ar';
//   const textAlign = isArabic ? 'right' : 'left';
//   const writingDirection = isArabic ? 'rtl' : 'ltr';

//   const [username, setUsername] = useState(user?.displayName || '');
//   const [bio, setBio] = useState(user?.bio || '');
//   const [imageUri, setImageUri] = useState<string | null>(user?.photoURL || null);
//   const [saving, setSaving] = useState(false);
//   const [newAsset, setNewAsset] = useState<any>(null);

//   const canSave = useMemo(() => {
//     return username.trim().length > 1 && !saving;
//   }, [username, saving]);

//   const handlePickImage = () => {
//     Alert.alert(t('profile.changePhoto'), t('profile.chooseOption'), [
//       {
//         text: t('profile.camera'),
//         onPress: async () => {
//           const asset = await takeImageFromCamera();
//           if (asset?.uri) {
//             setNewAsset(asset);
//             setImageUri(asset.uri);
//           }
//         },
//       },
//       {
//         text: t('profile.gallery'),
//         onPress: async () => {
//           const asset = await pickImageFromGallery();
//           if (asset?.uri) {
//             setNewAsset(asset);
//             setImageUri(asset.uri);
//           }
//         },
//       },
//       {
//         text: t('common.cancel'),
//         style: 'cancel',
//       },
//     ]);
//   };

//   const handleSave = async () => {
//     try {
//       setSaving(true);

//       let finalPhotoURL = user?.photoURL || null;

//       if (newAsset && user?.uid) {
//         finalPhotoURL = await uploadProfileImage(user.uid, newAsset);
//       }

//       const updated = await updateMyProfile({
//         username: username.trim(),
//         bio: bio.trim(),
//         photoURL: finalPhotoURL,
//       });

//       setUser?.({
//         ...user,
//         ...updated,
//         displayName: updated.displayName,
//         bio: updated.bio,
//         photoURL: updated.photoURL,
//       });

//       Alert.alert(t('common.success'), t('profile.updated'));
//       navigation.goBack();
//     } catch (error: any) {
//       Alert.alert(t('errors.unknown'), error?.message || t('common.retry'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <Screen>
//       <View
//         style={[
//           styles.card,
//           {
//             backgroundColor: theme.colors.card,
//             borderColor: theme.colors.border,
//           },
//         ]}
//       >
//         <TouchableOpacity style={styles.avatarWrap} onPress={handlePickImage}>
//           <Image
//             source={{
//               uri:
//                 imageUri ||
//                 'https://ui-avatars.com/api/?name=Makayen&background=random',
//             }}
//             style={styles.avatar}
//           />
//           <AppText style={{ marginTop: 10 }}>{t('profile.changePhoto')}</AppText>
//         </TouchableOpacity>

//         <View style={styles.field}>
//           <AppText style={[styles.label, { textAlign, writingDirection }]}>
//             {t('profile.username')}
//           </AppText>
//           <TextInput
//             value={username}
//             onChangeText={setUsername}
//             style={[
//               styles.input,
//               {
//                 borderColor: theme.colors.border,
//                 color: theme.colors.text,
//                 textAlign,
//                 writingDirection,
//               },
//             ]}
//             placeholder={t('profile.username')}
//             placeholderTextColor={theme.colors.muted}
//           />
//         </View>

//         <View style={styles.field}>
//           <AppText style={[styles.label, { textAlign, writingDirection }]}>
//             {t('profile.bio')}
//           </AppText>
//           <TextInput
//             value={bio}
//             onChangeText={setBio}
//             multiline
//             style={[
//               styles.input,
//               styles.textarea,
//               {
//                 borderColor: theme.colors.border,
//                 color: theme.colors.text,
//                 textAlign,
//                 writingDirection,
//               },
//             ]}
//             placeholder={t('profile.bio')}
//             placeholderTextColor={theme.colors.muted}
//           />
//         </View>

//         <TouchableOpacity
//           disabled={!canSave}
//           style={[
//             styles.saveButton,
//             {
//               backgroundColor: canSave
//                 ? theme.colors.primary
//                 : theme.colors.border,
//             },
//           ]}
//           onPress={handleSave}
//         >
//           <AppText style={styles.saveText}>
//             {saving ? t('common.loading') : t('common.save')}
//           </AppText>
//         </TouchableOpacity>
//       </View>
//     </Screen>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     borderWidth: 1,
//     borderRadius: 16,
//     padding: 16,
//   },
//   avatarWrap: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   avatar: {
//     width: 110,
//     height: 110,
//     borderRadius: 55,
//     backgroundColor: '#ddd',
//   },
//   field: {
//     marginBottom: 14,
//   },
//   label: {
//     marginBottom: 8,
//     fontWeight: '600',
//   },
//   input: {
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     paddingVertical: 12,
//   },
//   textarea: {
//     minHeight: 100,
//     textAlignVertical: 'top',
//   },
//   saveButton: {
//     marginTop: 10,
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   saveText: {
//     color: '#111',
//     fontWeight: '700',
//   },
// });