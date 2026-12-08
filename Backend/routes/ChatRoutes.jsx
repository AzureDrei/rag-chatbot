import express, { Router } from "express";
import controller from "../controller/Controller.jsx";

const router = Router.Controller();

router.post("/", controller);

export default router;
