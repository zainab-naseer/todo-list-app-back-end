import prisma from '../config/prisma.js';

const deleteTask = async ({
  taskId
}) => {
  const task = await prisma.tasks.delete({
    where: {
      id: taskId
    }
  });

  return task;
};

export default deleteTask;