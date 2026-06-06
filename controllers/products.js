const { body, validationResult, matchedData } = require("express-validator");
const Products = require("../models/products");
const Categories = require("../models/categories");

const validateProductData = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("category_id")
    .notEmpty()
    .withMessage("Category is required")
    .toInt()
    .isInt({ gt: 0 })
    .withMessage("Select a valid category"),
  body("brand").trim().notEmpty().withMessage("Brand is required"),
  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number"),
  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ gt: -1 })
    .withMessage("Quantity must be a non-negative integer"),
  body("size").trim().notEmpty().withMessage("Size is required"),
  body("expiry_date")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Enter a valid date in YYYY-MM-DD format"),
  body("country_of_origin")
    .optional({ values: "falsy" })
    .trim()
    .isAlpha()
    .withMessage("Enter a valid country name"),
];

const getAddProductForm = async (req, res) => {
  const categories = await Categories.getAllCategories();
  return res.render("productForm", { title: "Add", product: {}, categories });
};

const getUpdateProductForm = async (req, res) => {
  try {
    const { id } = req.params;
    const categories = await Categories.getAllCategories();
    const product = await Products.getProductById(id);
    console.log("product ot edit", product);
    return res.render("productForm", { title: "Edit", product, categories });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).send("Internal Server Error");
  }
};

const getProducts = async (req, res) => {
  try {

    const { name, categoryId, filter } = req.query;
    const categories = await Categories.getAllCategories();
    const products = await Products.getAllProducts({name,categoryId,filter});
    return res.render("products", { products, categories });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send("Internal Server Error");
  }
};
const addProduct = [
  validateProductData,
  async (req, res) => {
    console.log("product add requeest", req.body);
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log("validation error", errors.array());
        return res
          .status(400)
          .render("productForm", { title: "Add", errors: errors.array() });
      }
      const {
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      } = matchedData(req);
      await Products.addNewProduct({
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      });
      return res.redirect("/products");
    } catch (error) {
      console.error("Error adding product:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];
const updateProduct = [
  validateProductData,
  async (req, res) => {
    console.log("product edit requeest", req.body);
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log("validation error", errors.array());
        return res
          .status(400)
          .render("productForm", { title: "Edit", errors: errors.array() });
      }
      const { id } = req.params;
      const {
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      } = matchedData(req);
      await Products.updateProduct({
        id,
        name,
        category_id,
        brand,
        price,
        quantity,
        size,
        expiry_date,
        country_of_origin,
      });
      return res.redirect("/products");
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Products.deleteProduct(id);
    return res.redirect("/products");
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).send("Internal Server Error");
  }
};

module.exports = {
  getAddProductForm,
  getProducts,
  getUpdateProductForm,
  addProduct,
  updateProduct,
  deleteProduct,
};
