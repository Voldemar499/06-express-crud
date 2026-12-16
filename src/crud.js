import { db } from './db.js';
import { User } from './models/User.js';
import { Product } from './models/Product.js';
import { Order } from './models/Order.js';

function createCrud(collection, Model) {
  return {
    getAll: () => collection,
    getById: (id) => collection.find((item) => item.id === Number(id)),
    create(data) {
      const item = new Model(data);
      collection.push(item);
      return item;
    },
    update(id, data) {
      const item = this.getById(id);
      return item ? item.update(data) : undefined;
    },
    remove(id) {
      const index = collection.findIndex((item) => item.id === Number(id));
      if (index === -1) return false;
      collection.splice(index, 1);
      return true;
    },
  };
}

export const usersCrud = createCrud(db.users, User);
export const productsCrud = createCrud(db.products, Product);
export const ordersCrud = createCrud(db.orders, Order);

export function buildOrderItems(rawItems = []) {
  const items = [];
  for (const { productId, quantity = 1 } of rawItems) {
    const product = productsCrud.getById(productId);
    if (!product) throw new Error(`Товар с id=${productId} не найден`);
    items.push({ productId: product.id, title: product.title, price: product.price, quantity: Number(quantity) });
  }
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { items, total };
}
