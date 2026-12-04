# Huella — Senderos de Caldas

Aplicación web para explorar senderos naturales del departamento de Caldas, consultar información sobre rutas de senderismo y gestionar reservas para recorridos guiados.

El proyecto consume una API REST para obtener información de las rutas, gestionar usuarios, consultar disponibilidad y administrar reservas.

## Funcionalidades

### Exploración de rutas

- Consulta de senderos disponibles en Caldas.
- Visualización de información detallada de cada ruta.
- Información sobre dificultad, distancia, duración, desnivel y precio.
- Consulta de próximas salidas y disponibilidad de cupos.
- Búsqueda, filtros y ordenamiento de rutas.

### Gestión de usuarios

- Registro de usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Gestión de sesión mediante `sessionStorage`.

### Reservas

- Selección de ruta y fecha.
- Selección del número de personas.
- Cálculo automático del precio total.
- Confirmación de reservas.
- Consulta de reservas personales.
- Cancelación de reservas.
- Filtrado por estado de reserva.

### Internacionalización

- Interfaz disponible en español e inglés.
- Traducciones obtenidas desde la API.
- Formato de fechas adaptado al idioma seleccionado.

### Diseño

- Interfaz adaptable a dispositivos móviles y escritorio.
- Estados de carga, error y ausencia de resultados.
- Indicadores visuales de progreso en el formulario de reserva.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- CSS
- JavaScript
- API REST
- JWT (JSON Web Token)

## Arquitectura del proyecto

La aplicación está organizada en componentes, páginas, contextos, servicios y tipos de datos.

```text
src/
├── components/
│   ├── Footer.tsx
│   ├── RouteCard.tsx
│   └── RutaProtegida.tsx
│
├── contexts/
│   ├── AuthContext.tsx
│   ├── auth-context.ts
│   ├── useAuth.ts
│   ├── LanguageContext.tsx
│   ├── language-context.ts
│   └── useLanguage.ts
│
├── pages/
│   ├── Home.tsx
│   ├── Routes.tsx
│   ├── RouteDetail.tsx
│   ├── Booking.tsx
│   ├── Reservations.tsx
│   ├── Login.tsx
│   └── Register.tsx
│
├── services/
│   └── api.ts
│
├── types/
│   └── api.types.ts
│
├── App.tsx
├── App.css
└── main.tsx
```

## API

La aplicación consume el servicio REST:

```text
https://yanethm-senderos-api.fly.dev/api/v1
```

La integración contempla consultas de rutas, información detallada, traducciones, autenticación y gestión de reservas.

Las solicitudes protegidas utilizan el token JWT mediante el encabezado `Authorization: Bearer`.

## Instalación y ejecución

### Requisitos

- Node.js
- npm
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/PamiloVillegas/huella.git
```

### 2. Ingresar al proyecto

```bash
cd huella
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://yanethm-senderos-api.fly.dev/api/v1
```

No publicar este archivo en el repositorio.

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

Vite iniciará el servidor local y mostrará la dirección de acceso en la terminal.

## Compilación para producción

Para verificar y generar la versión de producción:

```bash
npm run build
```

Para ejecutar una vista previa de la compilación:

```bash
npm run preview
```

## Repositorio

GitHub: https://github.com/PamiloVillegas/huella

## Despliegue

Aplicación desplegada mediante Vercel:

https://huella-eosin.vercel.app

---

**Huella — Senderos de Caldas**

Proyecto académico desarrollado con React, TypeScript y consumo de API REST.
