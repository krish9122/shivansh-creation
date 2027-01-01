
import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product name is required"),

  size: z
    .literal("Free Size"),

  productNo: z
    .string()
    .trim()
    .min(1, "Product number is required"),

  designNo: z
    .string()
    .trim()
    .min(1, "Design number is required"),

  category: z
    .enum(["Saree", "Lehenga"]),

  cost: z
    .number()
    .finite()
    .min(0, "Cost cannot be negative"),

  images: z
    .array(z.string().trim().url("Invalid image URL"))
    .min(1, "At least one image is required"),

  colour: z
    .string()
    .trim()
    .min(1, "Colour is required"),

  batchNo: z
    .string()
    .trim()
    .min(1, "Batch number is required"),
});
