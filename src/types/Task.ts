export type Task = {
  id: string;
  taskName: string;
  taskDetails: string;
  completed: boolean;
  priority: number;
  category: string;
  dateToFinish: Date;
}

export type TaskUpdate = Partial<Task>;

export type TaskCreate = Omit<Task, "id" | "status">;

