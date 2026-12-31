import * as productsModel from '../models/products.model.js';

export const getAllProducts = () => productsModel.getAllProducts();

export const getProductById = (id) => productsModel.getProductById(id);

export const createProduct = (data) => productsModel.saveProduct(data);

// Devuelve null si el producto no existe
export async function updateProduct(id, changes) {
  const product = await productsModel.getProductById(id);
  if (!product) return null;

  await productsModel.updateProduct(id, changes);
  return { ...product, ...changes };
}

// Devuelve false si el producto no existe
export async function deleteProduct(id) {
  const product = await productsModel.getProductById(id);
  if (!product) return false;

  await productsModel.deleteProduct(id);
  return true;
}
