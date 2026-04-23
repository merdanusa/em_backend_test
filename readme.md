# User Service

REST API сервис для управления пользователями. Написан на Node.js + TypeScript, Express 5, MongoDB (Mongoose). Аутентификация через JWT.

---

## Стек

- **Node.js** + **TypeScript**
- **Express 5**
- **MongoDB** + **Mongoose**
- **JWT** — аутентификация
- **bcryptjs** — хэширование паролей

---

## Запуск

```bash
npm install
cp .env.example .env
npm run dev
```

Для сборки и запуска prod версии:

```bash
npm run build
npm start
```

---

## Переменные окружения

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname
JWT_SECRET=твой_секретный_ключ
JWT_EXPIRES_IN=7d
PORT=3000
```

---

## Эндпоинты

### Auth

| Метод | Путь                 | Описание    |
| ----- | -------------------- | ----------- |
| POST  | `/api/auth/register` | Регистрация |
| POST  | `/api/auth/login`    | Вход        |

### Users

Все маршруты требуют `Authorization: Bearer <token>`

| Метод | Путь                        | Доступ                     | Описание                    |
| ----- | --------------------------- | -------------------------- | --------------------------- |
| GET   | `/api/users/`               | admin                      | Список всех пользователей   |
| GET   | `/api/users/:id`            | admin или сам пользователь | Получить пользователя по ID |
| PATCH | `/api/users/:id/deactivate` | admin или сам пользователь | Деактивировать аккаунт      |

---

## Примеры запросов

**Регистрация**

```json
POST /api/auth/register
{
  "fullName": "Иван Иванов",
  "birthDate": "1995-06-15",
  "email": "ivan@example.com",
  "password": "secret123"
}
```

**Вход**

```json
POST /api/auth/login
{
  "email": "ivan@example.com",
  "password": "secret123"
}
```

---

## Структура проекта

```
src/
├── config/         # Подключение к БД
├── controllers/    # Обработка запросов
├── middleware/     # Аутентификация, обработка ошибок
├── models/         # Mongoose схемы
├── routes/         # Роуты
├── services/       # Бизнес-логика
├── types/          # TypeScript типы
└── utils/          # AppError, catchAsync
```
