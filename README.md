# Auth Demo – Angular + C#.NET API (JWT)

โปรเจกต์นี้เป็นตัวอย่างระบบ **Register / Login ด้วย JWT**
พัฒนาเพื่อทำแบบทดสอบ Technical Skill[ชุดที่ 2]

---

## Tech Stack

### Backend Api
- .NET 8 / ASP.NET Core Web API(Framework) เขียนด้วย C#.NET
- Entity Framework Core
- SQLite
- JWT Authentication
- BCrypt Password Hashing

### Frontend
- Angular (Standalone Components)
- Reactive Forms
- Angular Router
- JWT Interceptor
- Auth Guard

---

## System Flow

### 1) Register
- ผู้ใช้สมัครสมาชิกผ่านหน้า Register (Angular)
- Backend ตรวจสอบ username ซ้ำ
- Hash password ด้วย BCrypt
- บันทึกข้อมูลลง SQLite

### 2) Login
- ผู้ใช้ Login ด้วย username / password
- Backend ตรวจสอบข้อมูล
- สร้าง JWT Token และส่งกลับ
- Frontend เก็บ token ใน localStorage

### 3) Authorization
- Angular JWT Interceptor แนบ token ทุก request
- Auth Guard ป้องกัน route `/dashboard`
- หากไม่มี token → redirect ไป `/login`

### 4) Dashboard
- Decode JWT เพื่อแสดงชื่อผู้ใช้
- แสดงข้อความ `Welcome User : <username>`
- มีปุ่ม Logout

### 5) Logout
- ลบ JWT ออกจาก localStorage
- Redirect กลับหน้า Login

---

## Protected API

| Endpoint | Description |
|--------|------------|
| POST `/api/auth/register` | สมัครสมาชิก |
| POST `/api/auth/login` | Login + รับ JWT |
| GET `/api/auth/me` | ทดสอบ JWT (ต้อง login) |

---

## ▶️ How to Run

### Backend
```bash
dotnet restore
dotnet run

API จะรันที่:http://localhost:5153
Swagger: http://localhost:5153/swagger

### Frontend
npm install
ng serve

API จะรันที่:http://localhost:4200

#Notes
ใช้ JWT จริง (ไม่ mock)
Password ถูก hash ก่อนบันทึก
โครงสร้างแยก Service / Component ชัดเจน
เหมาะสำหรับ demo หรือ technical interview
