import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { openExternalLink } from '../utils/externalLinks';
import { colors } from '../theme/colors';

const messengers = [
  {
    title: 'Telegram',
    icon: 'send',
    url: 'https://telegram.me/dmitry_fedorov_jeweler_bot',
  },
  { title: 'WhatsApp', icon: 'message-circle', url: 'https://wa.me/79258478881' },
  { title: 'MAX', icon: 'message-square', url: 'https://max.ru/id440117450865_bot' },
] as const;

export function MessengerLinks() {
  return (
    <View style={styles.row}>
      {messengers.map(({ title, icon, url }) => (
        <Pressable
          key={title}
          style={styles.button}
          onPress={() => void openExternalLink(url)}
          accessibilityRole="link"
          accessibilityLabel={`Написать в ${title}`}
        >
          <Feather name={icon} size={15} color={colors.accentLight} />
          <Text style={styles.label}>{title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: { color: colors.text, fontSize: 11 },
});
