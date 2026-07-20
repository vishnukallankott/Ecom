import db from '../lib/db';

export interface Brand {
  id: number;
  name: string;
  logo_url?: string;
  product_count: number;
}

export class BrandModel {
  static async getAllWithCounts(): Promise<Brand[]> {
    const query = `
      SELECT b.id, b.name, b.logo_url, COUNT(p.id) as product_count
      FROM brands b
      LEFT JOIN products p ON p.brand_id = b.id
      GROUP BY b.id, b.name, b.logo_url
      ORDER BY b.name ASC
    `;
    const [rows] = await db.query(query);
    return rows as Brand[];
  }

  static async create(name: string, logoUrl?: string): Promise<number> {
    const query = 'INSERT INTO brands (name, logo_url) VALUES (?, ?)';
    const [result] = await db.query(query, [name, logoUrl || null]);
    return (result as any).insertId;
  }

  static async update(id: number, name: string, logoUrl?: string): Promise<void> {
    const query = 'UPDATE brands SET name = ?, logo_url = ? WHERE id = ?';
    await db.query(query, [name, logoUrl || null, id]);
  }

  static async delete(id: number): Promise<void> {
    const query = 'DELETE FROM brands WHERE id = ?';
    await db.query(query, [id]);
  }
}
