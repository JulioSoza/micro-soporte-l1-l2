# Micro-Soporte L1/L2

Proyecto de sistema de soporte técnico con flujo de atención por niveles L1 y L2.

## Descripción

Este proyecto permite gestionar tickets de soporte técnico siguiendo un flujo básico de atención:

- Usuarios L1 pueden:
  - iniciar sesión
  - crear tickets
  - listar tickets
  - ver detalle de tickets
  - agregar comentarios
  - escalar tickets a L2
  - cambiar estado de tickets

- Usuarios L2 pueden:
  - iniciar sesión
  - ver tickets escalados a nivel 2
  - ver detalle de tickets
  - agregar comentarios
  - cambiar estado de tickets

Además, el sistema permite generar un reporte PDF de tickets.

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- TypeScript
- PostgreSQL
- pg
- Zod
- JWT
- bcrypt
- PDFKit

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router DOM

---

## Arquitectura del proyecto

El proyecto está dividido en capas siguiendo una estructura inspirada en arquitectura limpia:

### Soporte.Domain
Contiene las entidades y contratos del sistema:
- tickets
- users
- comments

### Soporte.Application
Contiene los casos de uso y lógica del negocio:
- registro de usuario
- login
- creación de ticket
- listado de tickets
- detalle de ticket
- escalamiento a L2
- actualización de estado
- creación y listado de comentarios

### Soporte.Infrastructure
Contiene la implementación técnica:
- conexión a PostgreSQL
- repositorios
- generación de PDF

### Soporte.API
Contiene:
- middlewares
- validaciones con Zod

---

## Funcionalidades implementadas

- Registro de usuarios
- Login con JWT
- Protección de rutas con token
- Listado de customers
- Listado de products por customer
- Crear ticket
- Listar tickets
- Ver detalle de ticket
- Agregar comentarios a tickets
- Listar comentarios por ticket
- Escalar ticket a L2
- Cambiar estado de ticket
- Descargar reporte PDF
- Frontend funcional con:
  - login
  - dashboard
  - detalle
  - comentarios
  - creación de tickets
  - descarga de PDF

---

## Reglas de negocio implementadas

- Solo L1 puede crear tickets
- Solo L1 puede escalar tickets a L2
- L2 solo ve tickets en nivel 2
- L2 solo puede actualizar tickets que estén en nivel 2
- Los comentarios funcionan como bitácora de seguimiento
- Los tickets manejan estados:
  - OPEN
  - IN_PROGRESS
  - CLOSED

---

## Estructura general

```bash
micro-soporte-l1-l2/
  backend/
    src/
      Soporte.Domain/
      Soporte.Application/
      Soporte.Infrastructure/
      Soporte.API/
      server.ts
  frontend/
    src/
      api/
      components/
      pages/
      App.tsx
      main.tsx


# Micro-Soporte L1/L2

Proyecto de sistema de soporte técnico con flujo de atención por niveles L1 y L2.

## Descripción

Este proyecto permite gestionar tickets de soporte técnico siguiendo un flujo básico de atención:

- Usuarios L1 pueden:
  - iniciar sesión
  - crear tickets
  - listar tickets
  - ver detalle de tickets
  - agregar comentarios
  - escalar tickets a L2
  - cambiar estado de tickets

- Usuarios L2 pueden:
  - iniciar sesión
  - ver tickets escalados a nivel 2
  - ver detalle de tickets
  - agregar comentarios
  - cambiar estado de tickets

Además, el sistema permite generar un reporte PDF de tickets.

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- TypeScript
- PostgreSQL
- pg
- Zod
- JWT
- bcrypt
- PDFKit

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router DOM

---

## Arquitectura del proyecto

El proyecto está dividido en capas siguiendo una estructura inspirada en arquitectura limpia:

### Soporte.Domain
Contiene las entidades y contratos del sistema:
- tickets
- users
- comments

### Soporte.Application
Contiene los casos de uso y lógica del negocio:
- registro de usuario
- login
- creación de ticket
- listado de tickets
- detalle de ticket
- escalamiento a L2
- actualización de estado
- creación y listado de comentarios

### Soporte.Infrastructure
Contiene la implementación técnica:
- conexión a PostgreSQL
- repositorios
- generación de PDF

### Soporte.API
Contiene:
- middlewares
- validaciones con Zod

---

## Funcionalidades implementadas

- Registro de usuarios
- Login con JWT
- Protección de rutas con token
- Listado de customers
- Listado de products por customer
- Crear ticket
- Listar tickets
- Ver detalle de ticket
- Agregar comentarios a tickets
- Listar comentarios por ticket
- Escalar ticket a L2
- Cambiar estado de ticket
- Descargar reporte PDF
- Frontend funcional con:
  - login
  - dashboard
  - detalle
  - comentarios
  - creación de tickets
  - descarga de PDF

---

## Reglas de negocio implementadas

- Solo L1 puede crear tickets
- Solo L1 puede escalar tickets a L2
- L2 solo ve tickets en nivel 2
- L2 solo puede actualizar tickets que estén en nivel 2
- Los comentarios funcionan como bitácora de seguimiento
- Los tickets manejan estados:
  - OPEN
  - IN_PROGRESS
  - CLOSED

---

## Estructura general

```bash
micro-soporte-l1-l2/
  backend/
    src/
      Soporte.Domain/
      Soporte.Application/
      Soporte.Infrastructure/
      Soporte.API/
      server.ts
  frontend/
    src/
      api/
      components/
      pages/
      App.tsx
      main.tsx

