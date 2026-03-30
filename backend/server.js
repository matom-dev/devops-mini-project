require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

// Kết nối MongoDB
mongoose.connect(process.env.DB_URL)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Model
const Item = mongoose.model("Item", {
  name: String
});

// API GET
app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// API POST
app.post("/items", async (req, res) => {
  const item = new Item({ name: req.body.name });
  await item.save();
  res.json(item);
});

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// About (thông tin sinh viên)
app.get("/about", (req, res) => {
  res.json({
    name: "LÊ TOÀN TRUNG",
    studentId: "2251220086",
    class: "22CT2"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});