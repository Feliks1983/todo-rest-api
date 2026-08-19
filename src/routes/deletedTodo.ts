import { Router, Request, Response } from "express";

const router = Router();

router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  res.json({
    message: "Todo deleted successfully",
    id,
  });
});

export default router;
