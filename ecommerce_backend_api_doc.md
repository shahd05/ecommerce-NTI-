E-Commerce Backend API Documentation

هذا المشروع يوفر Backend كامل لنظام E-Commerce باستخدام Node.js, Express, و MongoDB (Mongoose) لإدارة المستخدمين، المنتجات، الكارت، والطلبات.

---

## Project Structure

nti-backend-pro/
│
├── db/
│   ├── dbConnection.js       # إعداد الاتصال بالداتابيز
│   └── models/
│       ├── user.model.js     # User Schema
│       ├── product.model.js  # Product Schema
│       ├── cart.model.js     # Cart Schema
│       └── order.model.js    # Order Schema
│
├── src/
│   ├── modules/
│   │   ├── user/
│   │   │   ├── user.controller.js
│   │   │   └── user.routes.js
│   │   ├── product/
│   │   │   ├── product.controller.js
│   │   │   └── product.routes.js
│   │   ├── cart/
│   │   │   ├── cart.controller.js
│   │   │   └── cart.routes.js
│   │   └── order/
│   │       ├── order.controller.js
│   │       └── order.routes.js
│   │
│   ├── middleware/
│   │   ├── checkEmail.js     # التحقق إذا كان الإيميل مسجل بالفعل
│   │   ├── verifyToken.js    # التحقق من JWT token
│   │   └── verifyAdmin.js    # التحقق إذا كان المستخدم Admin
│   │
│   └── utils/
│       ├── sendMail.js       # خدمة إرسال الإيميلات
│       └── emailTemplate.js  # قالب HTML للإيميلات
│
├── node_modules/
├── .env                      # لتخزين المتغيرات السرية
├── index.js                  # نقطة البداية للتطبيق
└── package.json

---

## Base Variables

- baseURL: http://localhost:4000
- authToken: التوكن الخاص بالمستخدم العادي بعد تسجيل الدخول
- adminToken: التوكن الخاص بالمستخدم Admin بعد تسجيل الدخول

---

## API Endpoints

### 1. Users Module - /users

| Function       | Method | Path           | Auth  | Body                            | Description                                        |
|----------------|--------|----------------|-------|---------------------------------|--------------------------------------------------|
| Register User  | POST   | /register      | None  | { "name", "email", "password" } | إنشاء حساب جديد وإرسال ايميل التحقق            |
| Login          | POST   | /login         | None  | { "email", "password" }      | تسجيل دخول المستخدم والحصول على authToken       |
| Verify Email   | GET    | /verify/:token | None  | -                               | تفعيل حساب المستخدم عند زيارة الرابط            |
| Get All Users  | GET    | /               | Admin | -                               | عرض جميع المستخدمين في النظام (Admin فقط)       |

### 2. Products Module - /products

| Function          | Method | Path   | Auth  | Body                           | Description                               |
|------------------|--------|--------|-------|--------------------------------|-------------------------------------------|
| List All Products | GET    | /      | None  | -                              | عرض جميع المنتجات المتاحة                  |
| Get Single Product| GET    | /:id   | None  | -                              | عرض تفاصيل منتج محدد                       |
| Create New Product| POST   | /      | Admin | { "name", "price", "stock", ... } | إضافة منتج جديد                            |
| Update Product    | PUT    | /:id   | Admin | { "name", "price", ... }    | تعديل بيانات منتج موجود                     |
| Delete Product    | DELETE | /:id   | Admin | -                              | حذف منتج                                   |

### 3. Cart Module - /cart

| Function             | Method | Path     | Auth | Body                          | Description                                   |
|---------------------|--------|----------|------|-------------------------------|-----------------------------------------------|
| Get Cart            | GET    | /        | User | -                             | عرض جميع عناصر الكارت للمستخدم الحالي         |
| Add to Cart         | POST   | /add     | User | { "productId", "quantity" } | إضافة منتج بالكمية المطلوبة للكارت           |
| Update Item Quantity| PUT    | /update  | User | { "productId", "quantity" } | تعديل كمية عنصر موجود في الكارت               |
| Remove from Cart    | DELETE | /remove  | User | { "productId" }             | حذف عنصر بالكامل من الكارت                     |
| Clear Cart          | DELETE | /clear   | User | -                             | حذف كل العناصر من الكارت                       |

### 4. Orders Module - /orders

| Function            | Method | Path      | Auth  | Body                       | Description                                    |
|--------------------|--------|-----------|-------|----------------------------|-----------------------------------------------|
| Create Order       | POST   | /create   | User  | -                          | تحويل محتويات الكارت إلى طلب شراء رسمي        |
| Get My Orders      | GET    | /me       | User  | -                          | عرض جميع الطلبات الخاصة بالمستخدم الحالي     |
| Get All Orders     | GET    | /all      | Admin | -                          | عرض كل الطلبات في النظام (Admin فقط)          |
| Update Order Status| PUT    | /:id      | Admin | { "status": "accepted" } | تعديل حالة الطلب (مثل pending, accepted)    |
| Delete Order       | DELETE | /:id      | Admin | -                          | حذف طلب من النظام                              |

