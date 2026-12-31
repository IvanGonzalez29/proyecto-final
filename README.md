# API REST de productos (TechLab)

API con Node.js, Express, Firestore y JWT para administrar el catálogo de una tienda.

## Requisitos

Node.js 24.12 o superior.

## Instalación

```bash
npm install
cp .env.example .env   # completar los valores
npm run start
```

## Variables de entorno

| Variable | Valor |
|---|---|
| `PORT` | Puerto local (3000) |
| `JWT_SECRET_KEY` | Texto largo y aleatorio. Se puede generar con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `AUTH_EMAIL`, `AUTH_PASSWORD` | Credenciales del usuario de prueba, a elección |
| `FIREBASE_*` | Valores del objeto `firebaseConfig` |

## Configurar Firebase

1. En https://console.firebase.google.com crear un proyecto (Gemini y Analytics no hacen falta).
2. Crear la base de datos en **Cloud Firestore**.
3. En la pestaña **Reglas**, pegar el contenido de `firestore.rules` y publicar.
4. Crear la colección `products` con un primer documento (ID automático):

| Campo | Tipo | Ejemplo |
|---|---|---|
| `name` | string | Remera Rex |
| `category` | string | remeras |
| `description` | string | Remera de algodón |
| `sku` | string | REM-001 |
| `price` | number | 3000 |
| `stock` | number | 10 |

5. En la configuración del proyecto, agregar una app web (`</>`) y copiar cada valor de `firebaseConfig` al `.env`, sin comillas ni comas.

### Sobre las reglas

La API usa el SDK web sin Firebase Authentication, así que Firestore no puede distinguir a la API de otro cliente. Con estas reglas, quien conozca la configuración del proyecto puede leer y modificar `products` sin pasar por la API. Por eso la configuración no se publica y las reglas vencen en la fecha indicada. Para un producto real se usaría `firebase-admin` con las reglas cerradas.

## Endpoints

Las rutas de `/api` requieren el header `Authorization: Bearer <token>`. El token dura 1 hora.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/login` | Devuelve el token |
| GET | `/api/products` | Lista los productos |
| GET | `/api/products/:id` | Devuelve un producto |
| POST | `/api/products/create` | Crea un producto |
| PUT | `/api/products/:id` | Actualiza uno o más campos |
| DELETE | `/api/products/:id` | Elimina un producto |

Login:

```json
{ "email": "el valor de AUTH_EMAIL", "password": "el valor de AUTH_PASSWORD" }
```

Crear producto:

```json
{
  "name": "Remera Rex",
  "category": "remeras",
  "description": "Remera de algodón",
  "sku": "REM-001",
  "price": 3000,
  "stock": 10
}
```

## Pruebas en Postman

En Body elegir **raw → JSON**. Para el token, pestaña **Authorization → Bearer Token**.

| # | Petición | Resultado esperado |
|---|---|---|
| 1 | Login correcto | 200 y `token` |
| 2 | Login con otra contraseña | 401 |
| 3 | Login sin body | 400 |
| 4 | GET productos sin token | 401 |
| 5 | GET productos con el token alterado | 403 |
| 6 | GET productos con token | 200 y lista |
| 7 | Crear producto válido | 201 con `id` |
| 8 | Crear con `"price": "3000"` (texto) | 400 |
| 9 | Enviar JSON mal formado | 400 |
| 10 | GET del `id` creado | 200 |
| 11 | PUT `{ "price": 3500 }` | 200 con el precio nuevo |
| 12 | DELETE del `id` | 200 |
| 13 | GET del `id` eliminado | 404 |
| 14 | GET `/api/otra` | 404 |

Para probar el 500: cambiar `FIREBASE_PROJECT_ID` por uno inexistente, reiniciar, pedir los productos y restaurar el valor.

## Subir a GitHub

Crear un repositorio vacío en GitHub y ejecutar:

```bash
git init
git add .
git status          # comprobar que .env NO aparezca
git commit -m "Proyecto final"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

## Desplegar en Vercel

1. En https://vercel.com elegir **Add New → Project** e importar el repositorio.
2. Antes de desplegar, cargar en **Environment Variables** todas las del `.env` excepto `PORT`.
3. Presionar **Deploy**.
4. Repetir las pruebas de Postman con la URL de Vercel.

Si las rutas devuelven error en Vercel, cambiar `"dest": "/"` por `"dest": "/index.js"` en `vercel.json`, hacer commit y push.
