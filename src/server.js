require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

// DB connect
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("Aerux Backend Running 🚀");
});

// Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Backend running on port ${PORT}`)
);
