const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const Chat = require("./models/chat.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// MongoDB connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main()
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// Show all chats
app.get("/chats", async (req, res) => {
  const chats = await Chat.find();
  res.render("index", { chats });
});

// Form to create new chat
app.get("/chats/new", (req, res) => {
  res.render("new");
});

// Create chat
app.post("/chats", async (req, res) => {
  const { from, msg, to } = req.body;
  const newChat = new Chat({ from, msg, to, created_at: new Date() });
  await newChat.save();
  res.redirect("/chats");
});

// Edit chat
app.get("/chats/:id/edit", async (req, res) => {
  const { id } = req.params;
  const chat = await Chat.findById(id);
  res.render("edit", { chat });
});

// Update chat
app.put("/chats/:id", async (req, res) => {
  const { id } = req.params;
  const { msg } = req.body;
  await Chat.findByIdAndUpdate(id, { msg }, { runValidators: true });
  res.redirect("/chats");
});

// Delete chat
app.delete("/chats/:id", async (req, res) => {
  const { id } = req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});

app.get("/", (req, res) => res.redirect("/chats"));

app.listen(8080, () => console.log("🚀 Server running on http://localhost:8080"));
