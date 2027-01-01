
import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  size: string;
  productNo: string;
  designNo: string;
  category: "Saree" | "Lehenga";
  cost: number;
  images: string[];
  colour: string;
  batchNo: string;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

   size: {
  type: String,
  enum: ["Free Size"],
  default: "Free Size",
  required: true,
},

    productNo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    designNo: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["Saree", "Lehenga"],
      required: true,
    },

    cost: {
      type: Number,
      required: true,
      min: 0,
    },

    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images: string[]) =>
          images.length > 0 &&
          images.every((image) => image.trim().length > 0),
        message: "At least one valid image link is required.",
      },
    },

    colour: {
      type: String,
      required: true,
      trim: true,
    },

    batchNo: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model<IProduct>(
  "Product",
  productSchema
);

export default Product;
