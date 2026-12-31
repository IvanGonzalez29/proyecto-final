import { Router } from 'express';
import { authentication } from '../middlewares/authentication.js';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/products.controller.js';

const router = Router();

router.get('/products', authentication, getAllProducts);
router.get('/products/:id', authentication, getProductById);
router.post('/products/create', authentication, createProduct);
router.put('/products/:id', authentication, updateProduct);
router.delete('/products/:id', authentication, deleteProduct);

export default router;
