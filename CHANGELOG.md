# Changelog

## [0.2.0] - 2026-07-02

### Added
- Configuración de shadcn/ui con componentes base
- Autenticación JWT con jose
- Validación de datos con Zod
- Middleware de autenticación
- Layout con sidebar de navegación
- Páginas de login y registro
- API routes para autenticación
- Estructura de carpetas profesional
- Tipos TypeScript globales
- Documentación del proyecto
- Configuración de pruebas con Jest

### Changed
- Actualizado tailwind.config.ts para shadcn/ui
- Actualizado globals.css con variables CSS
- Actualizado next.config.mjs
- Actualizado package.json con nuevas dependencias

### Components
- Button (shadcn/ui)
- Card (shadcn/ui)
- Input (shadcn/ui)
- Label (shadcn/ui)
- Form (shadcn/ui)
- Avatar (shadcn/ui)
- DropdownMenu (shadcn/ui)
- Sheet (shadcn/ui)
- ScrollArea (shadcn/ui)
- Separator (shadcn/ui)
- Badge (shadcn/ui)
- Skeleton (shadcn/ui)
- Toast (shadcn/ui)
- Toaster (shadcn/ui)
- Sidebar (custom)

### Lib
- auth.ts - Autenticación JWT
- db.ts - Conexión a base de datos
- schema.ts - Esquemas de base de datos
- utils.ts - Utilidades generales
- validations/auth.ts - Validaciones de autenticación

### Types
- User
- JWTPayload
- AuthResponse
- LoginCredentials
- RegisterData
- ApiResponse

### API Routes
- POST /api/auth/login
- POST /api/auth/register
- GET /api/auth/logout
- GET /api/auth/me

### Pages
- /login - Página de inicio de sesión
- /register - Página de registro
- / - Dashboard principal
- /tables - Explorador de tablas
- /tables/[tableName] - Detalle de tabla

### Middleware
- Autenticación JWT
- Protección de rutas
- Redirección a login

### Testing
- Configuración de Jest
- Pruebas de validación
- Guía de pruebas
