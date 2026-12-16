import { User } from './models/User.js';
import { Product } from './models/Product.js';

export const db = {
  users: [
    new User({ name: 'Иван Петров', email: 'ivan@example.com' }),
    new User({ name: 'Анна Смирнова', email: 'anna@example.com' }),
  ],
  products: [
    new Product({ title: 'Клавиатура', price: 2500, stock: 10 }),
    new Product({ title: 'Мышь', price: 1200, stock: 25 }),
    new Product({ title: 'Монитор', price: 15990, stock: 3 }),
  ],
  orders: [],
};
