const express = require("express");
const userRouter = express.Router();
const {
  getUsers,
  createUser,
  getUserByID,
  updateUser,
  login,
  checkUser,
  deleteUser,
} = require("../controllers/userController");
const myLog = require("../middlewares/logger");
const validateToken = require("../middlewares/authMiddleware");

userRouter.get("/", getUsers);

userRouter.get("/checkUser", validateToken, checkUser);

userRouter.get("/:id", validateToken, getUserByID);
userRouter.patch("/:id", validateToken, myLog, updateUser);
userRouter.delete("/:id", deleteUser);

userRouter.post("/register", createUser);
userRouter.post("/login", login);

module.exports = userRouter;
