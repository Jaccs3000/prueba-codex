# Smart Calculator

Aplicacion fullstack con frontend React + Vite + TailwindCSS y backend Node.js + Express + SQLite.

## Estructura

```text
smart-calculator/
  backend/
    src/
      calculator.js
      database.js
      routes.js
      server.js
  frontend/
    src/
      components/
      pages/
      main.jsx
      styles.css
```

## Puertos

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

## Instalacion

```bash
cd backend
npm install
copy .env.example .env

cd ../frontend
npm install
copy .env.example .env
```

## Ejecutar

En una terminal:

```bash
cd backend
npm run dev
```

En otra terminal:

```bash
cd frontend
npm run dev
```

## API

### POST `/api/calculate`

Body:

```json
{
  "numberOne": 10,
  "numberTwo": 5,
  "operation": "add"
}
```

Operaciones soportadas: `add`, `subtract`, `multiply`, `divide`.

### GET `/api/history`

Devuelve los ultimos 50 calculos guardados.
