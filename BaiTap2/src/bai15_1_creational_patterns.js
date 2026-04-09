/**
 * Bài 15.1: Creational Patterns
 */

/**
 * Singleton: DatabaseConnection
 * Chỉ có một instance duy nhất
 */
class DatabaseConnection {
  static #instance = null;

  constructor(host, port) {
    if (DatabaseConnection.#instance) {
      return DatabaseConnection.#instance;
    }
    this.host = host;
    this.port = port;
    this.connected = false;
    DatabaseConnection.#instance = this;
  }

  connect() {
    this.connected = true;
    return `Connected to ${this.host}:${this.port}`;
  }

  disconnect() {
    this.connected = false;
    return 'Disconnected';
  }

  static getInstance() {
    return DatabaseConnection.#instance;
  }
}

/**
 * Factory: User types (User, Admin)
 */
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.role = 'user';
    this.permissions = ['read'];
  }

  getInfo() {
    return `${this.name} (${this.role})`;
  }
}

class Admin {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.role = 'admin';
    this.permissions = ['read', 'write', 'delete'];
  }

  getInfo() {
    return `${this.name} (${this.role})`;
  }
}

/**
 * Factory function to create users
 */
function UserFactory(name, email, role = 'user') {
  if (role === 'admin') {
    return new Admin(name, email);
  }
  return new User(name, email);
}

/**
 * Builder: QueryBuilder for SQL-like queries
 */
class QueryBuilder {
  constructor(table) {
    this.table = table;
    this._select = ['*'];
    this._where = [];
    this._orderBy = null;
    this._limit = null;
  }

  select(...columns) {
    this._select = columns.length ? columns : ['*'];
    return this;
  }

  where(condition) {
    this._where.push(condition);
    return this;
  }

  orderBy(field, direction = 'ASC') {
    this._orderBy = `${field} ${direction}`;
    return this;
  }

  limit(n) {
    this._limit = n;
    return this;
  }

  build() {
    let sql = `SELECT ${this._select.join(', ')} FROM ${this.table}`;
    if (this._where.length) {
      sql += ` WHERE ${this._where.join(' AND ')}`;
    }
    if (this._orderBy) {
      sql += ` ORDER BY ${this._orderBy}`;
    }
    if (this._limit) {
      sql += ` LIMIT ${this._limit}`;
    }
    return sql;
  }
}

module.exports = {
  DatabaseConnection,
  UserFactory,
  User,
  Admin,
  QueryBuilder
};
