export class Product {
  static nextId = 1;

  constructor({ title, price, stock = 0 }) {
    this.id = Product.nextId++;
    this.title = title;
    this.price = Number(price);
    this.stock = Number(stock);
  }

  update({ title, price, stock }) {
    if (title !== undefined) this.title = title;
    if (price !== undefined) this.price = Number(price);
    if (stock !== undefined) this.stock = Number(stock);
    return this;
  }
}
