# Superleague7

Aplicación profesional para gestión de torneos deportivos.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/avidela47/tournamentsApp.git
   ```
2. Instala dependencias en backend y frontend:
   ```bash
   cd superleague7/backend && npm install
   cd ../frontend && npm install
   ```

## Uso

- Backend:
  ```bash
  cd backend
  npm run dev
  ```
- Frontend:
  ```bash
  cd frontend
  npm run dev
  ```

## Documentación de la API

Accede a la documentación Swagger en:
```
http://localhost:5000/api/docs
```

## Testing

- Backend: `npm test` en la carpeta backend
- Frontend: Usar React Testing Library en `src/__tests__`

## Herramientas y buenas prácticas

- ESLint y Prettier configurados
- Validación de datos y manejo global de errores
- Tests básicos incluidos
- Documentación automática de la API

## Despliegue

Recomendado usar Docker y servidores separados para frontend y backend en producción.
