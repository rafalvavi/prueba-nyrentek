# Guía de Configuración Rápida

## Nota Importante: Versión de PHP

Este proyecto Laravel 12 requiere **PHP 8.2 o superior**. Si estás ejecutando PHP 8.1.32 (como se detectó), necesitarás:

1. **Actualizar PHP en Laragon:**
   - Descargar PHP 8.2+ desde el menú de Laragon
   - Cambiar a la versión más nueva de PHP
   - Reiniciar Laragon

2. **Alternativa: Modificar temporalmente composer.json (no recomendado para producción):**
   ```json
   "require": {
       "php": "^8.1",
       ...
   }
   ```

## Comandos de Configuración Rápida

Después de asegurar PHP 8.2+, ejecuta estos comandos en orden:

```bash
# 1. Instalar dependencias
composer install
npm install

# 2. Configurar entorno
copy .env.example .env
php artisan key:generate

# 3. Configurar base de datos
php artisan migrate

# 4. Construir frontend
npm run build

# 5. Iniciar servidores
php artisan serve
# En otra terminal: npm run dev
```

## Probar la Aplicación

1. Visita `http://localhost:8000`
2. Registra una nueva cuenta
3. Crea algunas tareas
4. Prueba la funcionalidad:
   - Crear tareas
   - Editar tareas
   - Marcar como completadas/pendientes
   - Eliminar tareas
   - Filtrar por estado

## Solución de Problemas

- **Error de Versión PHP**: Actualizar a PHP 8.2+
- **Errores Vue/Node**: Ejecutar `npm install` y asegurar Node.js 18+
- **Errores de Base de Datos**: Asegurar que SQLite esté disponible o configurar MySQL/PostgreSQL
- **Errores de Permisos**: Verificar permisos de archivos en storage/ y bootstrap/cache/
