import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  const { completed } = req.query;

  res.json({
    message: "Todo filter",
    completed,
  });
});

export default router;