# Micro-Soporte L1/L2

Proyecto de sistema de soporte técnico con flujo de atención por niveles L1 y L2.

## Descripción

Este proyecto permite gestionar tickets de soporte técnico siguiendo un flujo básico de atención:

- Usuarios L1 pueden:
  - iniciar sesión
  - crear tickets
  - listar tickets
  - ver detalle de tickets
  - agregar comentarios
  - escalar tickets a L2
  - cambiar estado de tickets

- Usuarios L2 pueden:
  - iniciar sesión
  - ver tickets escalados a nivel 2
  - ver detalle de tickets
  - agregar comentarios
  - cambiar estado de tickets

Además, el sistema permite generar un reporte PDF de tickets.

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- TypeScript
- PostgreSQL
- pg
- Zod
- JWT
- bcrypt
- PDFKit

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router DOM

---

## Arquitectura del proyecto

El proyecto está dividido en capas siguiendo una estructura inspirada en arquitectura limpia:

### Soporte.Domain
Contiene las entidades y contratos del sistema:
- tickets
- users
- comments

### Soporte.Application
Contiene los casos de uso y lógica del negocio:
- registro de usuario
- login
- creación de ticket
- listado de tickets
- detalle de ticket
- escalamiento a L2
- actualización de estado
- creación y listado de comentarios

### Soporte.Infrastructure
Contiene la implementación técnica:
- conexión a PostgreSQL
- repositorios
- generación de PDF

### Soporte.API
Contiene:
- middlewares
- validaciones con Zod

---

## Funcionalidades implementadas

- Registro de usuarios
- Login con JWT
- Protección de rutas con token
- Listado de customers
- Listado de products por customer
- Crear ticket
- Listar tickets
- Ver detalle de ticket
- Agregar comentarios a tickets
- Listar comentarios por ticket
- Escalar ticket a L2
- Cambiar estado de ticket
- Descargar reporte PDF
- Frontend funcional con:
  - login
  - dashboard
  - detalle
  - comentarios
  - creación de tickets
  - descarga de PDF

---

## Reglas de negocio implementadas

- Solo L1 puede crear tickets
- Solo L1 puede escalar tickets a L2
- L2 solo ve tickets en nivel 2
- L2 solo puede actualizar tickets que estén en nivel 2
- Los comentarios funcionan como bitácora de seguimiento
- Los tickets manejan estados:
  - OPEN
  - IN_PROGRESS
  - CLOSED

---

## Estructura general

```bash
micro-soporte-l1-l2/
  backend/
    src/
      Soporte.Domain/
      Soporte.Application/
      Soporte.Infrastructure/
      Soporte.API/
      server.ts
  frontend/
    src/
      api/
      components/
      pages/
      App.tsx
      main.tsx