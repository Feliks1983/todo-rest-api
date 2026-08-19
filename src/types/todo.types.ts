export enum Priority {
  Low = "low",
  Medium = "medium",
  High = "high",
}

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt?: Date;
  priority: Priority;
  category?: string;
  dueDate?: Date;
}

export interface CreateTodoInput {
  text: string;
  priority?: Priority;
  category?: string;
  dueDate?: Date;
}

export interface UpdateTodoInput {
  text?: string;
  completed?: boolean;
  priority?: Priority;
  category?: string;
  dueDate?: Date;
}

export interface TodoQuery {
  page?: number;
  limit?: number;
  completed?: boolean;
  priority?: Priority;
  search?: string;
  category?: string;
}

export interface TodoMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TodoFilters {
  completed?: boolean;
  priority?: Priority;
  search?: string;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
}

export interface ValidationDetail {
  field: string;
  message: string;
  value: unknown;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  details?: ValidationDetail[];
  meta?: {
    total: number;
    page: number;
    limit: number;
  };
}

