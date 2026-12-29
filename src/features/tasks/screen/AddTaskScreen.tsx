import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import TaskForm from '../components/TaskForm';
import type { TasksStackParamList } from '../navigation/TasksNavigator';

export default function AddTaskScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>();
  return (
    <ScreenContainer>
      <AppHeader title="Add Task" />
      <TaskForm mode="add" onSaved={() => navigation.goBack()} />
    </ScreenContainer>
  );
}
