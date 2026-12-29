import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ProgressBar from './ProgressBar';
import { ProgressStats } from '../types/progress.types';

type Props = { stats: ProgressStats };

export default function ProgressCard({ stats }: Props) {
  return (
    <View style={styles.hero}>
      <Text style={styles.heroLabel}>OVERALL COMPLETION</Text>
      <Text style={styles.heroNumber}>{stats.percent}%</Text>
      <ProgressBar percent={stats.percent} />
      <Text style={styles.heroHint}>
        {stats.completedTasks} of {stats.totalTasks} tasks done — keep it going!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: '#4F46E5', borderRadius: 20, padding: 21, gap: 10 },
  heroLabel: { color: '#C7D2FE', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  heroNumber: { color: '#FFFFFF', fontSize: 36, fontWeight: '900' },
  heroHint: { color: '#E0E7FF', fontSize: 12 },
});
