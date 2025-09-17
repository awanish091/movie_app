import express from "express";

// controllers
import {
  createUser,
  loginUser,
  logoutCurrentUser,
  getAllUsers,
  getCurrentUserProfile,
  updateTheCurrentUserProfile,
} from "../controllers/userController.js";

// middleware
import {
  authenticate,
  authorizedAdmin,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// user should be able to create an account
// only admin should be able to see all the users
router
  .route("/")
  .post(createUser)
  .get(authenticate, authorizedAdmin, getAllUsers);

router.post("/auth", loginUser);
router.post("/logout", logoutCurrentUser);

// getting specific user profile
//PUT requests are typically used to update existing resources on the server. When you define a route with .put(), you specify a callback function that will be executed when a PUT request is made to that route.
router
  .route("/profile")
  .get(authenticate, getCurrentUserProfile)
  .put(authenticate, updateTheCurrentUserProfile);

export default router;
