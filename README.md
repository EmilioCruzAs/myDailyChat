# MyDailyChat

MyDailyChat es una API backend de mensajería en tiempo real construida con **NestJS**, **WebSockets (Socket.IO)** y **Prisma ORM**. Permite a los usuarios unirse a grupos y enviar mensajes que se distribuyen en tiempo real a los miembros conectados.

El proyecto sigue una **arquitectura modular y escalable**, separando las responsabilidades entre dominio, lógica de negocio e integraciones externas. Está pensado como la base para una futura plataforma de comunicación más grande.

---

# Requisitos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- Node.js (versión 18 o superior recomendada)
- npm o yarn
- PostgreSQL
- Prisma CLI

---

# Instalación

1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/my-daily-chat.git
cd my-daily-chat
```

2. Instalar dependencias

```bash
npm install
```

---

# Configuración de variables de entorno

Crea un archivo `.env` en la raíz del proyecto.

Ejemplo:

```
DATABASE_URL="postgresql://user:password@localhost:5432/mydailychat"
JWT_SECRET="supersecretkey"
PORT=3000
```

---

# Configurar la base de datos

Ejecutar las migraciones o sincronizar Prisma:

```bash
npx prisma generate
npx prisma migrate dev
```

Para visualizar la base de datos:

```bash
npx prisma studio
```

---

# Ejecutar la aplicación

Modo desarrollo:

```bash
npm run start:dev
```

Modo producción:

```bash
npm run build
npm run start:prod
```

La API se ejecutará por defecto en:

```
http://localhost:3000
```

---

# WebSockets

La aplicación utiliza **Socket.IO** para manejar comunicación en tiempo real.

Eventos principales:

### Enviar mensaje

```
sendMessage
```

Payload:

```json
{
  "groupId": "string",
  "content": "mensaje"
}
```

Respuesta emitida:

```
newMessage
```

---

# Scripts disponibles

Desarrollo:

```
npm run start:dev
```

Construir proyecto:

```
npm run build
```

Ejecutar producción:

```
npm run start:prod
```

Lint:

```
npm run lint
```

Tests:

```
npm run test
```

Cobertura:

```
npm run test:cov
```

---

# Tecnologías utilizadas

- NestJS
- Socket.IO
- Prisma ORM
- PostgreSQL
- TypeScript
- Jest
- ESLint
- Prettier

---

# Arquitectura del proyecto

```
src
 ├─ core
 ├─ common
 ├─ features
 │   ├─ users
 │   ├─ groups
 │   └─ messages
 └─ integrations
     └─ websocket
```

- **core**: estructuras de datos y lógica reutilizable
- **common**: utilidades compartidas
- **features**: módulos principales del dominio
- **integrations**: adaptadores externos como WebSockets

---

# Estado del proyecto

Este proyecto está en desarrollo y continuará evolucionando para convertirse en una plataforma de comunicación más completa.
