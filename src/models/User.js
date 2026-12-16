export class User {
  static nextId = 1;

  constructor({ name, email }) {
    this.id = User.nextId++;
    this.name = name;
    this.email = email;
    this.createdAt = new Date().toISOString();
  }

  update({ name, email }) {
    if (name !== undefined) this.name = name;
    if (email !== undefined) this.email = email;
    return this;
  }
}
