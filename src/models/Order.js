export class Order {
  static nextId = 1;

  constructor({ userId, items, total }) {
    this.id = Order.nextId++;
    this.userId = Number(userId);
    this.items = items;
    this.total = total;
    this.status = 'new';
    this.createdAt = new Date().toISOString();
  }

  update({ status, items, total }) {
    if (status !== undefined) this.status = status;
    if (items !== undefined) this.items = items;
    if (total !== undefined) this.total = total;
    return this;
  }
}
