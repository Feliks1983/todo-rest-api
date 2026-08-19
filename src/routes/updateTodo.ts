import { Router, Request, Response } from "express";

const router = Router();

router.put("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { text, completed } = req.body;

  res.json({
    message: "Todo updated",
    todo: {
      id,
      text,
      completed,
    },
  });
});

export default router;
