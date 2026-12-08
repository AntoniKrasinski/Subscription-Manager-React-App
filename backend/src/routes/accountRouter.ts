import e from "express";

import { deleteAccount, changeName } from "../controllers/accountControler";
import { authMiddleware } from "../middleware/authMiddleware";

const router = e.Router();

router.use(authMiddleware)

router.delete("/", deleteAccount)

router.patch("/name", changeName)

export default router;
