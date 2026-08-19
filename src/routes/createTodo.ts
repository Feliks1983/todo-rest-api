import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Create Todo route works",
  });
});

router.post("/", (req: Request, res: Response) => {
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({
      error: "Text is required",
    });
  }

  const newTodo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
  };

  res.status(201).json({
    message: "Todo created successfully",
    newTodo,
  });
});

export default router;
