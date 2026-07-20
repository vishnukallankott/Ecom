import pool from '../lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User {
  id: number;
  mobile: string;
  password?: string;
  created_at: Date;
}

export class UserModel {
  static async findByMobile(mobile: string): Promise<User | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, mobile, password, created_at FROM users WHERE mobile = ?',
      [mobile]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0] as User;
  }

  static async create(mobile: string, passwordHash: string): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO users (mobile, password) VALUES (?, ?)',
      [mobile, passwordHash]
    );

    return result.insertId;
  }
}
