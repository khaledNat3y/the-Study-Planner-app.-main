import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { CompletedTask } from '../types/progress.types';

function formatDoneDate(task: CompletedTask): string {
  const raw = task.completedAt ?? task.dueDate;
  if (!raw) return '';
  const date = new Date(raw.length === 10 ? `${raw}T00:00:00` : raw);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString([], { day: 'numeric', month: 'short' });
}

type Props = { task: CompletedTask };

export default function CompletedTaskCard({ task }: Props) {
  const doneDate = formatDoneDate(task);
  return (
    <View style={styles.card}>
      <Ionicons name="checkmark-circle" size={22} color={colors.success} />
      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {task.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {task.categoryName ?? 'General'}
          {doneDate ? ` • Done ${doneDate}` : ''}
        </Text>
      </View>
      <Text style={styles.done}>Done</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: colors.surface,
    borderRadius: 15,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  copy: { flex: 1, gap: 4 },
  title: { color: colors.text, fontWeight: '700', fontSize: 13 },
  meta: { color: colors.muted, fontSize: 10 },
  done: { color: colors.success, fontWeight: '700', fontSize: 11 },
});
