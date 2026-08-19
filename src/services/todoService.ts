import {
  Todo,
  CreateTodoInput,
  UpdateTodoInput,
  TodoQuery,
  TodoMeta,
  TodoStats,
  Priority,
} from "../types/todo.types";

let todos: Todo[] = [];
let nextId = 1;

export const getTodos = (
  options: TodoQuery = {},
): { todos: Todo[]; meta: TodoMeta } => {
  const {
    page = 1,
    limit = 10,
    completed,
    priority,
    search,
    category,
  } = options;

  let filtered = [...todos];

  if (completed !== undefined) {
    filtered = filtered.filter((todo) => todo.completed === completed);
  }

  if (priority !== undefined) {
    filtered = filtered.filter((todo) => todo.priority === priority);
  }

  if (category !== undefined) {
    const categorySearch = category.trim().toLowerCase();

    filtered = filtered.filter(
      (todo) => todo.category?.toLowerCase() === categorySearch,
    );
  }

  if (search) {
    const searchText = search.trim().toLowerCase();

    filtered = filtered.filter((todo) =>
      todo.text.toLowerCase().includes(searchText),
    );
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginatedTodos = filtered.slice(start, start + limit);

  return {
    todos: paginatedTodos,
    meta: {
      total,
      page,
      limit,
      totalPages: total === 0 ? 0 : Math.ceil(total / limit),
    },
  };
};

export const getTodoById = (id: number): Todo | null => {
  return todos.find((todo) => todo.id === id) || null;
};

export const createTodo = (input: CreateTodoInput): Todo => {
  const todo: Todo = {
    id: nextId++,
    text: input.text.trim(),
    completed: false,
    priority: input.priority || Priority.Medium,
    category: input.category?.trim() || undefined,
    dueDate: input.dueDate ? new Date(input.dueDate) : undefined,
    createdAt: new Date(),
  };
  todos.push(todo);
  return todo;
};

export const updateTodo = (id: number, input: UpdateTodoInput): Todo | null => {
  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    return null;
  }
  const todo = todos[todoIndex];

  if (input.text !== undefined) {
    todo.text = input.text.trim();
  }

  if (input.completed !== undefined) {
    todo.completed = input.completed;
  }

  if (input.priority !== undefined) {
    todo.priority = input.priority;
  }

  if (input.category !== undefined) {
    todo.category = input.category.trim() || undefined;
  }

  if (input.dueDate !== undefined) {
    todo.dueDate = input.dueDate ? new Date(input.dueDate) : undefined;
  }
  todo.updatedAt = new Date();
  return todo;
};

export const deleteTodo = (id: number): boolean => {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) {
    return false;
  }
  todos.splice(index, 1);
  return true;
};

export const getStats = (): TodoStats => {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;
  const low = todos.filter((todo) => todo.priority === Priority.Low).length;

  const medium = todos.filter(
    (todo) => todo.priority === Priority.Medium,
  ).length;

  const high = todos.filter((todo) => todo.priority === Priority.High).length;
  return {
    total,
    completed,
    pending,
    byPriority: {
      low,
      medium,
      high,
    },
  };
};

export const bulkCreateTodos = (inputs: CreateTodoInput[]): Todo[] => {
  return inputs.map((input) => createTodo(input));
};

export interface BulkUpdateInput {
  id: number;
  data: UpdateTodoInput;
}

export const bulkUpdateTodos = (
  inputs: BulkUpdateInput[],
): {
  updated: Todo[];
  notFound: number[];
} => {
  const updated: Todo[] = [];
  const notFound: number[] = [];

  for (const item of inputs) {
    const todo = updateTodo(item.id, item.data);
    if (todo) {
      updated.push(todo);
    } else {
      notFound.push(item.id);
    }
  }
  return {
    updated,
    notFound,
  };
};

export const bulkDeleteTodos = (
  id: number[],
): {
  deleted: number[];
  notFound: number[];
} => {
  const deleted: number[] = [];
  const notFound: number[] = [];

  for (const ids of id) {
    const success = deleteTodo(ids);
    if (success) {
      deleted.push(ids);
    } else {
      notFound.push(ids);
    }
  }
  return {
    deleted,
    notFound,
  };
};
