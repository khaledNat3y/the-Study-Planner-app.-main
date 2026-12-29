import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import AppLoader from '../../../components/common/AppLoader';
import EmptyState from '../../../components/common/EmptyState';
import { colors } from '../../../theme/colors';
import { progressService } from '../service/progress.service';
import { CompletedTask } from '../types/progress.types';
import CompletedTaskCard from '../components/CompletedTaskCard';

export default function CompletedTasksScreen() {
  const [tasks, setTasks] = useState<CompletedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await progressService.getCompletedTasks());
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load completed tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <ScreenContainer>
        <AppHeader title="Completed Tasks" subtitle="Everything you have finished" />
        <AppLoader message="Loading completed tasks…" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer
      scrollable
      style={styles.container}
    >
      <AppHeader title="Completed Tasks" subtitle="Everything you have finished" />
      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
      {tasks.length === 0 ? (
        <EmptyState
          title="No completed tasks"
          message="Tasks you mark as done will appear here."
        />
      ) : (
        <View style={styles.list}>
          {tasks.map(task => (
            <CompletedTaskCard key={task.id} task={task} />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  list: { gap: 10 },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center' },
});
