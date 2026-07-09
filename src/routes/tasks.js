// Task routes - all routes here require a valid JWT (see auth middleware in server.js)
const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

// GET /api/tasks - get all tasks for the logged in user
// supports optional query params: sortBy=priority|deadline, filter=completed|pending
router.get('/', async (req, res) => {
  try {
    const { filter } = req.query;
    const query = { userId: req.userId };

    if (filter === 'completed') query.completed = true;
    if (filter === 'pending') query.completed = false;

    const tasks = await Task.find(query).sort({ deadline: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
});

// POST /api/tasks - create a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, dateTime, deadline, priority, tags } = req.body;

    if (!title || !deadline) {
      return res.status(400).json({ message: 'Title and deadline are required' });
    }

    const task = await Task.create({
      userId: req.userId,
      title,
      description,
      dateTime,
      deadline,
      priority,
      tags,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create task', error: err.message });
  }
});

// PUT /api/tasks/:id - update a task (title, description, priority, completed, etc)
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.userId });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const allowedFields = ['title', 'description', 'dateTime', 'deadline', 'priority', 'tags', 'completed'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update task', error: err.message });
  }
});

// DELETE /api/tasks/:id - delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete task', error: err.message });
  }
});

module.exports = router;
