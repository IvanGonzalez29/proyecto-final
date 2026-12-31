export function notFound(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

// Express reconoce un manejador de errores porque recibe 4 parámetros
export function errorHandler(error, req, res, next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El JSON está mal formado' });
  }

  // Otros errores del cliente (por ejemplo, un body demasiado grande)
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: 'Petición inválida' });
  }

  console.error(error);
  res.status(500).json({ error: 'Error interno del servidor' });
}
