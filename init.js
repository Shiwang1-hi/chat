const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("✅ MongoDB connection successful");
  })
  .catch((err) => console.log("❌ MongoDB connection error:", err));

  async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  }
  

  let  allChats= [
    { from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),
},
{ from:"neham",
    to:"priyar",
    msg:"send me your exam sheets notes",
    created_at: new Date(),
}

];

Chat.insertMany(allChats);
