import { Router } from "express";

const router = Router();

router.get("/health", (req,res) => { // Health check endpoint = it returns the status of the server and the current time
  res.status(200).json({
    data: {
      status: "ok",
      time: new Date().toISOString()
    }
  })
})

export default router;

