# Бэкенд на Express: CRUD для товаров, заказов и пользователей

Сущности описаны классами (`src/models`), «БД» — массивы в памяти (`src/db.js`), CRUD-функции — `src/crud.js`.


| Метод | Путь | Описание |
|---|---|---|
| GET | /users, /products, /orders | список |
| GET | /users/:id, /products/:id, /orders/:id | один элемент |
| POST | /users `{name, email}` | создать пользователя |
| POST | /products `{title, price, stock}` | создать товар |
| POST | /orders `{userId, items:[{productId, quantity}]}` | создать заказ (сумма считается автоматически) |
| PUT | /<сущность>/:id | изменить |
| DELETE | /<сущность>/:id | удалить |
