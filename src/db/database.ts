import * as SQLite from 'expo-sqlite';

import { articles, collections, featuredProducts } from '../data/catalog';
import type { CartItem, Collection, Product } from '../types';

const databasePromise = SQLite.openDatabaseAsync('fedorov-jeweler.db');

type CatalogRow = {
  id: string;
  name: string;
  article: string;
  price: number;
  category: string;
  material: string;
  image: string;
  gallery: string;
  sizes: string;
  cord_diameters: string;
  colors: string;
  collection_id: string | null;
  description: string;
  is_hit: number;
};

type CartRow = {
  variant_key: string;
  product_id: string;
  quantity: number;
  selected_size: string | null;
  selected_color: string | null;
  cord_diameter: string | null;
};

export type CartSelection = {
  size: string | null;
  color: string | null;
  cordDiameter: string | null;
};

export type QuickOrderInput = {
  productId: string;
  customerName: string;
  phone: string;
  selection: CartSelection;
};

const cartTableSql = `
  CREATE TABLE cart_items (
    variant_key TEXT PRIMARY KEY NOT NULL,
    product_id TEXT NOT NULL REFERENCES catalog(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    selected_size TEXT,
    selected_color TEXT,
    cord_diameter TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`;

export async function initializeDatabase(): Promise<void> {
  const db = await databasePromise;
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS catalog (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      article TEXT NOT NULL,
      price INTEGER NOT NULL,
      category TEXT NOT NULL,
      material TEXT NOT NULL,
      image TEXT NOT NULL,
      gallery TEXT NOT NULL DEFAULT '[]',
      sizes TEXT NOT NULL DEFAULT '[]',
      cord_diameters TEXT NOT NULL DEFAULT '[]',
      colors TEXT NOT NULL DEFAULT '[]',
      collection_id TEXT,
      description TEXT NOT NULL DEFAULT '',
      is_hit INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS favorites (
      product_id TEXT PRIMARY KEY NOT NULL REFERENCES catalog(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS quick_orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id TEXT NOT NULL REFERENCES catalog(id) ON DELETE CASCADE,
      customer_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      selected_size TEXT,
      selected_color TEXT,
      cord_diameter TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      summary TEXT NOT NULL,
      image TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY NOT NULL,
      author TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      text TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      image TEXT
    );
    CREATE TABLE IF NOT EXISTS collections (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      image TEXT NOT NULL,
      description TEXT NOT NULL,
      slug TEXT NOT NULL DEFAULT ''
    );
  `);
  const collectionColumns = new Set(
    (await db.getAllAsync<{ name: string }>('PRAGMA table_info(collections)')).map(
      ({ name }) => name,
    ),
  );
  if (!collectionColumns.has('slug')) {
    await db.execAsync(
      "ALTER TABLE collections ADD COLUMN slug TEXT NOT NULL DEFAULT ''",
    );
  }

  const catalogColumns = new Set(
    (await db.getAllAsync<{ name: string }>('PRAGMA table_info(catalog)')).map(
      ({ name }) => name,
    ),
  );
  const catalogMigrations: [string, string][] = [
    ['gallery', "TEXT NOT NULL DEFAULT '[]'"],
    ['sizes', "TEXT NOT NULL DEFAULT '[]'"],
    ['cord_diameters', "TEXT NOT NULL DEFAULT '[]'"],
    ['colors', "TEXT NOT NULL DEFAULT '[]'"],
    ['collection_id', 'TEXT'],
    ['description', "TEXT NOT NULL DEFAULT ''"],
    ['is_hit', 'INTEGER NOT NULL DEFAULT 0'],
  ];
  for (const [column, definition] of catalogMigrations) {
    if (!catalogColumns.has(column)) {
      await db.execAsync(`ALTER TABLE catalog ADD COLUMN ${column} ${definition}`);
    }
  }

  const cartColumns = await db.getAllAsync<{ name: string }>(
    'PRAGMA table_info(cart_items)',
  );
  if (cartColumns.length === 0) {
    await db.execAsync(cartTableSql);
  } else if (!cartColumns.some(({ name }) => name === 'variant_key')) {
    try {
      await db.execAsync(`
        BEGIN IMMEDIATE;
        CREATE TABLE cart_items_v2 (
          variant_key TEXT PRIMARY KEY NOT NULL,
          product_id TEXT NOT NULL REFERENCES catalog(id) ON DELETE CASCADE,
          quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
          selected_size TEXT,
          selected_color TEXT,
          cord_diameter TEXT,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        INSERT INTO cart_items_v2
          (variant_key, product_id, quantity, selected_size, selected_color, cord_diameter, created_at)
        SELECT product_id, product_id, quantity, NULL, NULL, NULL, created_at
        FROM cart_items;
        DROP TABLE cart_items;
        ALTER TABLE cart_items_v2 RENAME TO cart_items;
        COMMIT;
      `);
    } catch (cause) {
      await db.execAsync('ROLLBACK;');
      throw cause;
    }
  }

  for (const product of featuredProducts) {
    await db.runAsync(
      `INSERT INTO catalog
        (id, name, article, price, category, material, image, gallery, sizes,
         cord_diameters, colors, collection_id, description, is_hit)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         article = excluded.article,
         price = excluded.price,
         category = excluded.category,
         material = excluded.material,
         image = excluded.image,
         gallery = excluded.gallery,
         sizes = excluded.sizes,
         cord_diameters = excluded.cord_diameters,
         colors = excluded.colors,
         collection_id = excluded.collection_id,
         description = excluded.description,
         is_hit = excluded.is_hit`,
      product.id,
      product.name,
      product.article,
      product.price,
      product.category,
      product.material,
      product.image,
      JSON.stringify(product.gallery ?? [product.image]),
      JSON.stringify(product.sizes ?? []),
      JSON.stringify(product.cordDiameters ?? []),
      JSON.stringify(product.colors ?? []),
      product.collectionId ?? null,
      product.description ?? '',
      product.isHit ? 1 : 0,
    );
  }

  for (const collection of collections) {
    await db.runAsync(
      `INSERT INTO collections (id, title, image, description, slug)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         title = excluded.title,
         image = excluded.image,
         description = excluded.description,
         slug = excluded.slug`,
      collection.id,
      collection.title,
      collection.image,
      collection.description,
      collection.slug,
    );
  }

  for (const article of articles) {
    await db.runAsync(
      `INSERT OR IGNORE INTO articles
        (id, title, category, date, summary, image)
        VALUES (?, ?, ?, ?, ?, ?)`,
      article.id,
      article.title,
      article.category,
      article.date,
      article.summary,
      article.image,
    );
  }
}

function mapProduct(row: CatalogRow): Product {
  return {
    id: row.id,
    name: row.name,
    article: row.article,
    price: row.price,
    category: row.category,
    material: row.material,
    image: row.image,
    gallery: JSON.parse(row.gallery) as string[],
    sizes: JSON.parse(row.sizes) as string[],
    cordDiameters: JSON.parse(row.cord_diameters) as string[],
    colors: JSON.parse(row.colors) as Product['colors'],
    collectionId: row.collection_id ?? undefined,
    description: row.description,
    isHit: row.is_hit === 1,
  };
}

export async function getProducts(): Promise<Product[]> {
  const db = await databasePromise;
  const rows = await db.getAllAsync<CatalogRow>(
    'SELECT * FROM catalog ORDER BY is_hit DESC, rowid',
  );
  return rows.map(mapProduct);
}

export async function getProduct(productId: string): Promise<Product | null> {
  const db = await databasePromise;
  const row = await db.getFirstAsync<CatalogRow>(
    'SELECT * FROM catalog WHERE id = ?',
    productId,
  );
  return row ? mapProduct(row) : null;
}

export async function getFavoriteIds(): Promise<string[]> {
  const db = await databasePromise;
  const rows = await db.getAllAsync<{ product_id: string }>(
    'SELECT product_id FROM favorites ORDER BY created_at DESC',
  );
  return rows.map(({ product_id }) => product_id);
}

export async function getCartItems(): Promise<CartItem[]> {
  const db = await databasePromise;
  const rows = await db.getAllAsync<CartRow & CatalogRow>(
    `SELECT cart_items.variant_key, cart_items.product_id, cart_items.quantity,
            cart_items.selected_size, cart_items.selected_color, cart_items.cord_diameter,
            catalog.*
     FROM cart_items
     JOIN catalog ON catalog.id = cart_items.product_id
     ORDER BY cart_items.created_at DESC`,
  );
  return rows.map((row) => {
    const product = mapProduct(row);
    return {
      variantKey: row.variant_key,
      product,
      quantity: row.quantity,
      size: row.selected_size,
      color:
        product.colors?.find(({ name }) => name === row.selected_color) ?? null,
      cordDiameter: row.cord_diameter,
    };
  });
}

export async function toggleFavorite(productId: string): Promise<void> {
  const db = await databasePromise;
  const existing = await db.getFirstAsync<{ product_id: string }>(
    'SELECT product_id FROM favorites WHERE product_id = ?',
    productId,
  );
  if (existing) {
    await db.runAsync('DELETE FROM favorites WHERE product_id = ?', productId);
  } else {
    await db.runAsync(
      'INSERT INTO favorites (product_id) VALUES (?)',
      productId,
    );
  }
}

export async function addToCart(
  productId: string,
  selection: CartSelection,
): Promise<void> {
  const db = await databasePromise;
  const variantKey = [
    productId,
    selection.size ?? '',
    selection.color ?? '',
    selection.cordDiameter ?? '',
  ].join(':');
  await db.runAsync(
    `INSERT INTO cart_items
      (variant_key, product_id, quantity, selected_size, selected_color, cord_diameter)
     VALUES (?, ?, 1, ?, ?, ?)
     ON CONFLICT(variant_key) DO UPDATE SET quantity = quantity + 1`,
    variantKey,
    productId,
    selection.size,
    selection.color,
    selection.cordDiameter,
  );
}

export async function createQuickOrder({
  productId,
  customerName,
  phone,
  selection,
}: QuickOrderInput): Promise<void> {
  const db = await databasePromise;
  await db.runAsync(
    `INSERT INTO quick_orders
      (product_id, customer_name, phone, selected_size, selected_color, cord_diameter)
     VALUES (?, ?, ?, ?, ?, ?)`,
    productId,
    customerName,
    phone,
    selection.size,
    selection.color,
    selection.cordDiameter,
  );
}

export async function changeCartQuantity(
  variantKey: string,
  quantity: number,
): Promise<void> {
  const db = await databasePromise;
  if (quantity <= 0) {
    await db.runAsync(
      'DELETE FROM cart_items WHERE variant_key = ?',
      variantKey,
    );
    return;
  }
  await db.runAsync(
    'UPDATE cart_items SET quantity = ? WHERE variant_key = ?',
    quantity,
    variantKey,
  );
}

export async function getCollections(): Promise<
  Collection[]
> {
  const db = await databasePromise;
  return db.getAllAsync('SELECT * FROM collections ORDER BY rowid');
}

export async function getArticles(): Promise<
  { id: string; title: string; category: string; date: string; summary: string; image: string }[]
> {
  const db = await databasePromise;
  return db.getAllAsync('SELECT * FROM articles ORDER BY date DESC');
}
