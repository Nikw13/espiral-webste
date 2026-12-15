# Espiral Backend

API de Espiral Espacio Cultural. Estructura inicial basada en Node.js, Express, TypeScript, Prisma y PostgreSQL.

## Requisitos

- Node.js 20 o superior
- npm
- PostgreSQL (cuando se empiece a utilizar la base de datos)

## Instalación

```bash
npm install
```

Copia `.env.example` como `.env` y ajusta sus valores:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Desarrollo

```bash
npm run dev
```

La API estará disponible en `http://localhost:3000` y el endpoint de comprobación en:

`GET http://localhost:3000/api/v1/health`

## Comandos útiles

```bash
npm run typecheck
npm run build
npm start
npx prisma generate
npx prisma migrate dev --name init
npx prisma studio
```

## Organización

- `src/config`: configuración y variables de entorno.
- `src/modules`: funcionalidades del negocio, agrupadas por módulo.
- `src/middlewares`: middleware HTTP compartido.
- `src/services`: integraciones y servicios compartidos.
- `src/utils`: utilidades generales.
- `src/types`: tipos compartidos.
- `prisma`: esquema y migraciones de base de datos.
- `tests`: pruebas automatizadas.

## Convenciones

Cada módulo puede contener rutas, controlador, servicio y validaciones. Mantén la lógica de negocio en los servicios; los controladores deben encargarse de HTTP.

No subas el archivo `.env` ni credenciales al repositorio.
