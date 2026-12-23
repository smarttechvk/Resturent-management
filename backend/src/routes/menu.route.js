import express from "express";
import { addMenu, getMenu } from "../controllers/menu.controllers.js";

const router = express.Router();

router.post("/addmenu", addMenu);

router.get("/getmenu", getMenu);

export { router as menuRouter };
