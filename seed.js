const mysql = require('mysql2/promise');

const config = {
  host: 'localhost',
  user: 'root',
  password: 'redhat',
  database: 'next-ecom'
};

async function seed() {
  console.log('Connecting to database...');
  const db = await mysql.createConnection(config);
  
  try {
    console.log('Cleaning up tables...');
    await db.query('SET FOREIGN_KEY_CHECKS = 0');
    await db.query('TRUNCATE TABLE product_colors');
    await db.query('TRUNCATE TABLE product_sizes');
    await db.query('TRUNCATE TABLE product_categories');
    await db.query('TRUNCATE TABLE products');
    await db.query('TRUNCATE TABLE brands');
    await db.query('TRUNCATE TABLE categories');
    await db.query('SET FOREIGN_KEY_CHECKS = 1');
    
    console.log('Seeding brands...');
    const [nikeResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['Nike']);
    const [adidasResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['Adidas']);
    const [appleResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['Apple']);
    const [nbResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['New Balance']);
    const [pumaResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['Puma']);
    const [uniqloResult] = await db.query('INSERT INTO brands (name) VALUES (?)', ['Uniqlo']);

    const brands = {
      nike: nikeResult.insertId,
      adidas: adidasResult.insertId,
      apple: appleResult.insertId,
      newbalance: nbResult.insertId,
      puma: pumaResult.insertId,
      uniqlo: uniqloResult.insertId
    };

    console.log('Seeding categories...');
    const [clothesResult] = await db.query('INSERT INTO categories (name) VALUES (?)', ['Clothes']);
    const [shoesResult] = await db.query('INSERT INTO categories (name) VALUES (?)', ['Shoes']);
    const [accResult] = await db.query('INSERT INTO categories (name) VALUES (?)', ['Accessories']);
    const [outerwearResult] = await db.query('INSERT INTO categories (name) VALUES (?)', ['Outerwear']);

    const categories = {
      clothes: clothesResult.insertId,
      shoes: shoesResult.insertId,
      accessories: accResult.insertId,
      outerwear: outerwearResult.insertId
    };

    const productsData = [
      {
        brand_id: brands.uniqlo,
        name: 'Shirt Soft Cotton',
        description: 'Made from 100% fine cotton for an extremely soft handfeel. Classic design suitable for casual wear or office layering.',
        price: 40.00,
        image_url: '/images/products/uniqlo-polo.png',
        stock: 30,
        rating: 4.8,
        is_new_arrival: true,
        items_left: 12,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Light Grey', hex: '#D3D3D3' },
          { name: 'White', hex: '#FFFFFF' },
          { name: 'Light Blue', hex: '#ADD8E6' }
        ],
        category_ids: [categories.clothes]
      },
      {
        brand_id: brands.uniqlo,
        name: 'Zip Up Neck Shirt',
        description: 'Features a convenient half-zip neckline and ribbed collar. Knit from a premium cotton-poly blend for warmth and stretch.',
        price: 40.00,
        image_url: '/images/products/zip-sweater.png',
        stock: 25,
        rating: 4.7,
        is_new_arrival: true,
        items_left: 8,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Black', hex: '#000000' },
          { name: 'Light Grey', hex: '#D3D3D3' }
        ],
        category_ids: [categories.clothes]
      },
      {
        brand_id: brands.uniqlo,
        name: 'Classic Long Sleeve',
        description: 'Simple and elegant long-sleeve tee. Breathable cotton fabric makes it perfect for year-round comfort.',
        price: 60.00,
        image_url: '/images/products/classic-longsleeve.png',
        stock: 45,
        rating: 4.5,
        is_new_arrival: true,
        items_left: 15,
        sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
        colors: [
          { name: 'White', hex: '#FFFFFF' },
          { name: 'Black', hex: '#000000' },
          { name: 'Blue', hex: '#0000FF' }
        ],
        category_ids: [categories.clothes]
      },
      {
        brand_id: brands.nike,
        name: 'Air Dri-FIT T-Shirt',
        description: 'Nike Dri-FIT technology moves sweat away from your skin for quicker evaporation, helping you stay dry and comfortable.',
        price: 120.00,
        image_url: '/images/products/nike-tee.png',
        stock: 100,
        rating: 4.9,
        is_new_arrival: false,
        items_left: null,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Black', hex: '#000000' },
          { name: 'Red', hex: '#FF0000' },
          { name: 'Blue', hex: '#0000FF' }
        ],
        category_ids: [categories.clothes]
      },
      {
        brand_id: brands.adidas,
        name: 'Sport Hooded Sweatshirt',
        description: 'A cozy cotton-fleece blend hoodie featuring the iconic 3-Stripes branding. Perfect for warm-ups or cool days.',
        price: 180.00,
        image_url: '/images/products/adidas-hoodie.png',
        stock: 15,
        rating: 4.6,
        is_new_arrival: false,
        items_left: 5,
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Light Grey', hex: '#D3D3D3' },
          { name: 'Black', hex: '#000000' }
        ],
        category_ids: [categories.clothes, categories.outerwear]
      },
      {
        brand_id: brands.puma,
        name: 'Performance Sweatshirt',
        description: 'Engineered for range of motion and comfort. Lightweight thermal material keeps your temperature regulated.',
        price: 140.00,
        image_url: '/images/products/puma-sweatshirt.png',
        stock: 20,
        rating: 4.4,
        is_new_arrival: false,
        items_left: 10,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Blue', hex: '#0000FF' },
          { name: 'Green', hex: '#00FF00' }
        ],
        category_ids: [categories.clothes]
      },
      {
        brand_id: brands.newbalance,
        name: 'Running Windbreaker',
        description: 'Wind-resistant and water-resistant nylon shell. Features reflective elements for safety during night runs.',
        price: 250.00,
        image_url: '/images/products/newbalance-jacket.png',
        stock: 8,
        rating: 4.8,
        is_new_arrival: true,
        items_left: 3,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Light Blue', hex: '#ADD8E6' },
          { name: 'Yellow', hex: '#FFFF00' }
        ],
        category_ids: [categories.outerwear]
      },
      {
        brand_id: brands.apple,
        name: 'Apple Cupertino Sweatshirt',
        description: 'Official premium staff wear design. Ultra-soft organic cotton loopback sweatshirt with subtle embossed branding.',
        price: 299.00,
        image_url: '/images/products/zip-sweater.png',
        stock: 5,
        rating: 5.0,
        is_new_arrival: true,
        items_left: 2,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Black', hex: '#000000' },
          { name: 'White', hex: '#FFFFFF' }
        ],
        category_ids: [categories.clothes]
      }
    ];

    console.log('Seeding products and related tables...');
    for (const p of productsData) {
      // Insert product
      const [pResult] = await db.query(
        'INSERT INTO products (brand_id, name, description, price, image_url, stock, rating, is_new_arrival, items_left) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [p.brand_id, p.name, p.description, p.price, p.image_url, p.stock, p.rating, p.is_new_arrival, p.items_left]
      );
      
      const productId = pResult.insertId;

      // Insert product categories
      for (const catId of p.category_ids) {
        await db.query(
          'INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)',
          [productId, catId]
        );
      }

      // Insert product sizes
      for (const size of p.sizes) {
        await db.query(
          'INSERT INTO product_sizes (product_id, size) VALUES (?, ?)',
          [productId, size]
        );
      }

      // Insert product colors
      for (const col of p.colors) {
        await db.query(
          'INSERT INTO product_colors (product_id, color_name, hex_value) VALUES (?, ?, ?)',
          [productId, col.name, col.hex]
        );
      }
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await db.end();
  }
}

seed();
