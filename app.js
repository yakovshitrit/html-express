import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/connect.js";
import Complaint from "./models/complaint.model.js";

dotenv.config();
const server = express();
const PORT = 3002;

server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(express.static("public"));

server.post("/submit/complaint", async (req, res) => {
  const { message, category } = req.body;

  if (!message || !category) {
    return res.status(400).send("חסר מידע");
  }

  try {
    const newComplaint = new Complaint({ category, message });
    await newComplaint.save();
    res.send(" התלונה התקבלה בהצלחה!");
  } catch (err) {
    res.status(500).send(" שגיאה בשמירת התלונה");
  }
});

app.post("/admin", async (req, res) => {
  const { password } = req.body;

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(403).send("סיסמה שגויה");
  }

  const complaints = await Complaint.find().sort({ createdAt: -1 });
  res.json(complaints);
});

connectDB();

server.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
