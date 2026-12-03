import { Alert, Linking } from 'react-native';

export async function openExternalLink(url: string): Promise<void> {
  try {
    await Linking.openURL(url);
  } catch (cause) {
    Alert.alert(
      'Не удалось открыть ссылку',
      cause instanceof Error ? cause.message : 'Проверьте подключение к интернету.',
    );
  }
}
