import db from '../lib/db';

export interface ProductColor {
  color_name: string;
  hex_value: string;
}

export interface Product {
  id: number;
  brand_id: number;
  brand_name: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  rating: number;
  is_new_arrival: boolean;
  items_left: number | null;
  sizes: string[];
  colors: ProductColor[];
}

export interface ProductFilters {
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  search?: string;
  sort?: string;
}

export class ProductModel {
  static async getAll(filters: ProductFilters = {}): Promise<Product[]> {
    let query = `
      SELECT DISTINCT p.id, p.brand_id, b.name as brand_name, p.name, p.description, 
                      p.price, p.image_url, p.stock, p.rating, p.is_new_arrival, p.items_left
      FROM products p
      JOIN brands b ON p.brand_id = b.id
      LEFT JOIN product_sizes ps ON p.id = ps.product_id
      LEFT JOIN product_colors pc ON p.id = pc.product_id
      WHERE 1=1
    `;
    
    const params: any[] = [];

    // Filter by Brand
    if (filters.brands && filters.brands.length > 0) {
      const placeholders = filters.brands.map(() => '?').join(',');
      query += ` AND b.name IN (${placeholders})`;
      params.push(...filters.brands);
    }

    // Filter by Price Range
    if (filters.minPrice !== undefined) {
      query += ` AND p.price >= ?`;
      params.push(filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      query += ` AND p.price <= ?`;
      params.push(filters.maxPrice);
    }

    // Filter by Sizes
    if (filters.sizes && filters.sizes.length > 0) {
      const placeholders = filters.sizes.map(() => '?').join(',');
      query += ` AND ps.size IN (${placeholders})`;
      params.push(...filters.sizes);
    }

    // Filter by Colors
    if (filters.colors && filters.colors.length > 0) {
      const placeholders = filters.colors.map(() => '?').join(',');
      query += ` AND pc.color_name IN (${placeholders})`;
      params.push(...filters.colors);
    }

    // Filter by Search Query
    if (filters.search && filters.search.trim() !== '') {
      query += ` AND (p.name LIKE ? OR b.name LIKE ? OR p.description LIKE ?)`;
      const searchWildcard = `%${filters.search}%`;
      params.push(searchWildcard, searchWildcard, searchWildcard);
    }

    // Sorting
    const sort = filters.sort || 'popular';
    if (sort === 'price-low-high') {
      query += ` ORDER BY p.price ASC`;
    } else if (sort === 'price-high-low') {
      query += ` ORDER BY p.price DESC`;
    } else if (sort === 'newest') {
      query += ` ORDER BY p.is_new_arrival DESC, p.id DESC`;
    } else {
      // popular
      query += ` ORDER BY p.rating DESC, p.id DESC`;
    }

    const [rows] = await db.query(query, params);
    const products = rows as any[];

    if (products.length === 0) {
      return [];
    }

    // Fetch and attach sizes and colors for all fetched products
    const productIds = products.map(p => p.id);
    const [sizesRows] = await db.query(
      `SELECT product_id, size FROM product_sizes WHERE product_id IN (${productIds.join(',')})`
    );
    const [colorsRows] = await db.query(
      `SELECT product_id, color_name, hex_value FROM product_colors WHERE product_id IN (${productIds.join(',')})`
    );

    // Group sizes and colors by product_id
    const sizesMap: { [key: number]: string[] } = {};
    const colorsMap: { [key: number]: ProductColor[] } = {};

    (sizesRows as any[]).forEach(row => {
      if (!sizesMap[row.product_id]) {
        sizesMap[row.product_id] = [];
      }
      sizesMap[row.product_id].push(row.size);
    });

    (colorsRows as any[]).forEach(row => {
      if (!colorsMap[row.product_id]) {
        colorsMap[row.product_id] = [];
      }
      colorsMap[row.product_id].push({
        color_name: row.color_name,
        hex_value: row.hex_value
      });
    });

    // Map sizes and colors back to product objects
    return products.map(p => ({
      ...p,
      price: parseFloat(p.price),
      rating: parseFloat(p.rating),
      is_new_arrival: !!p.is_new_arrival,
      sizes: sizesMap[p.id] || [],
      colors: colorsMap[p.id] || []
    }));
  }

  static async getById(id: number): Promise<Product | null> {
    const query = `
      SELECT p.id, p.brand_id, b.name as brand_name, p.name, p.description, 
             p.price, p.image_url, p.stock, p.rating, p.is_new_arrival, p.items_left
      FROM products p
      JOIN brands b ON p.brand_id = b.id
      WHERE p.id = ?
    `;
    const [rows] = await db.query(query, [id]);
    const products = rows as any[];

    if (products.length === 0) {
      return null;
    }

    const p = products[0];

    const [sizesRows] = await db.query(
      'SELECT size FROM product_sizes WHERE product_id = ?',
      [p.id]
    );
    const [colorsRows] = await db.query(
      'SELECT color_name, hex_value FROM product_colors WHERE product_id = ?',
      [p.id]
    );

    return {
      ...p,
      price: parseFloat(p.price),
      rating: parseFloat(p.rating),
      is_new_arrival: !!p.is_new_arrival,
      sizes: (sizesRows as any[]).map(r => r.size),
      colors: (colorsRows as any[]).map(r => ({
        color_name: r.color_name,
        hex_value: r.hex_value
      }))
    };
  }

  static async create(input: Omit<Product, 'id' | 'brand_name'>): Promise<number> {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      const productQuery = `
        INSERT INTO products (brand_id, name, description, price, image_url, stock, rating, is_new_arrival, items_left)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const [pResult] = await conn.query(productQuery, [
        input.brand_id,
        input.name,
        input.description,
        input.price,
        input.image_url,
        input.stock,
        input.rating,
        input.is_new_arrival ? 1 : 0,
        input.items_left !== undefined ? input.items_left : null
      ]);
      const productId = (pResult as any).insertId;

      if (input.sizes && input.sizes.length > 0) {
        for (const size of input.sizes) {
          await conn.query('INSERT INTO product_sizes (product_id, size) VALUES (?, ?)', [productId, size]);
        }
      }

      if (input.colors && input.colors.length > 0) {
        for (const col of input.colors) {
          await conn.query('INSERT INTO product_colors (product_id, color_name, hex_value) VALUES (?, ?, ?)', [
            productId,
            col.color_name,
            col.hex_value
          ]);
        }
      }

      // Assign default category
      await conn.query('INSERT IGNORE INTO product_categories (product_id, category_id) VALUES (?, ?)', [productId, 1]);

      await conn.commit();
      return productId;
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      conn.release();
    }
  }

  static async update(id: number, input: Omit<Product, 'id' | 'brand_name'>): Promise<void> {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      const productQuery = `
        UPDATE products 
        SET brand_id = ?, name = ?, description = ?, price = ?, image_url = ?, 
            stock = ?, rating = ?, is_new_arrival = ?, items_left = ?
        WHERE id = ?
      `;
      await conn.query(productQuery, [
        input.brand_id,
        input.name,
        input.description,
        input.price,
        input.image_url,
        input.stock,
        input.rating,
        input.is_new_arrival ? 1 : 0,
        input.items_left !== undefined ? input.items_left : null,
        id
      ]);

      await conn.query('DELETE FROM product_sizes WHERE product_id = ?', [id]);
      await conn.query('DELETE FROM product_colors WHERE product_id = ?', [id]);

      if (input.sizes && input.sizes.length > 0) {
        for (const size of input.sizes) {
          await conn.query('INSERT INTO product_sizes (product_id, size) VALUES (?, ?)', [id, size]);
        }
      }

      if (input.colors && input.colors.length > 0) {
        for (const col of input.colors) {
          await conn.query('INSERT INTO product_colors (product_id, color_name, hex_value) VALUES (?, ?, ?)', [
            id,
            col.color_name,
            col.hex_value
          ]);
        }
      }

      await conn.commit();
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      conn.release();
    }
  }

  static async delete(id: number): Promise<void> {
    const query = 'DELETE FROM products WHERE id = ?';
    await db.query(query, [id]);
  }
}
