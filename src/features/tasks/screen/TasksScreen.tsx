import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import AppLoader from '../../../components/common/AppLoader';
import EmptyState from '../../../components/common/EmptyState';
import { colors } from '../../../theme/colors';
import TaskCard from '../components/TaskCard';
import { getWeekDays, TASK_FILTERS, useTasks } from '../hooks/useTasks';
import { Task } from '../types/task.types';
import type { TasksStackParamList } from '../navigation/TasksNavigator';

function DeleteDialog({
  task,
  onCancel,
  onConfirm,
}: {
  task: Task | null;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal visible={!!task} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.modalRoot}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={styles.dialog}>
          <Text style={styles.dialogTitle}>Are You Sure ?</Text>
          <View style={styles.dialogButtons}>
            <Pressable style={({ pressed }) => [styles.dialogBtn, styles.dialogYes, pressed && { opacity: 0.85 }]} onPress={onConfirm}>
              <Text style={styles.dialogBtnText}>Yes</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.dialogBtn, styles.dialogNo, pressed && { opacity: 0.85 }]} onPress={onCancel}>
              <Text style={styles.dialogBtnText}>No</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default function TasksScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>();
  const {
    tasks,
    selectedDate,
    setSelectedDate,
    filter,
    setFilter,
    loading,
    error,
    toggleTask,
    deleteTask,
  } = useTasks();
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  const days = getWeekDays(selectedDate);
  const today = new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteTask(deleteTarget);
    setDeleteTarget(null);
  };

  return (
    <ScreenContainer>
      <AppHeader title="Today's Tasks" subtitle={today} />

      {/* week strip */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.weekRow}>
        {days.map(d => (
          <Pressable
            key={d.iso}
            onPress={() => setSelectedDate(d.iso)}
            style={[styles.dayCard, d.selected ? styles.dayCardSelected : styles.dayCardIdle]}
          >
            <Text style={[styles.dayMonth, d.selected && styles.dayTextActive]}>{d.month}</Text>
            <Text style={[styles.dayNum, d.selected && styles.dayTextActive]}>{d.day}</Text>
            <Text style={[styles.dayWeekday, d.selected && styles.dayTextActive]}>{d.weekday}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {TASK_FILTERS.map(f => {
          const active = filter === f;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.filterChip, active ? styles.filterActive : styles.filterInactive]}
            >
              <Text style={[styles.filterText, { color: active ? '#FFFFFF' : colors.primary }]}>{f}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {loading ? (
        <AppLoader message="Loading tasks…" />
      ) : (
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {error && <Text style={styles.errorText}>{error}</Text>}
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task)}
              onEdit={() => navigation.navigate('EditTask', { taskId: task.id })}
              onDelete={() => setDeleteTarget(task)}
            />
          ))}
          {tasks.length === 0 && (
            <EmptyState
              title={filter === 'Completed' ? 'No completed tasks yet' : 'No tasks for this day'}
              message="Tap + to add a task with a deadline."
            />
          )}
        </ScrollView>
      )}

      {/* add button */}
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85 }]}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <DeleteDialog task={deleteTarget} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  weekRow: { gap: 12, paddingVertical: 8 },
  dayCard: {
    width: 64,
    height: 84,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCardSelected: { backgroundColor: colors.primary },
  dayCardIdle: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  dayMonth: { color: colors.text, fontSize: 11 },
  dayNum: { color: colors.text, fontSize: 19, fontWeight: '700', marginTop: 6 },
  dayWeekday: { color: colors.text, fontSize: 11, marginTop: 8 },
  dayTextActive: { color: '#FFFFFF' },
  filterRow: { gap: 12, paddingVertical: 4 },
  filterChip: { height: 34, borderRadius: 9, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center' },
  filterActive: { backgroundColor: colors.primary },
  filterInactive: { backgroundColor: colors.primaryLight },
  filterText: { fontSize: 14, fontWeight: '600' },
  list: { paddingTop: 20, gap: 16, paddingBottom: 90 },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center', marginBottom: 8 },
  fab: {
    position: 'absolute',
    right: 22,
    bottom: 22,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  fabText: { color: '#FFFFFF', fontSize: 28, fontWeight: '700', marginTop: -2 },
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  dialog: {
    width: 299,
    borderRadius: 15,
    backgroundColor: colors.surface,
    alignItems: 'center',
    paddingTop: 19,
    paddingBottom: 20,
  },
  dialogTitle: { color: colors.text, fontSize: 20, fontWeight: '600', textAlign: 'center' },
  dialogButtons: { flexDirection: 'row', gap: 6, marginTop: 20 },
  dialogBtn: { width: 131, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dialogYes: { backgroundColor: colors.danger },
  dialogNo: { backgroundColor: colors.primary },
  dialogBtnText: { color: '#FFFFFF', fontSize: 19, fontWeight: '600' },
});
