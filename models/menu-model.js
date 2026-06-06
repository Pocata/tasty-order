/*menu-models*/
const mongoose = require("mongoose");
const { Schema } = mongoose;

const CATEGORIES = ["副餐", "主餐", "沙拉", "湯品", "飲品", "甜點", "招牌單點"];

const SingleSchema = new Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, default: "" },
  tag: { type: String, enum: CATEGORIES },
  imgUrl: { type: String, default: "" },
  isAvailable: { type: Boolean, default: true },
});

// const ComboSchema = new Schema({
//   _id: Schema.Types.ObjectId,
//   name: { type: String, required: true, trim: true },
//   price: { type: Number, required: true, min: 0 },
//   description: { type: String, default: "" },
//   imgUrl: { type: String, default: "" },

//   details: {
//     side: { type: Schema.Types.ObjectId, ref: "Single" },
//     drink: { type: Schema.Types.ObjectId, ref: "Single" },
//   },
// });

// const MenuItemSchema = new Schema({
//   onModel: {
//     type: String,
//     required: true,
//     enum: ["Single", "Combo"], // 只能在這兩個 Model 之間二選一
//   },
//   content: { type: Schema.Types.ObjectId, required: true, refPath: "onModel" },
//   //動態指定 ref 的對象
// });

export const Single =
  mongoose.models.Single || mongoose.model("Single", SingleSchema);
// export const Combo =
//   mongoose.models.Combo || mongoose.model("Combo", ComboSchema);
// export const MenuItem =
//   mongoose.models.MenuItem || mongoose.model("MenuItem", MenuItemSchema);
