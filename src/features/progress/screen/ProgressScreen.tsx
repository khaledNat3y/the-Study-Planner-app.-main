import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import { colors } from '../../../theme/colors';

const stats = [
  { label: 'Completed', value: '12', icon: 'checkmark-circle-outline' as const, color: colors.success },
  { label: 'In progress', value: '5', icon: 'time-outline' as const, color: colors.warning },
  { label: 'Total tasks', value: '17', icon: 'layers-outline' as const, color: colors.primary },
];

export default function ProgressScreen() {
  return (
    <ScreenContainer scrollable>
      <AppHeader title="My Progress" subtitle="A little progress every day adds up" />
      <View style={styles.hero}>
        <Text style={styles.heroLabel}>WEEKLY COMPLETION</Text>
        <Text style={styles.heroNumber}>71%</Text>
        <View style={styles.track}><View style={styles.fill} /></View>
        <Text style={styles.heroHint}>You're doing great. Keep it going!</Text>
      </View>
      <View style={styles.stats}>
        {stats.map(stat => (
          <View key={stat.label} style={styles.stat}>
            <Ionicons name={stat.icon} size={22} color={stat.color} />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.section}>Recent activity</Text>
      <View style={styles.activity}>
        <Ionicons name="checkmark-circle" size={22} color={colors.success} />
        <View style={{ flex: 1 }}>
          <Text style={styles.activityTitle}>Read chapter 3</Text>
          <Text style={styles.activityMeta}>Completed today • University</Text>
        </View>
        <Text style={styles.done}>Done</Text>
      </View>
      <View style={styles.activity}>
        <Ionicons name="checkmark-circle" size={22} color={colors.success} />
        <View style={{ flex: 1 }}>
          <Text style={styles.activityTitle}>Prepare project plan</Text>
          <Text style={styles.activityMeta}>Completed yesterday • Project</Text>
        </View>
        <Text style={styles.done}>Done</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, borderRadius: 20, padding: 21, gap: 10 },
  heroLabel: { color: '#C7D2FE', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  heroNumber: { color: '#FFFFFF', fontSize: 36, fontWeight: '900' },
  track: { height: 9, backgroundColor: '#818CF8', borderRadius: 9, overflow: 'hidden' },
  fill: { height: 9, width: '71%', backgroundColor: '#FFFFFF', borderRadius: 9 },
  heroHint: { color: '#E0E7FF', fontSize: 12 },
  stats: { flexDirection: 'row', gap: 9 },
  stat: { flex: 1, backgroundColor: colors.surface, borderRadius: 15, padding: 12, alignItems: 'center', gap: 7, borderWidth: 1, borderColor: colors.border },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '800' },
  statLabel: { color: colors.muted, fontSize: 10, textAlign: 'center' },
  section: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 4 },
  activity: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: colors.surface, borderRadius: 15, padding: 14, borderWidth: 1, borderColor: colors.border },
  activityTitle: { color: colors.text, fontWeight: '700', fontSize: 13 },
  activityMeta: { color: colors.muted, fontSize: 10, marginTop: 4 },
  done: { color: colors.success, fontWeight: '700', fontSize: 11 },
});
