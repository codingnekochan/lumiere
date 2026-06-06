const pool = require("./pool");

class Products {
  static async getProductCount() {
    const { rows } = await pool.query(`
        SELECT count(*) FROM products ;
        `);
    return rows[0]?.count;
  }
  static async getLowStockCount() {
    const { rows } = await pool.query(`
        SELECT count(*) FROM products WHERE quantity < 10 AND quantity !=0 ;
        `);
    return rows[0]?.count;
  }
  static async getOutofStockCount() {
    const { rows } = await pool.query(`
        SELECT count(*) FROM products WHERE quantity = 0 ;
        `);
    return rows[0]?.count;
  }
  static async getMostRecentProducts() {
    const { rows } = await pool.query(`
        SELECT p.id,p.name,p.brand,p.quantity,c.name as category_name,c.icon as category_icon, c.color as category_color
        FROM products p
        LEFT JOIN categories c
        ON p.category_id = c.id
        GROUP BY p.id,p.name,category_name, category_icon, category_color
        ORDER BY p.id DESC 
        LIMIT 5 ;
        `);
    return rows;
  }
  static async getAllProducts({ name, categoryId, filter }) {
    console.log("get all products with options", { name, categoryId, filter });
    const conditions = [];
    if (name) {
      conditions.push(`p.name ILIKE '%${name}%' OR p.brand ILIKE '%${name}%'`);
    }
    if (categoryId) {
      conditions.push(`p.category_id = ${Number(categoryId)}`);
    }
    if (filter) {
      if (filter === "low-stock") {
        conditions.push(`p.quantity < 10 AND p.quantity != 0`);
      } else if (filter === "out-of-stock") {
        conditions.push(`p.quantity = 0`);
      } else if (filter === "in-stock") {
        conditions.push(`p.quantity > 10`);
      }
    }

    const whereQuery =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    console.log("where query", whereQuery);

    const { rows } = await pool.query(
      `
        SELECT p.id,p.name,p.brand,p.country_of_origin,p.size,p.price,p.quantity,p.expiry_date,c.name as category_name,c.icon as category_icon, c.color as category_color
        FROM products p
        LEFT JOIN categories c
        ON p.category_id = c.id
        ${whereQuery}
        ORDER BY p.id DESC ;
        `,
    );
    return rows;
  }

  static async getProductById(id) {
    const { rows } = await pool.query(
      `
        SELECT * FROM products WHERE id = $1 ;
        `,
      [id],
    );
    return rows[0];
  }
  static async addNewProduct({
    name,
    category_id,
    brand,
    price,
    quantity,
    size,
    expiry_date,
    country_of_origin,
  }) {
    await pool.query(
      `
        INSERT INTO products(name,category_id,brand,price,quantity,size,expiry_date,country_of_origin) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ;`,
      [
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      ],
    );
  }
  static async updateProduct({
    id,
    name,
    category_id,
    brand,
    price,
    quantity,
    size,
    expiry_date,
    country_of_origin,
  }) {
    await pool.query(
      `
        UPDATE products 
        SET name = $2, category_id = $3, brand = $4, price = $5, quantity = $6, size = $7, expiry_date = $8, country_of_origin = $9
        WHERE id = $1 ;`,
      [
        id,
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      ],
    );
  }
  static async deleteProduct(id) {
    await pool.query(
      `
        DELETE FROM products WHERE id = $1;`,
      [id],
    );
  }
}

module.exports = Products;
