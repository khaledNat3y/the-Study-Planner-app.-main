import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TasksScreen from '../screen/TasksScreen';
import AddTaskScreen from '../screen/AddTaskScreen';
import EditTaskScreen from '../screen/EditTaskScreen';

export type TasksStackParamList = {
  TasksList: undefined;
  AddTask: undefined;
  EditTask: { taskId: string };
};

const Stack = createNativeStackNavigator<TasksStackParamList>();

export default function TasksNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TasksList" component={TasksScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="EditTask" component={EditTaskScreen} />
    </Stack.Navigator>
  );
}
