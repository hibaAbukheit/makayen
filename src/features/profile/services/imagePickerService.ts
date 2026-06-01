// // src/features/profile/services/imagePickerService.ts
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// import type { ImageAsset } from '../types';

// const imageOptions = {
//   mediaType: 'photo' as const,
//   quality: 0.8,
//   maxWidth: 1200,
//   maxHeight: 1200,
//   selectionLimit: 1,
// };

// const mapAsset = (asset: any): ImageAsset | null => {
//   if (!asset?.uri) return null;
//   return {
//     uri: asset.uri,
//     type: asset.type,
//     fileName: asset.fileName,
//   };
// };

// export const pickImageFromGallery = async (): Promise<ImageAsset | null> => {
//   const result = await launchImageLibrary(imageOptions);
//   if (result.didCancel || !result.assets?.length) return null;
//   return mapAsset(result.assets[0]);
// };

// export const takeImageFromCamera = async (): Promise<ImageAsset | null> => {
//   const result = await launchCamera(imageOptions);
//   if (result.didCancel || !result.assets?.length) return null;
//   return mapAsset(result.assets[0]);
// };