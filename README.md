# Todo List - Nyrentek

Prueba tecnica para Nyrentek. Una aplicación simple con Laravel 12 y Vue.js 3 que permite a los usuarios registrarse, iniciar sesión y gestionar sus listas de tareas personales.

## Características

- **Autenticación de Usuario**: Sistema seguro de registro e inicio de sesión
- **Gestión de Tareas**: Operaciones CRUD completas para tareas
- **Estado de Tareas**: Marcar tareas como completadas o pendientes
- **Diseño Responsivo**: Construido con Bootstrap 5 para interfaz compatible con móviles
- **Actualizaciones en Tiempo Real**: Interfaz dinámica con Vue.js
- **Seguridad**: Protegido contra vulnerabilidades comunes (XSS, CSRF, Inyección SQL)
- **Validación de Formularios**: Validación tanto en frontend como backend

## Stack Tecnológico

### Backend
- **Laravel 12**: Framework PHP
- **SQLite**: Base de datos (se puede cambiar fácilmente a MySQL/PostgreSQL)
- **Laravel Sanctum**: Autenticación API (basada en sesiones)

### Frontend
- **Vue.js 3**: Framework JavaScript
- **Vue Router**: Enrutamiento del lado del cliente
- **Bootstrap 5**: Framework CSS
- **Axios**: Cliente HTTP
- **Vite**: Herramienta de construcción

## Requisitos

- PHP 8.2 o superior
- Composer
- Node.js 18+ y npm
- SQLite (o MySQL/PostgreSQL si se prefiere)

## Instalación y Configuración

### 1. Clonar e Instalar Dependencias

```bash
# Clonar el repositorio (si es desde git)
git clone <repository-url>
cd prueba-nyrentek

# Instalar dependencias PHP
composer install

# Instalar dependencias Node.js
npm install
```

### 2. Configuración del Entorno

```bash
# Copiar archivo de entorno
cp .env.example .env

# Generar clave de aplicación
php artisan key:generate
```

### 3. Configuración de Base de Datos

La aplicación usa SQLite por defecto. El archivo de base de datos se creará automáticamente.

```bash
# Crear archivo de base de datos (si se usa SQLite)
touch database/database.sqlite

# Ejecutar migraciones
php artisan migrate
```

**Alternativa: Usar MySQL/PostgreSQL**

Si prefieres MySQL o PostgreSQL, actualiza tu archivo `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo_app
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### 4. Construir Assets del Frontend

```bash
# Construir para desarrollo
npm run dev

# O construir para producción
npm run build
```

### 5. Iniciar la Aplicación

```bash
# Iniciar servidor de desarrollo Laravel
php artisan serve

# En otra terminal, iniciar servidor dev de Vite (para desarrollo)
npm run dev
```

La aplicación estará disponible en `http://localhost:8000`

## Uso

1. **Registro**: Crear una nueva cuenta en `/register`
2. **Inicio de Sesión**: Iniciar sesión en tu cuenta en `/login`
3. **Gestionar Tareas**: 
   - Crear nuevas tareas usando el botón "Agregar Tarea"
   - Editar tareas haciendo clic en el menú desplegable de cada tarea
   - Marcar tareas como completadas/pendientes
   - Eliminar tareas cuando ya no sean necesarias
   - Filtrar tareas por estado (Todas, Pendientes, Completadas)

## Endpoints de la API

### Autenticación
- `POST /api/register` - Registro de usuario
- `POST /api/login` - Inicio de sesión de usuario
- `POST /api/logout` - Cierre de sesión de usuario
- `GET /api/user` - Obtener usuario autenticado

### Tareas
- `GET /api/tasks` - Obtener tareas del usuario
- `POST /api/tasks` - Crear nueva tarea
- `GET /api/tasks/{id}` - Obtener tarea específica
- `PUT /api/tasks/{id}` - Actualizar tarea
- `DELETE /api/tasks/{id}` - Eliminar tarea
- `POST /api/tasks/{id}/toggle` - Alternar estado de completado de tarea

## Características de Seguridad

- **Protección CSRF**: Todos los formularios incluyen tokens CSRF
- **Prevención XSS**: Sanitización de entrada y escape de salida
- **Protección contra Inyección SQL**: Eloquent ORM con vinculación de parámetros
- **Autenticación**: Autenticación basada en sesiones con middleware apropiado
- **Autorización**: Autorización basada en políticas para acceso a tareas
- **Headers de Seguridad**: Middleware personalizado agrega headers de seguridad
- **Validación de Entrada**: Validación integral de formularios tanto en frontend como backend

## Estructura del Proyecto

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── AuthController.php
│   │   └── TaskController.php
│   ├── Middleware/
│   │   └── SecurityHeaders.php
│   └── Requests/
│       └── TaskRequest.php
├── Models/
│   ├── Task.php
│   └── User.php
└── Policies/
    └── TaskPolicy.php

resources/
├── js/
│   ├── components/
│   │   ├── App.vue
│   │   ├── Dashboard.vue
│   │   ├── Login.vue
│   │   └── Register.vue
│   ├── app.js
│   └── bootstrap.js
├── css/
│   └── app.css
└── views/
    └── app.blade.php
```

## Notas de Desarrollo

- La aplicación usa el sistema de autenticación integrado de Laravel
- Los componentes Vue.js son componentes de archivo único con CSS con alcance
- Bootstrap 5 se usa para diseño responsivo
- Axios está configurado con tokens CSRF y URL base
- La aplicación sigue las convenciones de API RESTful

## Licencia

Este proyecto es software de código abierto licenciado bajo la [licencia MIT](https://opensource.org/licenses/MIT).
