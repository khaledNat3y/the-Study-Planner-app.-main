import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../types/task.types';
import { colors } from '../../../theme/colors';

type Props = { task: Task; onToggle: () => void };

export default function TaskCard({ task, onToggle }: Props) {
  const priorityColor = task.priority === 'High' ? colors.danger : task.priority === 'Medium' ? colors.warning : colors.success;
  return (
    <Pressable onPress={onToggle} style={styles.card}>
      <Ionicons
        name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
        size={24}
        color={task.completed ? colors.success : colors.muted}
      />
      <View style={styles.body}>
        <Text style={[styles.title, task.completed && styles.done]}>{task.title}</Text>
        <Text style={styles.meta}>{task.category}  •  {task.due}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: `${priorityColor}15` }]}>
        <Text style={[styles.priority, { color: priorityColor }]}>{task.priority}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: colors.surface, borderRadius: 16, padding: 15, borderWidth: 1, borderColor: colors.border },
  body: { flex: 1, gap: 5 },
  title: { color: colors.text, fontWeight: '700', fontSize: 14 },
  done: { color: colors.muted, textDecorationLine: 'line-through' },
  meta: { color: colors.muted, fontSize: 11 },
  badge: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8 },
  priority: { fontSize: 10, fontWeight: '700' },
});
