'use client'

import { Button, Dialog, Flex, Text, TextField, Box } from '@radix-ui/themes';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Dispatch, SetStateAction, useState } from 'react';
import { Task, TaskCreate } from '@/types/Task';
import { createTask } from '@/api/tasks';
import { Loader } from './Loader';

const categories = [' Bug fixes', 'New feachers', 'Client calls', 'Other'];

type Props = {
  setTasks: Dispatch<SetStateAction<Task[]>>;
};

export const CreateNewTask: React.FC<Props> = ({ setTasks }) => {
  const [loader, setLoader] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [openCalendar, setOpenCalendar] = useState<boolean>(false);
  const initialValue = { dateToFinish: new Date() };
  const [newTask, setNewTask] = useState<Partial<Task>>(initialValue);

  function createSingleTask(task: TaskCreate) {
    setLoader(true);

    createTask(task)
      .then((res) => {
        setTasks((prevTasks) => [...prevTasks, res.data]);
        setNewTask(initialValue);
        setOpen(false);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoader(false));
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button className="!cursor-pointer" color="orange" variant="soft">
          Create new task
        </Button>
      </Dialog.Trigger>
      <Dialog.Content maxWidth="450px">
        {loader && <Loader />}
        <Box>
          <Dialog.Title>Create new task</Dialog.Title>
          <Flex direction="column" gap="3">
            <Box>
              <Text as="div" size="2" mb="1" weight="bold">
                Task name
              </Text>
              <TextField.Root
                placeholder="Enter task title"
                value={newTask?.taskName || ''}
                onChange={(e) =>
                  setNewTask({ ...newTask, taskName: e.target.value })
                }
              />
            </Box>
            <Box>
              <Text as="div" size="2" mb="1" weight="bold">
                Task details
              </Text>
              <TextField.Root
                placeholder="Enter task details"
                value={newTask?.taskDetails || ''}
                onChange={(e) =>
                  setNewTask({ ...newTask, taskDetails: e.target.value })
                }
              />
            </Box>
            <Box>
              <Text as="div" size="2" mb="1" weight="bold">
                Task priority
              </Text>
              <Flex gap="1">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((a) => (
                  <Button
                    key={a}
                    className="!w-7 !h-7 relative z-10 !cursor-pointer"
                    color={newTask.priority === a ? 'blue' : 'gray'}
                    variant="solid"
                    radius="full"
                    onClick={() => setNewTask({ ...newTask, priority: a })}
                  >
                    {a}
                  </Button>
                ))}
              </Flex>
            </Box>
            <Box>
              <Text as="div" size="2" mb="1" weight="bold">
                Task category
              </Text>
              <Flex gap="1">
                {categories.map((a, i) => (
                  <Button
                    onClick={() => setNewTask({ ...newTask, category: a })}
                    key={i}
                    variant="solid"
                    radius="small"
                    color={newTask.category === a ? 'blue' : 'gray'}
                    className="!cursor-pointer"
                  >
                    {a}
                  </Button>
                ))}
              </Flex>
            </Box>
            <Flex align="center" justify="between">
              <Text as="div" size="2" mb="1" weight="bold">
                Date to finish
              </Text>
              <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                <PopoverTrigger asChild>
                  <Button className="!cursor-pointer" variant="outline">
                    {newTask.dateToFinish
                      ? format(newTask.dateToFinish, 'PPP')
                      : 'Выбери дату'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    required={true}
                    mode="single"
                    selected={newTask.dateToFinish}
                    onSelect={(date: Date) => {
                      setNewTask({ ...newTask, dateToFinish: date });
                      setOpenCalendar(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
            </Flex>
          </Flex>
          <Flex gap="3" mt="4" justify="end">
            <Dialog.Close>
              <Button className="!cursor-pointer" variant="soft" color="gray">
                Cancel
              </Button>
            </Dialog.Close>
            <Button
              className="!cursor-pointer"
              disabled={
                !newTask.taskName ||
                !newTask.taskDetails ||
                !newTask.priority ||
                !newTask.category
              }
              onClick={() => createSingleTask(newTask as TaskCreate)}
            >
              Save
            </Button>
          </Flex>
        </Box>
      </Dialog.Content>
    </Dialog.Root>
  );
};
