import express from 'express';

import {
  createTask,
  deleteTask,
  getTasks,
  getTotalTasks,
  updateTask
} from './controllers/index.js';

const router = express.Router();

router.get('/tasks', async (req, res) => {
  try {
    const tasks = await getTasks();
    const totalTasks = await getTotalTasks();
    res.status(200).json({ tasks, totalTasks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/task', async (req, res) => {
  try {
    const { body } = req;

    await createTask(body);
  
    res.status(201).json({ 'message': 'Task has been created!' })
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/tasks/:id', async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    const updateObj = req.body;

    await updateTask({ taskId, updateObj });
    res.status(200).json({ message: 'Task has been updated successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/tasks/:id', async (req, res) => {
  try {
    const taskId = Number(req.params.id);

    await deleteTask({ taskId });
    res.status(200).json({ message: 'Task has been deleted successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;