import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import AppButton from '../../../components/common/AppButton';
import TaskCard from '../components/TaskCard';
import { useTasks } from '../hooks/useTasks';
import { colors } from '../../../theme/colors';

export default function TasksScreen() {
  const { tasks, toggleTask, addTask, completedCount } = useTasks();
  const activeCount = tasks.length - completedCount;

  return (
    <ScreenContainer scrollable>
      <AppHeader title="My Tasks" subtitle="Tuesday • Make today count" right={
        <View style={styles.avatar}><Ionicons name="person" size={20} color={colors.primary} /></View>
      } />
      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryLabel}>YOUR DAILY PROGRESS</Text>
          <Text style={styles.summaryNumber}>{completedCount} of {tasks.length} completed</Text>
          <Text style={styles.summaryHint}>{activeCount} tasks left to do</Text>
        </View>
        <View style={styles.progressCircle}>
          <Text style={styles.percent}>{tasks.length ? Math.round(completedCount / tasks.length * 100) : 0}%</Text>
        </View>
      </View>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Today's tasks</Text>
        <Text style={styles.counter}>{activeCount} remaining</Text>
      </View>
      {tasks.map(task => <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} />)}
      <AppButton title="+  Add demo task" onPress={addTask} />
      <Text style={styles.hint}>Tip: tap any task to mark it complete or undo it.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  summary: { backgroundColor: colors.primary, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel: { color: '#C7D2FE', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  summaryNumber: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginTop: 8 },
  summaryHint: { color: '#E0E7FF', fontSize: 12, marginTop: 5 },
  progressCircle: { width: 65, height: 65, borderRadius: 33, borderWidth: 5, borderColor: '#A5B4FC', alignItems: 'center', justifyContent: 'center' },
  percent: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  counter: { color: colors.muted, fontSize: 12 },
  hint: { color: colors.muted, textAlign: 'center', fontSize: 11, marginBottom: 8 },
});
