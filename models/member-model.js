const mongoose = require("mongoose");
const { Schema } = mongoose;

const MemberSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  orders: [{ type: String, required: true }],
});

module.exports = mongoose.Schema("Member", MemberSchema);
