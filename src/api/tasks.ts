import { TaskCreate, TaskUpdate } from '@/types/Task';
import apiClient from '@/utils/fetchTasks';

export const getTasks = () => {
  return apiClient.get('');
};
export const deleteTask = (id: string) => {
  return apiClient.delete(`/${id}`);
};
export const updateTask = (id: string, task: TaskUpdate) => {
  return apiClient.patch(`/${id}`, task);
};
export const createTask = (task: TaskCreate) => {
  return apiClient.post('', task);
};
