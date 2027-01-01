
import Product from "../../config/schemas/product.model"
import {ApiError} from "../../utils/api-error";

// Create a product
export const createProduct = async (productData: any) => {
  const product = await Product.create(productData);
  return product;
};

// Get all products
export const getAllProducts = async () => {
  const products = await Product.find();
  return products;
};

// Get product by ID
export const getProductById = async (id: string) => {
  const product = await Product.findById(id);
  return product;
};

//get product by productNo
export const getProductByProductNo = async (productNo: string) => {
  const product = await Product.findOne({ productNo });
  return product;
};

//get products by designNo
export const getProductsByDesignNo = async (designNo: string) => {
  const products = await Product.find({ designNo });
  return products;
};

//get products by colour
export const getProductsByColour = async (colour: string) => {
  return await Product.find({
    colour: { $regex: `^${colour}$`, $options: "i" }
  });
};

//get products by cost range
export const getProductsByCostRange = async (
  minCost: number,
  maxCost: number
) => {
  if (minCost > maxCost) {
    throw new ApiError(400, "Minimum cost cannot exceed maximum cost");
  }

  return await Product.find({
    cost: { $gte: minCost, $lte: maxCost }
  });
};

// Update product
export const updateProduct = async (
  id: string,
  productData: any
) => {
  const product = await Product.findByIdAndUpdate(
    id,
    productData,
    {
      new: true,
      runValidators: true,
    }
  );

  return product;
};

// Delete product
export const deleteProduct = async (id: string) => {
  const product = await Product.findByIdAndDelete(id);
  return product;
};
