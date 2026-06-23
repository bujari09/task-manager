import { NativeStackScreenProps } from '@react-navigation/native-stack';

/** All screens in the app and the params each one expects. */
export type RootStackParamList = {
  TaskList: undefined;
  AddTask: undefined;
  TaskDetails: { taskId: string };
};

export type TaskListScreenProps = NativeStackScreenProps<RootStackParamList, 'TaskList'>;
export type AddTaskScreenProps = NativeStackScreenProps<RootStackParamList, 'AddTask'>;
export type TaskDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;
