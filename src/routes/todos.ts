import { Router } from "express";

import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
  getTodoStats,
  bulkCreateTodo,
  bulkUpdateTodo,
  bulkDeleteTodo,
} from "../controllers/todoController";

import {
  validateAndHandle,
  validateCreateTodo,
  validateUpdateTodo,
  validateTodoId,
  validateTodoQuery,
  validateBulkCreate,
  validateBulkUpdate,
  validateBulkDelete,
} from "../middleware/validation";

const router = Router();

router.get("/", validateAndHandle([validateTodoQuery]), getAllTodos);
router.post("/", validateAndHandle([validateCreateTodo]), createTodo);
router.get("/stats", getTodoStats);
router.post("/bulk", validateAndHandle([validateBulkCreate]), bulkCreateTodo);
router.patch("/bulk", validateAndHandle([validateBulkUpdate]), bulkUpdateTodo);
router.delete("/bulk", validateAndHandle([validateBulkDelete]), bulkDeleteTodo);
router.get("/:id", validateAndHandle([validateTodoId]), getTodoById);
router.put(
  "/:id",
  validateAndHandle([validateTodoId, validateUpdateTodo]),
  updateTodo,
);
router.patch(
  "/:id",
  validateAndHandle([validateTodoId, validateUpdateTodo]),
  patchTodo,
);
router.delete("/:id", validateAndHandle([validateTodoId]), deleteTodo);

export default router;
