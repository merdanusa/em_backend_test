import { Router } from "express";
import * as userController from "../controllers/user.controller";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();

router.use(authenticate);

router.get("/", authorize("admin"), userController.getUsers);
router.get("/:id", userController.getUser);
router.patch("/:id/deactivate", userController.deactivateUser);

export default router;
