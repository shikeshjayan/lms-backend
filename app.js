require("dotenv").config();
const express = require("express");
const userRouter = require("./routers/userRouter");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

const mongoose = require("mongoose");

main()
  .then(() => console.log("DB Connected."))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log(mongoose.connection.name);
}

// courses - courseRouter
// users - usersRouter
app.use("/users", userRouter);

const port = 3003;

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use((req, res, next) => {
  res.status(404).json({ message: "Endpoint not found" });
});

app.listen(port, () => {
  console.log(`Server is running at: ${port}`);
});
