import { Platform, PermissionsAndroid } from 'react-native';

/**
 * Android par camera + microphone permission request
 */
export async function requestCameraAndAudioPermissions() {
  if (Platform.OS !== 'android') return true;
  try {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);
    const camera = granted[PermissionsAndroid.PERMISSIONS.CAMERA] === 'granted';
    const audio = granted[PermissionsAndroid.PERMISSIONS.RECORD_AUDIO] === 'granted';
    return camera && audio;
  } catch (e) {
    return false;
  }
}
