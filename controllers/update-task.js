import prisma from '../config/prisma.js';

const updateTask = async ({
  taskId,
  updateObj
}) => {
  const task = await prisma.tasks.update({
    where: {
      id: taskId
    },
    data: updateObj
  });

  return task;
};

export default updateTask;