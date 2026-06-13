# TOSTAO - Sistema de Gestión de Inventario y Ventas

Sistema integral de gestión diseñado para administrar inventario, ventas, pedidos y usuarios con roles diferenciados.

## 🚀 Características

- **Gestión de Inventario**: Control completo de productos y niveles de stock
- **Sistema de Ventas**: Registro y seguimiento de transacciones
- **Panel de Reportes**: Visualización de métricas y análisis de ventas con gráficos
- **Multi-Usuario**: 4 roles de usuario con permisos específicos
- **Diseño Responsive**: Interfaz moderna y adaptable a dispositivos móviles

## 👥 Roles del Sistema

### 1. **Administrador**
- Dashboard con KPIs de ventas y alertas de stock
- Gestión completa de usuarios
- Control de inventario (CRUD de productos)
- Reportes de ventas con gráficos y análisis

### 2. **Empleado**
- Registro de nuevas ventas
- Historial de ventas propias
- Vista rápida de métricas del día

### 3. **Cliente**
- Exploración del catálogo de productos
- Sistema de carrito de compras
- Gestión de pedidos
- Seguimiento de estado de órdenes

### 4. **Proveedor**
- Registro de productos ofrecidos
- Gestión de catálogo propio
- Envío de cotizaciones

## 🛠 Tecnologías

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **Estilos**: Tailwind CSS v4
- **Gestión de Estado**: Zustand
- **Iconos**: Lucide React
- **Gráficos**: Recharts
- **Fechas**: date-fns

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🔐 Cuentas de Prueba

El sistema incluye cuentas de demostración para cada rol:

| Rol | Email | Contraseña |
|-----|-------|-----------|
| **Admin** | admin@tostao.com | cualquiera |
| **Empleado** | empleado@tostao.com | cualquiera |
| **Cliente** | cliente@tostao.com | cualquiera |
| **Proveedor** | proveedor@tostao.com | cualquiera |

> **Nota**: Este es un prototipo. La autenticación es simulada con datos mock.

## 📱 Estructura de Rutas

```
/                    → Landing page
/login               → Página de autenticación

/admin               → Dashboard administrativo
/admin/users         → Gestión de usuarios
/admin/inventory     → Gestión de inventario
/admin/reports       → Reportes y análisis

/employee            → Dashboard de empleado
/employee/sales/new  → Registrar nueva venta
/employee/sales/history → Historial de ventas

/client              → Dashboard de cliente
/client/catalog      → Catálogo de productos
/client/orders       → Mis pedidos

/provider            → Dashboard de proveedor
/provider/catalog    → Mi catálogo de productos
```

## 🎨 Paleta de Colores

- **Primario**: Azul (#1E3A8A)
- **Blanco**: White (#FFFFFF)
- **Gris Claro**: Light Gray (#F3F4F6)

## 📊 Funcionalidades por Módulo

### Admin
- ✅ KPIs en tiempo real (ventas del día, productos en inventario, pedidos pendientes)
- ✅ Alertas de stock bajo
- ✅ CRUD completo de productos
- ✅ CRUD completo de usuarios
- ✅ Gráficos de ventas por fecha y método de pago
- ✅ Tablas interactivas con ordenamiento

### Empleado
- ✅ Formulario de nueva venta con selección de productos
- ✅ Carrito de compra
- ✅ Actualización automática del inventario
- ✅ Historial completo de ventas realizadas
- ✅ Filtros por método de pago

### Cliente
- ✅ Catálogo de productos con filtros
- ✅ Sistema de carrito
- ✅ Creación de pedidos
- ✅ Seguimiento de estado de órdenes (pendiente, procesando, enviado, entregado)
- ✅ Historial de compras

### Proveedor
- ✅ Formulario de registro de productos
- ✅ Gestión de catálogo
- ✅ Envío de cotizaciones al sistema

## 🏗 Arquitectura

```
src/
├── app/                    # Rutas de Next.js (App Router)
│   ├── admin/             # Rutas del administrador
│   ├── employee/          # Rutas del empleado
│   ├── client/            # Rutas del cliente
│   ├── provider/          # Rutas del proveedor
│   └── login/             # Autenticación
├── components/            # Componentes reutilizables
│   └── dashboard/         # Componentes específicos del dashboard
├── store/                 # Zustand stores (gestión de estado)
│   ├── useAuthStore.ts
│   ├── useInventoryStore.ts
│   ├── useSalesStore.ts
│   └── useOrderStore.ts
└── middleware.ts          # Middleware de Next.js
```

## 📝 Notas de Desarrollo

### Datos Mock
Todos los datos son simulados y se almacenan en memoria (Zustand stores). Los datos incluyen:
- 10 productos iniciales con diferentes categorías
- 5 ventas de ejemplo
- 5 pedidos de ejemplo
- 4 usuarios (uno por cada rol)

### Protección de Rutas
Cada layout de dashboard (`admin`, `employee`, `client`, `provider`) incluye verificación del rol del usuario autenticado. Si el usuario no tiene el rol correcto, es redirigido a `/login`.

### Estado Global
Zustand maneja todo el estado de la aplicación:
- **Auth**: Usuario actual y sesión
- **Inventory**: Productos y stock
- **Sales**: Historial de ventas
- **Orders**: Pedidos de clientes y carrito

## 🎯 Próximas Mejoras

- [ ] Integración con backend real
- [ ] Autenticación con NextAuth.js
- [ ] Base de datos (PostgreSQL/MongoDB)
- [ ] API REST para operaciones CRUD
- [ ] Notificaciones en tiempo real
- [ ] Exportación de reportes (PDF/Excel)
- [ ] Sistema de roles y permisos más granular
- [ ] Dashboard móvil nativo

## 📸 Screenshots

El sistema incluye las siguientes pantallas listas para capturas:
1. Landing page con información del sistema
2. Login con selector de rol
3. Dashboard administrativo con KPIs
4. Gestión de usuarios
5. Gestión de inventario
6. Reportes con gráficos
7. Registro de ventas (empleado)
8. Catálogo de productos (cliente)
9. Gestión de pedidos
10. Panel de proveedor

## 🤝 Contribución

Este es un proyecto académico/prototipo para demostración de un sistema de gestión completo.

## 📄 Licencia

MIT

---

**Desarrollado con ❤️ usando Next.js, React y TailwindCSS**
