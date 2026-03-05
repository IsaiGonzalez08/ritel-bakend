# Retail Backend - Sistema de Devoluciones

Backend para e-commerce con sistema de devoluciones de productos.

## Stack Tecnológico

- **NestJS** - Framework backend
- **TypeScript** - Lenguaje
- **Prisma** - ORM
- **PostgreSQL** - Base de datos

## Instalación

```bash
npm install
```

## Configuración

Crear archivo `.env` con:

```env
DATABASE_URL="postgresql://user:password@host:port/database"
```

## Scripts Disponibles

```bash
# Desarrollo
npm run dev                 # Iniciar servidor en modo desarrollo

# Base de datos
npm run prisma:generate     # Generar cliente de Prisma
npm run prisma:migrate      # Ejecutar migraciones
npm run db:seed            # Poblar base de datos con datos de prueba

# Producción
npm run build              # Compilar TypeScript
npm start                  # Iniciar servidor en producción
```

## Datos de Prueba

Después de ejecutar `npm run db:seed`:

**Usuario 1:** `juan.perez@example.com`
- `TKT-2024-001` - Laptop, Mouse, Teclado (Tarjeta)
- `TKT-2024-002` - Monitor (Puntos)
- `TKT-2024-003` - Webcams (Efectivo)

**Usuario 2:** `maria.garcia@example.com`
- `TKT-2024-004` - iPhone, AirPods (Ya tiene devolución)

## API Endpoints

### 1. Buscar Orden (Paso 1)

```http
GET /api/orders/lookup?email=juan.perez@example.com&ticketNumber=TKT-2024-001
```

**Respuesta:**
```json
{
  "id": "order_001",
  "ticketNumber": "TKT-2024-001",
  "totalAmount": 2500,
  "paymentMethod": "CARD",
  "cardLast4": "4242",
  "user": {
    "email": "juan.perez@example.com",
    "pointsBalance": 5000
  },
  "items": [
    {
      "id": "item_001",
      "productName": "Laptop Dell XPS 15",
      "price": 1500,
      "quantity": 1
    }
  ]
}
```

### 2. Crear Solicitud de Devolución (Pasos 2-4)

```http
POST /api/returns
Content-Type: application/json

{
  "orderId": "order_001",
  "refundMethod": "ORIGINAL_PAYMENT",
  "items": [
    {
      "orderItemId": "item_002",
      "reason": "DEFECTIVE",
      "refundAmount": 200
    }
  ]
}
```

**Razones de devolución disponibles:**
- `DEFECTIVE` - Producto defectuoso
- `WRONG_SIZE` - Talla incorrecta
- `NOT_AS_DESCRIBED` - No coincide con descripción
- `CHANGED_MIND` - Cambio de opinión
- `ARRIVED_LATE` - Llegó tarde
- `OTHER` - Otra razón

**Métodos de reembolso:**
- `ORIGINAL_PAYMENT` - Devolver a tarjeta original
- `STORE_CREDIT` - Puntos de la tienda

### 3. Ver Resumen de Devolución (Paso 5)

```http
GET /api/returns/{returnId}
```

### 4. Aprobar Devolución (Admin)

```http
PATCH /api/returns/{returnId}/approve
```

### 5. Completar Reembolso (Admin)

```http
PATCH /api/returns/{returnId}/complete
```

### 6. Listar Todas las Devoluciones

```http
GET /api/returns
```

## Flujo Completo de Devolución

### Ejemplo con cURL:

```bash
# 1. Buscar orden
curl "http://localhost:3000/api/orders/lookup?email=juan.perez@example.com&ticketNumber=TKT-2024-001"

# 2. Crear devolución
curl -X POST http://localhost:3000/api/returns \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "order_001",
    "refundMethod": "STORE_CREDIT",
    "items": [
      {
        "orderItemId": "item_002",
        "reason": "DEFECTIVE",
        "refundAmount": 200
      }
    ]
  }'

# 3. Ver resumen (usar el ID retornado)
curl http://localhost:3000/api/returns/{returnId}

# 4. Aprobar devolución
curl -X PATCH http://localhost:3000/api/returns/{returnId}/approve

# 5. Completar reembolso
curl -X PATCH http://localhost:3000/api/returns/{returnId}/complete
```

## Estados de Devolución

- `PENDING` - Solicitud creada, esperando aprobación
- `APPROVED` - Aprobada, esperando procesamiento
- `COMPLETED` - Reembolso completado
- `CANCELLED` - Cancelada

## Estructura del Proyecto

```
retail-backend/
├── src/
│   ├── main.ts                 # Punto de entrada
│   ├── app.module.ts           # Módulo principal
│   ├── prisma/                 # Módulo de Prisma
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── orders/                 # Módulo de órdenes
│   │   ├── orders.module.ts
│   │   ├── orders.controller.ts
│   │   └── orders.service.ts
│   └── returns/                # Módulo de devoluciones
│       ├── returns.module.ts
│       ├── returns.controller.ts
│       ├── returns.service.ts
│       └── dto/
│           └── create-return.dto.ts
├── prisma/
│   ├── schema.prisma           # Schema de base de datos
│   ├── seed.ts                 # Datos de prueba
│   └── migrations/             # Migraciones
└── lib/
    └── prisma.ts               # Cliente de Prisma
```

## Iniciar Servidor

```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000/api`
