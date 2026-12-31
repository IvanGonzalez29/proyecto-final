const isText = (value) => typeof value === 'string' && value.trim() !== '';

const rules = {
  name: [isText, 'name debe ser un texto no vacío'],
  category: [isText, 'category debe ser un texto no vacío'],
  description: [isText, 'description debe ser un texto no vacío'],
  sku: [isText, 'sku debe ser un texto no vacío'],
  price: [(v) => Number.isFinite(v) && v > 0, 'price debe ser un número mayor que 0'],
  stock: [(v) => Number.isInteger(v) && v >= 0, 'stock debe ser un entero mayor o igual a 0'],
};

// partial = true se usa en PUT: alcanza con enviar algunos campos.
// Devuelve { data } si es válido o { error } si no. Ignora campos desconocidos.
export function validateProduct(body = {}, { partial = false } = {}) {
  const data = {};

  for (const [field, [isValid, message]] of Object.entries(rules)) {
    const value = body?.[field];
    if (partial && value === undefined) continue;
    if (!isValid(value)) return { error: message };
    data[field] = value;
  }

  if (Object.keys(data).length === 0) return { error: 'No se envió ningún campo válido' };
  return { data };
}
