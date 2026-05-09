# 🍊 FruitDash Microservices

A complete **fruit marketplace** built with Spring Boot microservices and a React frontend.

---

## 📁 Project Structure

```
FruitDash-Microservices/
│
├── pom.xml                  ← Parent Maven POM (ties all services together)
│
├── discovery-server/        ← Eureka Service Registry (port 8761)
├── api-gateway/             ← API Gateway - single entry point (port 8080)
├── auth-service/            ← JWT auth: register + login (port 8081)
├── inventory-service/       ← Fruit catalog management (port 8082)
├── order-service/           ← Order placement and history (port 8083)
│
└── frontend/                ← React + Vite + Tailwind UI (port 5173)
```

---

## 🏗️ Architecture

```
[React Frontend :5173]
        │
        ▼
[API Gateway :8080]           ← Single entry point for all requests
    │       │       │
    ▼       ▼       ▼
[Auth]  [Inventory] [Orders]  ← Independent microservices
:8081    :8082       :8083
    │       │       │
    ▼       ▼       ▼
[fruitdash_auth] [fruitdash_inventory] [fruitdash_orders]  ← Separate MySQL DBs
                       ▲
                       │ (OpenFeign)
                    [Orders] ─────────────────────────────┘
                    
All services register with → [Eureka Discovery :8761]
```

---

## ⚙️ Tech Stack

| Layer      | Technology                            |
|------------|---------------------------------------|
| Backend    | Java 21, Spring Boot 3.2.5            |
| Security   | Spring Security + JWT (JJWT 0.11.5)   |
| Database   | MySQL 8.x (3 separate databases)      |
| Discovery  | Netflix Eureka                        |
| Gateway    | Spring Cloud Gateway                  |
| Feign      | OpenFeign (inter-service HTTP calls)  |
| Frontend   | React 18 + Vite + Tailwind CSS        |
| HTTP Client| Axios                                 |

---

## 🗄️ Step 1: MySQL Setup

Open MySQL and run these commands:

```sql
-- Create the three databases
CREATE DATABASE fruitdash_auth;
CREATE DATABASE fruitdash_inventory;
CREATE DATABASE fruitdash_orders;

-- Verify they were created
SHOW DATABASES;
```

> Tables are created automatically by Spring Boot's `spring.jpa.hibernate.ddl-auto=update`

---

## 🔧 Step 2: Configure Database Password

Open each service's `application.properties` and update:

```properties
spring.datasource.password=your_mysql_password
```

Files to update:
- `auth-service/src/main/resources/application.properties`
- `inventory-service/src/main/resources/application.properties`
- `order-service/src/main/resources/application.properties`

> ⚠️ Also update the `jwt.secret` in all three files — use the SAME secret everywhere!

---

## 🚀 Step 3: Run All Backend Services

**IMPORTANT: Start services in this exact order!**

Open 4 separate terminal windows:

### Terminal 1 — Discovery Server (Start First!)
```bash
cd FruitDash-Microservices/discovery-server
mvn spring-boot:run
```
Wait until you see: `Started DiscoveryServerApplication`
Then open: http://localhost:8761 — you'll see the Eureka dashboard.

### Terminal 2 — API Gateway
```bash
cd FruitDash-Microservices/api-gateway
mvn spring-boot:run
```

### Terminal 3 — Auth Service
```bash
cd FruitDash-Microservices/auth-service
mvn spring-boot:run
```

### Terminal 4 — Inventory Service
```bash
cd FruitDash-Microservices/inventory-service
mvn spring-boot:run
```

### Terminal 5 — Order Service
```bash
cd FruitDash-Microservices/order-service
mvn spring-boot:run
```

After all are started, go to http://localhost:8761 and you should see:
- `AUTH-SERVICE`
- `INVENTORY-SERVICE`
- `ORDER-SERVICE`
- `API-GATEWAY`
all registered.

---

## 🌐 Step 4: Run Frontend

```bash
cd FruitDash-Microservices/frontend
npm install
npm run dev
```

Open: **http://localhost:5173**

---

## 🔑 Authentication Flow

```
1. User → POST /auth/register  →  Creates account, returns JWT token
2. User → POST /auth/login     →  Returns JWT token
3. Frontend stores token in localStorage
4. All subsequent requests include: Authorization: Bearer <token>
5. Each service validates the JWT signature using the shared secret
6. Spring Security allows/blocks based on role (ADMIN or USER)
```

---

## 📡 API Endpoints

All requests go through the gateway at **http://localhost:8080**

### Auth Service

| Method | Endpoint         | Auth | Description              |
|--------|-----------------|------|--------------------------|
| POST   | /auth/register  | ❌   | Create a new account     |
| POST   | /auth/login     | ❌   | Login and get JWT token  |
| GET    | /auth/health    | ❌   | Health check             |

**Register example:**
```bash
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@fruitdash.com",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

**Login example:**
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@fruitdash.com",
    "password": "admin123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "email": "admin@fruitdash.com",
  "name": "Admin User",
  "role": "ADMIN"
}
```

