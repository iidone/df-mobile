import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export function SectionHeading({
  title,
  detail,
  stacked = false,
}: {
  title: string;
  detail?: string;
  stacked?: boolean;
}) {
  return (
    <View style={[styles.row, stacked && styles.stacked]}>
      <Text style={styles.title}>{title}</Text>
      {detail ? (
        <Text style={[styles.detail, stacked && styles.stackedDetail]}>
          {detail}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  stacked: { flexDirection: 'column', alignItems: 'flex-start', gap: 3 },
  title: { color: colors.text, fontSize: 20, fontWeight: '600' },
  detail: { color: colors.accent, fontSize: 12, letterSpacing: 0.6 },
  stackedDetail: { fontSize: 10, letterSpacing: 1.2 },
});
