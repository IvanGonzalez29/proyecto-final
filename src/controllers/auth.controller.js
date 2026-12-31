import { generateToken } from '../utils/token-generator.js';

export function login(req, res) {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ error: 'email y password son obligatorios' });
  }

  // Usuario ficticio definido en las variables de entorno
  if (email !== process.env.AUTH_EMAIL || password !== process.env.AUTH_PASSWORD) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  res.status(200).json({ token: generateToken({ id: 1, email }) });
}
