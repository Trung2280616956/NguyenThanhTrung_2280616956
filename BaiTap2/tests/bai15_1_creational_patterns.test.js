/**
 * Tests cho Bài 15.1: Creational Patterns
 */

const {
  DatabaseConnection,
  UserFactory,
  QueryBuilder
} = require('../src/bai15_1_creational_patterns');

describe('Bài 15.1: Creational Patterns', () => {
  describe('Singleton: DatabaseConnection', () => {
    it('Nên tạo instance duy nhất', () => {
      const db1 = new DatabaseConnection('localhost', 5432);
      const db2 = new DatabaseConnection('other-host', 3306);
      expect(db1).toBe(db2);
      expect(db1.host).toBe('localhost');
    });

    it('Nên connect/disconnect', () => {
      const db = DatabaseConnection.getInstance();
      expect(db.connect()).toContain('Connected');
      expect(db.connected).toBe(true);
      expect(db.disconnect()).toBe('Disconnected');
    });
  });

  describe('Factory: UserFactory', () => {
    it('Nên tạo regular user', () => {
      const user = UserFactory('Alice', 'alice@test.com');
      expect(user.role).toBe('user');
      expect(user.permissions).toEqual(['read']);
    });

    it('Nên tạo admin user', () => {
      const admin = UserFactory('Bob', 'bob@test.com', 'admin');
      expect(admin.role).toBe('admin');
      expect(admin.permissions).toContain('write');
    });
  });

  describe('Builder: QueryBuilder', () => {
    it('Nên build SELECT từ table', () => {
      const query = new QueryBuilder('users').build();
      expect(query).toBe('SELECT * FROM users');
    });

    it('Nên chain select/where/orderBy/limit', () => {
      const query = new QueryBuilder('products')
        .select('id', 'name', 'price')
        .where('price > 100')
        .orderBy('name', 'DESC')
        .limit(10)
        .build();
      expect(query).toContain('SELECT id, name, price FROM products');
      expect(query).toContain('WHERE price > 100');
      expect(query).toContain('ORDER BY name DESC');
      expect(query).toContain('LIMIT 10');
    });
  });
});
