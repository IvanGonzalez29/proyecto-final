import * as productsService from '../services/products.service.js';
import { validateProduct } from '../utils/validate-product.js';

// Express 5 envía al errorHandler cualquier error de una función async,
// por eso no hace falta try/catch en cada controlador.
const notFoundMessage = { error: 'Producto no encontrado' };

export async function getAllProducts(req, res) {
  res.status(200).json(await productsService.getAllProducts());
}

export async function getProductById(req, res) {
  const product = await productsService.getProductById(req.params.id);
  if (!product) return res.status(404).json(notFoundMessage);
  res.status(200).json(product);
}

export async function createProduct(req, res) {
  const { data, error } = validateProduct(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(await productsService.createProduct(data));
}

export async function updateProduct(req, res) {
  const { data, error } = validateProduct(req.body, { partial: true });
  if (error) return res.status(400).json({ error });

  const product = await productsService.updateProduct(req.params.id, data);
  if (!product) return res.status(404).json(notFoundMessage);
  res.status(200).json(product);
}

export async function deleteProduct(req, res) {
  const deleted = await productsService.deleteProduct(req.params.id);
  if (!deleted) return res.status(404).json(notFoundMessage);
  res.status(200).json({ message: 'Producto eliminado' });
}
