const mongoose = require("mongoose");
const { Schema } = mongoose;

const OrderItemSchema = new mongoose.Schema({
  //   onModel: {
  //     type: String,
  //     required: true,
  //     enum: ["Single", "Combo"], // 只能在這兩個 Model 之間二選一
  //   },

  customer_name: [{ type: String, required: true }],
  //   details: [{ type: String, required: true, refPath: "onModel" }], //動態指定 ref 的對象
  content_id: [{ type: String, required: true }],
  total_price: { type: Number, required: true, minLength: 10 },
  order_time: [{ type: Date, required: true }],
  contact_phone: { type: Number, required: true },
  email: { type: String, required: true },
});

module.exports = mongoose.Schema("Order", OrderItemSchema);
