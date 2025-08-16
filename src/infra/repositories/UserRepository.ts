import { Knex } from "knex";

export class UserRepository {
  constructor(private readonly connection: Knex) {}

  async create(data: { name: string; email: string; password: string; role: string }) {
    const [user] = await this.connection('users').insert(data).returning('*');
    return user;
  }

  async findByEmail(email: string) {
    const [user] = await this.connection('users').where('email', email).first();
    return user;
  }

  async findAll() {
    const users = await this.connection('users').select('*');
    return users;
  }
}