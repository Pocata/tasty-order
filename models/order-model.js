/**app/models/order-model.js */
const mongoose = require("mongoose");

const { Schema } = mongoose;

const OrderItemSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  cart: { type: Array, required: true },
  total_price: { type: Number, required: true, minLength: 10 },

  needCutlery: { type: Boolean, required: true },
  name: { type: String, required: true },
  gender: { type: String, enum: ["female", "male", "other"], required: true },
  phone: { type: Number, required: true },
  email: { type: String, required: true },
  note: { type: String, required: false },
  invoiceType: { type: String, enum: ["person", "company"], required: true },
  agreedRule: { type: Boolean, required: true },
  agreedPromo: { type: Boolean, required: true },
});

export const Order =
  mongoose.models.Order || mongoose.model("Order", OrderItemSchema);
