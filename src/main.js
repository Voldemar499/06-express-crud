import express from 'express';
import { usersCrud, productsCrud, ordersCrud, buildOrderItems } from './crud.js';

const app = express();
const PORT = 3000;

app.use(express.json());

function registerCrudRoutes(path, crud, validate = () => null) {
  app.get(path, (req, res) => res.json(crud.getAll()));

  app.get(`${path}/:id`, (req, res) => {
    const item = crud.getById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Не найдено' });
    res.json(item);
  });

  app.post(path, (req, res) => {
    const error = validate(req.body, true);
    if (error) return res.status(400).json({ message: error });
    res.status(201).json(crud.create(req.body));
  });

  app.put(`${path}/:id`, (req, res) => {
    const error = validate(req.body, false);
    if (error) return res.status(400).json({ message: error });
    const item = crud.update(req.params.id, req.body);
    if (!item) return res.status(404).json({ message: 'Не найдено' });
    res.json(item);
  });

  app.delete(`${path}/:id`, (req, res) => {
    if (!crud.remove(req.params.id)) return res.status(404).json({ message: 'Не найдено' });
    res.status(204).end();
  });
}

registerCrudRoutes('/users', usersCrud, (body, isNew) => {
  if (isNew && (!body.name || !body.email)) return 'Поля name и email обязательны';
  return null;
});

registerCrudRoutes('/products', productsCrud, (body, isNew) => {
  if (isNew && (!body.title || body.price === undefined)) return 'Поля title и price обязательны';
  if (body.price !== undefined && Number.isNaN(Number(body.price))) return 'price должен быть числом';
  return null;
});

app.post('/orders', (req, res) => {
  const { userId, items } = req.body;
  if (!usersCrud.getById(userId)) return res.status(400).json({ message: 'Пользователь не найден' });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Заказ должен содержать товары' });
  try {
    res.status(201).json(ordersCrud.create({ userId, ...buildOrderItems(items) }));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/orders/:id', (req, res) => {
  const data = { ...req.body };
  try {
    if (data.items) Object.assign(data, buildOrderItems(data.items));
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
  const order = ordersCrud.update(req.params.id, data);
  if (!order) return res.status(404).json({ message: 'Не найдено' });
  res.json(order);
});

registerCrudRoutes('/orders', ordersCrud);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
