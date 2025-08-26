'use client';

import { SingleTask } from '@/components/SingleTask';
import { useEffect, useState } from 'react';
import { Task, TaskUpdate } from '@/types/Task';
import { Box, Flex, Text, Button } from '@radix-ui/themes';
import { CreateNewTask } from '@/components/CreateNewTask';
import { Navigation } from '../components/Navigation';
import { useSearchParams } from 'next/navigation';
import { deleteTask, getTasks, updateTask } from '@/api/tasks';
import { Loader } from '@/components/Loader';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get('query');
  const sortBy = searchParams.get('sortBy');
  const filterBy = searchParams.get('filterBy');
  const [loader, setLoader] = useState<boolean>(true);
  const [itemLoader, setItemLoader] = useState<string[]>([]);

  const completedTasks = () => {
    return tasks.filter((a) => a.completed);
  };

  function deleteSingleTask(id: string) {
    setItemLoader([id]);
    deleteTask(id)
      .then(() => {
        setTasks((currentTasks) =>
          currentTasks.filter((task) => task.id !== id)
        );
      })
      .catch((err) => console.log(err))
      .finally(() => setItemLoader([]));
  }

  function updateSingleTask(id: string, data: TaskUpdate) {
    setItemLoader([id]);
    updateTask(id, data)
      .then((res) => {
        setTasks((currentTasks) => {
          const newTasks = [...currentTasks];
          const index = newTasks.findIndex((task) => task.id === id);
          newTasks.splice(index, 1, { ...res.data });

          return newTasks;
        });
      })
      .catch((err) => console.log(err))
      .finally(() => setItemLoader([]));
  }

  useEffect(() => {
    getTasks()
      .then((res) => {
        setTasks(res.data);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoader(false));
  }, []);

  function tasksToRender() {
    let filtredTasks = [...tasks];
    if (query) {
      filtredTasks = filtredTasks.filter(
        (task) =>
          task.taskName.includes(query) || task.taskDetails.includes(query)
      );
    }

    if (filterBy) {
      filtredTasks = filtredTasks.filter((task) => {
        switch (filterBy) {
          case 'completed':
            return task.completed;
          case 'in-progress':
            return !task.completed;
        }
      });
    }

    if (sortBy) {
      filtredTasks.sort((a, b) => {
        switch (sortBy) {
          case 'desc':
            return a.priority - b.priority;
          case 'asc':
            return b.priority - a.priority;
          case 'new':
            return (
              new Date(b.dateToFinish).getTime() -
              new Date(a.dateToFinish).getTime()
            );
          case 'old':
            return (
              new Date(a.dateToFinish).getTime() -
              new Date(b.dateToFinish).getTime()
            );
          default:
            return 0;
        }
      });
    }

    return filtredTasks;
  }

  const deleteCompleted = (tasks: Task[]) => {
    setItemLoader(tasks.map((task) => task.id));

    tasks.map((task) =>
      deleteTask(task.id)
        .then(() =>
          setTasks((currentTasks) =>
            currentTasks.filter((singleTask) => task.id !== singleTask.id)
          )
        )
        .catch((err) => console.log(err))
        .finally(() => setItemLoader([]))
    );
  };

  return (
    <Flex m="5" position="relative" gap="9" justify="center">
      {loader && <Loader />}
      {!loader && tasks.length === 0 ? (
        <Box>
          <Text size="6">There is no tasks yet, add a new one:</Text>
        </Box>
      ) : (
        <Flex minWidth="440px" direction="column" gap="3">
          {tasksToRender().map((task) => (
            <SingleTask
              itemLoader={itemLoader}
              updateSingleTask={updateSingleTask}
              deleteSingleTask={deleteSingleTask}
              task={task}
              key={task.id}
            />
          ))}
        </Flex>
      )}
      <Flex direction="column" gap="5" position="relative">
        <CreateNewTask setTasks={setTasks} />
        <Navigation />
        <Button
          className="!cursor-pointer"
          disabled={completedTasks().length === 0}
          color="red"
          onClick={() => deleteCompleted(completedTasks())}
        >
          Delete completed
        </Button>
      </Flex>
    </Flex>
  );
}
