import { Router } from "express";
import todosRouter from "./todos";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});
router.use("/todos", todosRouter);
export default router;