---

### Inventory Service

| Method | Endpoint             | Role        | Description           |
|--------|---------------------|-------------|----------------------|
| GET    | /inventory           | ADMIN+USER  | Get all fruits       |
| GET    | /inventory/{id}      | ADMIN+USER  | Get fruit by ID      |
| POST   | /inventory           | ADMIN only  | Add new fruit        |
| PUT    | /inventory/{id}      | ADMIN only  | Update fruit         |
| DELETE | /inventory/{id}      | ADMIN only  | Delete fruit         |

**Get all fruits (with token):**
```bash
curl http://localhost:8080/inventory \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Add fruit (Admin only):**
```bash
curl -X POST http://localhost:8080/inventory \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mango",
    "price": 2.99,
    "quantity": 100,
    "imageUrl": "https://example.com/mango.jpg"
  }'
```

---

### Order Service

| Method | Endpoint      | Role        | Description              |
|--------|--------------|-------------|--------------------------|
| POST   | /orders       | ADMIN+USER  | Place a new order        |
| GET    | /orders/my    | ADMIN+USER  | Get current user's orders|
| GET    | /orders/all   | ADMIN only  | Get all orders           |

**Place order:**
```bash
curl -X POST http://localhost:8080/orders \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fruitId": 1,
    "quantity": 3
  }'
```

**Get my orders:**
```bash
curl http://localhost:8080/orders/my \
  -H "Authorization: Bearer USER_TOKEN"
```

---

## 📋 Complete Testing Flow

Follow this sequence to test everything:

```bash
# 1. Register an Admin
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@test.com","password":"admin123","role":"ADMIN"}'

# Save the returned token as ADMIN_TOKEN

# 2. Register a User
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"user123","role":"USER"}'

# Save the returned token as USER_TOKEN

# 3. Admin adds a fruit
curl -X POST http://localhost:8080/inventory \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Mango","price":2.99,"quantity":50}'

# 4. User views fruits
curl http://localhost:8080/inventory \
  -H "Authorization: Bearer USER_TOKEN"

# 5. User places an order (fruitId from step 3 response)
curl -X POST http://localhost:8080/orders \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"fruitId":1,"quantity":5}'

# 6. User views their orders
curl http://localhost:8080/orders/my \
  -H "Authorization: Bearer USER_TOKEN"

# 7. Admin views ALL orders
curl http://localhost:8080/orders/all \
  -H "Authorization: Bearer ADMIN_TOKEN"

# 8. Test role protection (should return 403 Forbidden)
curl -X POST http://localhost:8080/inventory \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Apple","price":1.99,"quantity":30}'
```

---

## 🌍 URLs Summary

| Service             | URL                         |
|---------------------|-----------------------------|
| Frontend            | http://localhost:5173        |
| API Gateway         | http://localhost:8080        |
| Eureka Dashboard    | http://localhost:8761        |
| Auth Service        | http://localhost:8081        |
| Inventory Service   | http://localhost:8082        |
| Order Service       | http://localhost:8083        |

---

## 🧑‍💻 How Inter-Service Communication Works (OpenFeign)

When a user places an order, the **order-service** needs fruit details from **inventory-service**.

Without Feign, you'd write:
```java
// Manual HTTP call - lots of boilerplate
RestTemplate restTemplate = new RestTemplate();
HttpHeaders headers = new HttpHeaders();
headers.set("Authorization", authHeader);
HttpEntity<String> entity = new HttpEntity<>(headers);
ResponseEntity<FruitResponse> response = restTemplate.exchange(
    "http://inventory-service/inventory/" + fruitId,
    HttpMethod.GET, entity, FruitResponse.class
);
```

With Feign, it becomes:
```java
// Just call it like a local method!
FruitResponse fruit = inventoryClient.getFruitById(fruitId, authHeader);
```

Feign handles discovery (via Eureka), load balancing, and HTTP boilerplate automatically.

---

## 🐛 Troubleshooting

**"Connection refused" or services not finding each other?**
- Make sure discovery-server is running FIRST at port 8761
- Wait ~30 seconds after starting each service for Eureka registration

**"Invalid token" errors?**
- Make sure `jwt.secret` in all 3 services is IDENTICAL

**MySQL connection errors?**
- Check your MySQL is running: `mysql -u root -p`
- Verify the password in `application.properties`
- Make sure databases were created with `CREATE DATABASE` commands

**Port already in use?**
- Kill the process: `lsof -i :8081` then `kill -9 <PID>`

---

## 👥 Roles & Permissions Summary

| Feature           | USER | ADMIN |
|-------------------|------|-------|
| View fruits       | ✅   | ✅    |
| Place orders      | ✅   | ✅    |
| View own orders   | ✅   | ✅    |
| Add fruits        | ❌   | ✅    |
| Edit fruits       | ❌   | ✅    |
| Delete fruits     | ❌   | ✅    |
| View ALL orders   | ❌   | ✅    |
| Dashboard stats   | ❌   | ✅    |
