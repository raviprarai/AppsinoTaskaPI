import { Router } from "express";
const router = Router();
import * as auth from '../../../controller/userController.js';
import { verifyUserToken } from "../../../middlewares/authentication.js";

router.route("/create-user").post(auth.createUser);
router.route("/toggle-status").post(verifyUserToken,auth.toggleAllUsersStatus);
router.route("/get-distance").get(verifyUserToken,auth.getDistance);
router.route("/get-userListing").get(verifyUserToken,auth.getUserListing);

export default router;
