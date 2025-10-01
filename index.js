
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const hrRoutes = require("./routes/hrRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/ai-recruitment", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use("/api/hr", hrRoutes);

app.get("/", (req, res) => {
  res.send("AI Recruitment Backend is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
