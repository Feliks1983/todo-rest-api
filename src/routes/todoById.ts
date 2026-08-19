import { Router, Request, Response } from "express";

const router = Router();

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  res.json({
    message: "Todo by ID",
    id,
  });
});

export default router;
