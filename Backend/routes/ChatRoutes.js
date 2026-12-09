import express, { Router } from "express";
import chatController from "../controller/Controller.js";

const router = express.Router();

router.post("/", chatController);

export default router;
