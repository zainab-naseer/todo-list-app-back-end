import prisma from '../config/prisma.js';

const getTasks = async () => {
  const tasks = await prisma.tasks.findMany();
  return tasks;
};

const getTotalTasks = async () => {
  const totalTasks = await prisma.tasks.count();
  return totalTasks;
};

export {
  getTasks,
  getTotalTasks
};