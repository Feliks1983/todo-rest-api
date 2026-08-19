import { Request, Response, NextFunction } from "express";
import {
  getTodos,
  getTodoById as findTodoById,
  createTodo as createTodoService,
  updateTodo as updateTodoService,
  deleteTodo as deleteTodoService,
  getStats,
  bulkCreateTodos,
  bulkUpdateTodos,
  bulkDeleteTodos,
} from "../services/todoService";

import { Priority } from "../types/todo.types";

export const getAllTodos = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    const completed =
      req.query.completed !== undefined
        ? req.query.completed === "true"
        : undefined;

    const priority =
      req.query.priority !== undefined
        ? (req.query.priority as Priority)
        : undefined;

    const search =
      typeof req.query.search === "string" ? req.query.search : undefined;

    const category =
      typeof req.query.category === "string" ? req.query.category : undefined;

    const result = getTodos({
      page,
      limit,
      completed,
      priority,
      search,
      category,
    });

    res.status(200).json({
      success: true,
      data: result.todos,
      message: "Todos retrieved successfully",
      meta: {
        total: result.meta.total,
        page: result.meta.page,
        limit: result.meta.limit,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getTodoById = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const todo = findTodoById(id);
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: "Todo not found",
      });
    }

    res.json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const createTodo = (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = createTodoService({
      text: req.body.text,
      priority: req.body.priority,
      category: req.body.category,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined,
    });

    return res.status(201).json({
      success: true,
      data: todo,
      message: "Todo created successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const updateTodo = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const todo = updateTodoService(id, {
      text: req.body.text,
      completed: req.body.completed,
      priority: req.body.priority,
      category: req.body.category,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined,
    });
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: "Todo not found",
      });
    }

    res.json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const patchTodo = (req: Request, res: Response, next: NextFunction) => {
  try {
    const fields = ["text", "completed", "priority"];
    const hasFields = fields.some((field) => req.body[field] !== undefined);

    if (!hasFields) {
      return res.status(400).json({
        success: false,
        error: "At least one field is required",
      });
    }

    const id = Number(req.params.id);
    const todo = updateTodoService(id, {
      text: req.body.text,
      completed: req.body.completed,
      priority: req.body.priority,
      category: req.body.category,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined,
    });
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: "Todo not found",
      });
    }

    res.json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTodo = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const deleted = deleteTodoService(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: "Todo not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getTodoStats = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = getStats();

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

export const bulkCreateTodo = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const todos = bulkCreateTodos(
      req.body.todos
    );

    res.status(201).json({
      success: true,
      data: todos,
      message: `${todos.length} todos created`,
    });
  } catch (error) {
    next(error);
  }
};

export const bulkUpdateTodo = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = bulkUpdateTodos(
      req.body.todos
    );

    res.json({
      success: true,
      data: result,
      message: `${result.updated.length} todos updated`,
    });
  } catch (error) {
    next(error);
  }
};

export const bulkDeleteTodo = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = bulkDeleteTodos(
      req.body.ids
    );

    res.json({
      success: true,
      data: result,
      message: `${result.deleted.length} todos deleted`,
    });
  } catch (error) {
    next(error);
  }
};


