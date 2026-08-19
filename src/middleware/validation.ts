import { Request, Response, NextFunction, RequestHandler } from "express";

import { Priority, ValidationDetail } from "../types/todo.types";

type Validator = (req: Request) => ValidationDetail[];

export const validateCreateTodo: Validator = (req) => {
  const errors: ValidationDetail[] = [];

  if (typeof req.body.text !== "string" || req.body.text.trim().length === 0) {
    errors.push({
      field: "text",
      message: "Text is required",
      value: req.body.text ?? "",
    });
  }

  if (
    req.body.priority !== undefined &&
    !Object.values(Priority).includes(req.body.priority)
  ) {
    errors.push({
      field: "priority",
      message: "Priority must be low, medium or high",
      value: req.body.priority,
    });
  }

  if (req.body.category !== undefined) {
    if (typeof req.body.category !== "string") {
      errors.push({
        field: "category",
        message: "Category must be a string",
        value: req.body.category,
      });
    } else if (req.body.category.trim().length > 50) {
      errors.push({
        field: "category",
        message: "Category cannot exceed 50 characters",
        value: req.body.category,
      });
    }
  }

  return errors;
};

export const validateUpdateTodo: Validator = (req) => {
  const errors: ValidationDetail[] = [];

  const body = req.body;

  if (body.text !== undefined) {
    if (typeof body.text !== "string" || body.text.trim().length === 0) {
      errors.push({
        field: "text",
        message: "Text must be a non-empty string",
        value: body.text,
      });
    }
  }

  if (body.completed !== undefined) {
    if (typeof body.completed !== "boolean") {
      errors.push({
        field: "completed",
        message: "Completed must be boolean",
        value: body.completed,
      });
    }
  }

  if (body.priority !== undefined) {
    if (!Object.values(Priority).includes(body.priority)) {
      errors.push({
        field: "priority",
        message: "Priority must be low, medium or high",
        value: body.priority,
      });
    }
  }

  if (req.body.category !== undefined) {
    if (typeof req.body.category !== "string") {
      errors.push({
        field: "category",
        message: "Category must be a string",
        value: req.body.category,
      });
    } else if (req.body.category.trim().length > 50) {
      errors.push({
        field: "category",
        message: "Category cannot exceed 50 characters",
        value: req.body.category,
      });
    }
  }

  return errors;
};

export const validateTodoId: Validator = (req) => {
  const errors: ValidationDetail[] = [];
  const id = Number(req.params.id);

  if (!Number(id) || id <= 0) {
    errors.push({
      field: "id",
      message: "ID must be a positive integer",
      value: req.params.id,
    });
  }

  return errors;
};

export const validateTodoQuery: Validator = (req) => {
  const errors: ValidationDetail[] = [];
  const { page, limit, completed, priority, search } = req.query;

  if (
    page !== undefined &&
    (!Number(Number(page)) || Number(page) < 1)
  ) {
    errors.push({
      field: "page",
      message: "Page must be a positive integer",
      value: page,
    });
  }

  if (
    limit !== undefined &&
    (!Number(Number(limit)) ||
      Number(limit) < 1 ||
      Number(limit) > 100)
  ) {
    errors.push({
      field: "limit",
      message: "Limit must be between 1 and 100",
      value: limit,
    });
  }

  if (
    completed !== undefined &&
    completed !== "true" &&
    completed !== "false"
  ) {
    errors.push({
      field: "completed",
      message: "Completed must be true or false",
      value: completed,
    });
  }

  if (
    priority !== undefined &&
    !Object.values(Priority).includes(priority as Priority)
  ) {
    errors.push({
      field: "priority",
      message: "Priority must be low, medium or high",
      value: priority,
    });
  }

  if (typeof search === "string" && search.length > 100) {
    errors.push({
      field: "search",
      message: "Search cannot exceed 100 characters",
      value: search,
    });
  }

  return errors;
};

export const validateBulkCreate: Validator = (req) => {
  const errors: ValidationDetail[] = [];

  if (!Array.isArray(req.body.todos)) {
    errors.push({
      field: "todos",
      message: "todos must be an array",
      value: req.body.todos,
    });
    return errors;
  }

  if (req.body.todos.length === 0) {
    errors.push({
      field: "todos",
      message: "todos array cannot be empty",
      value: req.body.todos,
    });
  }

  req.body.todos.forEach((todo: any, index: number) => {
    if (typeof todo.text !== "string" || todo.text.trim().length === 0) {
      errors.push({
        field: `todos[${index}].text`,
        message: "Text is required",
        value: todo.text ?? "",
      });
    }

    if (
      todo.priority !== undefined &&
      !Object.values(Priority).includes(todo.priority)
    ) {
      errors.push({
        field: `todos[${index}].priority`,
        message: "Priority must be low, medium or high",
        value: todo.priority,
      });
    }
  });

  return errors;
};

export const validateBulkUpdate: Validator = (req) => {
  const errors: ValidationDetail[] = [];

  if (!Array.isArray(req.body.todos)) {
    errors.push({
      field: "todos",
      message: "todos must be an array",
      value: req.body.todos,
    });

    return errors;
  }

  req.body.todos.forEach((item: any, index: number) => {
    if (!Number(item.id) || item.id <= 0) {
      errors.push({
        field: `todos[${index}].id`,
        message: "ID must be a positive integer",
        value: item.id,
      });
    }

    if (item.data === undefined || typeof item.data !== "object") {
      errors.push({
        field: `todos[${index}].data`,
        message: "data must be an object",
        value: item.data,
      });
    }
  });

  return errors;
};

export const validateBulkDelete: Validator = (req) => {
  const errors: ValidationDetail[] = [];

  if (!Array.isArray(req.body.ids)) {
    errors.push({
      field: "ids",
      message: "ids must be an array",
      value: req.body.ids,
    });

    return errors;
  }

  if (req.body.ids.length === 0) {
    errors.push({
      field: "ids",
      message: "ids array cannot be empty",
      value: req.body.ids,
    });
  }

  req.body.ids.forEach((id: unknown, index: number) => {
    if (!Number(id) || (id as number) <= 0) {
      errors.push({
        field: `ids[${index}]`,
        message: "The identifier must be a positive integer.",
        value: id,
      });
    }
  });

  return errors;
};

export const validateAndHandle = (validators: Validator[]): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const details: ValidationDetail[] = [];

    for (const validator of validators) {
      details.push(...validator(req));
    }

    if (details.length > 0) {
      return res.status(400).json({
        success: false,
        error: "Validation error",
        details,
      });
    }

    next();
  };
};
