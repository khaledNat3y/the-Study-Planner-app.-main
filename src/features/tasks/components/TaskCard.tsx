import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../types/task.types';
import { formatDueDate } from '../hooks/useTasks';
import { colors } from '../../../theme/colors';

const PRIORITY_STYLE: Record<Task['priority'], { bg: string; text: string; label: string }> = {
  high: { bg: '#FDECEC', text: colors.danger, label: 'High' },
  medium: { bg: '#FFF4E0', text: colors.warning, label: 'Medium' },
  low: { bg: colors.primaryLight, text: colors.primary, label: 'Low' },
};

const CATEGORY_ICONS: { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }[] = [
  { icon: 'briefcase-outline', color: '#DB2777', bg: '#FFE4F2' },
  { icon: 'person-outline', color: '#7C3AED', bg: '#EDE4FF' },
  { icon: 'book-outline', color: '#EA580C', bg: '#FFE6D4' },
  { icon: 'newspaper-outline', color: '#CA8A04', bg: '#FFF6D4' },
];

function categoryIndex(name?: string | null) {
  return [...(name ?? 'General')].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

type Props = {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const chip = task.completed
    ? { bg: '#EDE8FF', text: colors.primary, label: 'Done' }
    : PRIORITY_STYLE[task.priority];
  const catName = task.categoryName ?? 'General';
  const iconMeta = CATEGORY_ICONS[categoryIndex(catName) % CATEGORY_ICONS.length];

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Pressable onPress={onToggle} hitSlop={10} style={styles.checkbox}>
          <View style={[styles.checkboxInner, task.completed && styles.checkboxDone]}>
            {task.completed && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
          </View>
        </Pressable>
        <Text style={styles.category} numberOfLines={1}>{catName}</Text>
        <View style={[styles.iconChip, { backgroundColor: iconMeta.bg }]}>
          <Ionicons name={iconMeta.icon} size={14} color={iconMeta.color} />
        </View>
      </View>

      <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={2}>
        {task.title}
      </Text>

      <View style={styles.timeRow}>
        <Ionicons name="time-outline" size={14} color={colors.primary} />
        <Text style={styles.time}>{formatDueDate(task.dueDate)}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={({ pressed }) => [styles.actionBtn, styles.editBtn, pressed && { opacity: 0.85 }]} onPress={onEdit}>
          <Text style={styles.actionText}>Edit</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.actionBtn, styles.deleteBtn, pressed && { opacity: 0.85 }]} onPress={onDelete}>
          <Text style={styles.actionText}>Delete</Text>
        </Pressable>
      </View>

      <View style={[styles.statusChip, { backgroundColor: chip.bg }]}>
        <Text style={[styles.statusText, { color: chip.text }]}>{chip.label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 158,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkbox: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  checkboxInner: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: { backgroundColor: colors.primary },
  category: { flex: 1, color: colors.muted, fontSize: 11 },
  iconChip: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 8, lineHeight: 18 },
  titleDone: { color: colors.muted },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 6 },
  time: { color: colors.primary, fontSize: 11 },
  actions: { flexDirection: 'row', gap: 23, marginTop: 19 },
  actionBtn: {
    flex: 1,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtn: { backgroundColor: colors.primary },
  deleteBtn: { backgroundColor: colors.danger },
  actionText: { color: '#FFFFFF', fontSize: 19, fontWeight: '600' },
  statusChip: {
    position: 'absolute',
    right: 16,
    top: 64,
    height: 14,
    borderRadius: 7,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: { fontSize: 9 },
});
