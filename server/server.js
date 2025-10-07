const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes.js");
const authRoutes = require("./routes/authRoute.js");


dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

// Root health check
app.get("/", (req, res) => {
  res.send("📸 Photography Booking API is running...");
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
