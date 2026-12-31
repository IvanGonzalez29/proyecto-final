import jwt from 'jsonwebtoken';

export function authentication(req, res, next) {
  // Formato esperado: "Bearer <token>"
  const [type, token] = req.headers.authorization?.split(' ') ?? [];

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Token no enviado o con formato inválido' });
  }

  jwt.verify(token, process.env.JWT_SECRET_KEY, (error) => {
    if (error) return res.status(403).json({ error: 'Token inválido o vencido' });
    next();
  });
}
