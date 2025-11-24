import { useState } from 'react';

type Task = {
  label: string;
  isCompleted: boolean;
};

type UseTodoAppReturn = {
  taskLabel: string;
  tasks: Task[];
  handleChangeTaskLabel: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddTask: () => void;
  handleCompleteTask: (index: number) => void;
  handleDeleteTask: (index: number) => void;
};

export const useTodoApp = (): UseTodoAppReturn => {
  const [taskLabel, setTaskLabel] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleChangeTaskLabel = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskLabel(e.target.value);
  };

  const handleAddTask = () => {
    if (taskLabel.trim() === '') return;
    const newTask: Task = { label: taskLabel, isCompleted: false };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskLabel('');
  };

  const handleCompleteTask = (index: number) => {
    setTasks((prevTasksList) =>
      prevTasksList.map((prevTask, i) =>
        i === index ? { ...prevTask, isCompleted: !prevTask.isCompleted } : prevTask,
      ),
    );
  };

  const handleDeleteTask = (index: number) => {
    setTasks((prevTasksList) => prevTasksList.filter((_, i) => i !== index));
  };
  return {
    taskLabel,
    tasks,
    handleChangeTaskLabel,
    handleAddTask,
    handleCompleteTask,
    handleDeleteTask,
  };
};
