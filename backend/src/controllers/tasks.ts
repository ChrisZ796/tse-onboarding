import TaskModel from "src/models/task";

import type { RequestHandler } from "express";

export const getAllTasks: RequestHandler = async (req, res, next) => {
  try {
    const sortedTasks = await TaskModel.find().populate("assignee").sort({ dateCreated: -1 });

    // Can also do:
    // const tasks = TaskModel.find();
    // tasks.sort({ dateCreated: -1 });

    // const sorted = await tasks;

    if (sortedTasks === null) {
      res.status(404).json({ error: "No tasks found." });
    }

    res.status(200).json(sortedTasks);
  } catch (error) {
    next(error);
  }
};
