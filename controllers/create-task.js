import prisma from '../config/prisma.js';

const createTask = async ({
  title,
  color,
  completed
}) => {
  const data = {
    title,
    color,
    completed
  };

  const task = await prisma.tasks.create({
    data: data
  });

  return task;
};

export default createTask;