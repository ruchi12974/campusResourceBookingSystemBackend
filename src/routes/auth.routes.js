import express from "express";

const router = express.Router();

import { signup, login } from "../controllers/auth.controller.js";
import { validateRole } from "../middleware/validateRole.js";

router.post("/register", validateRole(["Student", "Faculty", "Staff"]), signup);
router.post("/login", login); 

export default router;