import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({
    total: 0,
    completed: 0,
    active: 0,
  });
});

export default router;
