'use client'

import { Task, TaskUpdate } from '@/types/Task';
import {
  Box,
  Card,
  Flex,
  Text,
  Button,
  DropdownMenu,
  Badge,
} from '@radix-ui/themes';
import { X } from 'lucide-react';
import { Loader } from './Loader';

type Props = {
  task: Task;
  itemLoader: string[];
  deleteSingleTask: (id: string) => void;
  updateSingleTask: (id: string, data: TaskUpdate) => void;
};

export const SingleTask: React.FC<Props> = ({
  task,
  itemLoader,
  deleteSingleTask,
  updateSingleTask,
}) => {
  const formatDate = (date: string | Date): string => {
    const d = date instanceof Date ? date : new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${day}-${month}-${year}`;
  };

  return (
    <Box position="relative">
      {itemLoader.includes(task.id) && <Loader />}
      <Card className="shadow-lg">
        <Flex gap="1" align="center" direction="column">
          <X
            cursor="pointer"
            size="15"
            onClick={() => deleteSingleTask(task.id)}
            className="self-end"
          >
            X
          </X>
          <Box className="self-start w-full">
            <Text as="div" size="5" weight="bold">
              {task.taskName}
            </Text>
            <Flex gap="1" align="center">
              <Text as="p" size="3">
                Priority:
              </Text>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  <Button
                    color={
                      task.priority <= 3
                        ? 'green'
                        : task.priority <= 6
                          ? 'yellow'
                          : task.priority <= 9
                            ? 'orange'
                            : 'red'
                    }
                    variant="soft"
                    size="1"
                    className="!cursor-pointer"
                  >
                    {task.priority}
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <Flex gap="2">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((a) => (
                      <DropdownMenu.Item
                        key={a}
                        onClick={() =>
                          updateSingleTask(task.id, { priority: a })
                        }
                      >
                        {a}
                      </DropdownMenu.Item>
                    ))}
                  </Flex>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            </Flex>
            <Text as="div" size="2">
              {task.category}
            </Text>
            <Text as="div" size="2">
              {task.taskDetails}
            </Text>
            <Flex align="center" justify="between">
              <Badge
                className="!cursor-pointer"
                size="2"
                onClick={() =>
                  updateSingleTask(task.id, { completed: !task.completed })
                }
                color={
                  task.completed
                    ? 'green'
                    : !task.completed &&
                        new Date() > new Date(task.dateToFinish)
                      ? 'orange'
                      : 'red'
                }
              >
                {task.completed
                  ? 'Completed'
                  : !task.completed && new Date() > new Date(task.dateToFinish)
                    ? 'In progress'
                    : 'Overdue'}
              </Badge>
              <Text as="div" size="2">
                {`Deadline: ${formatDate(task.dateToFinish)}`}
              </Text>
            </Flex>
          </Box>
        </Flex>
      </Card>
    </Box>
  );
};
