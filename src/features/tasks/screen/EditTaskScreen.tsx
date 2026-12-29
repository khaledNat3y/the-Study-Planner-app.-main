import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import TaskForm from '../components/TaskForm';
import type { TasksStackParamList } from '../navigation/TasksNavigator';

export default function EditTaskScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>();
  const route = useRoute<RouteProp<TasksStackParamList, 'EditTask'>>();
  const { taskId } = route.params;

  return (
    <ScreenContainer>
      <AppHeader title="Edit Task" />
      <TaskForm
        mode="edit"
        taskId={taskId}
        onSaved={() => navigation.goBack()}
        onDeleted={() => navigation.goBack()}
      />
    </ScreenContainer>
  );
}
