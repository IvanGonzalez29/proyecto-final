import {
  collection,
  doc,
  getDocsFromServer,
  getDocFromServer,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../data/data.js';

const productsCollection = collection(db, 'products');

// Sin conexión, Firestore deja las escrituras esperando. Cortamos a los 8 segundos
// para responder 500. (La escritura podría completarse más tarde.)
const withTimeout = (promise, ms = 8000) => {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Firestore no responde')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

// Usamos las variantes "FromServer" para que un fallo de conexión sea un error
// y no una lista vacía leída de la caché.
export async function getAllProducts() {
  const snapshot = await withTimeout(getDocsFromServer(productsCollection));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getProductById(id) {
  const snapshot = await withTimeout(getDocFromServer(doc(productsCollection, id)));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function saveProduct(product) {
  const ref = await withTimeout(addDoc(productsCollection, product));
  return { id: ref.id, ...product };
}

export async function updateProduct(id, changes) {
  await withTimeout(updateDoc(doc(productsCollection, id), changes));
}

export async function deleteProduct(id) {
  await withTimeout(deleteDoc(doc(productsCollection, id)));
}
