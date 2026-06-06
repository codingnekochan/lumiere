const pool = require("./pool");

class Categories {
  static async getAllCategoriesWithProductCount() {
    const { rows } = await pool.query(`
        SELECT c.id,c.name,c.description,c.icon,c.color, count(p.id)
        AS products
        FROM categories c
        LEFT JOIN  products p
        ON c.id = p.category_id
        GROUP BY c.id,c.name
        ORDER BY c.id ASC ;
        `);
    return rows;
  }
  static async getAllCategories(){
        const { rows } = await pool.query(`
        SELECT id,name
        FROM categories 
        ORDER BY id ASC ;
        `);
    return rows;
  }
  static async getTopSevenCategoriesWithProductCount() {
    const { rows } = await pool.query(`
        SELECT c.name,c.icon,c.color, count(p.id)
        AS product_count
        FROM categories c
        LEFT JOIN  products p
        ON c.id = p.category_id
        GROUP BY c.id,c.name
        ORDER BY product_count DESC
        LIMIT 7 ;
        `);
    return rows;
  }
  static async getCategoryCount() {
    const { rows } = await pool.query(`
        SELECT count(*) FROM categories ;
        `);
    return rows[0]?.count;
  }
  static async getCategoryById(id) {
    const { rows } = await pool.query(
      `
      SELECT * FROM categories WHERE id = $1 ;
        `,
      [id],
    );
    return rows[0];
  }
  static async addCategory({ name, description, icon, color }) {
    await pool.query(
      `
    INSERT INTO categories(name,description,icon,color) 
    VALUES($1,$2,$3,$4) ;`,
      [name, description, icon, color],
    );
  }
  static async updateCategory({ id, name, description, icon, color }) {
    await pool.query(
      `
    UPDATE categories
    SET name = $2, description = $3, icon = $4, color = $5
    WHERE id = $1
  ;`,
      [id, name, description, icon, color],
    );
  }
  static async deleteCategory(id) {
    console.log("delete category id", id);
    await pool.query(
      `
        DELETE FROM categories WHERE id = $1;`,
      [id],
    );
  }
}
module.exports = Categories;
