const { matchedData, validationResult, body } = require("express-validator");
const Categories = require("../models/categories");

const validateCategoryForm = [
  body("name").trim().notEmpty().withMessage("Category name is required"),
  body("description")
    .trim()
    .optional({ values: "falsy" })
    .isLength({ max: 255 })
    .withMessage("Description is too long"),
  body("icon")
    .trim()
    .optional({ values: "falsy" })
    .isString()
    .withMessage("Enter a valid emoji for the category"),
  body("color")
    .trim()
    .optional({ values: "falsy" })
    .isHexColor()
    .withMessage("Enter a valid color code in hex format"),
];

const getAddCategoryForm = (req, res) => {
  res.render("categoryForm", { title: "Add", category: {} });
};
const getUpdateCategoryForm = async (req, res) => {
  const { id } = req.params;
  const category = await Categories.getCategoryById(id);
  console.log("categories fetched", category);
  res.render("categoryForm", { title: "Edit", category });
};

const getCategories = async (req, res) => {
  try {
    const categories = await Categories.getAllCategoriesWithProductCount();
    res.render("categories", { categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).send("Internal Server Error");
  }
};
const addCategory = [
  validateCategoryForm,
  async (req, res) => {
    try {
      const error = validationResult(req);
      if (!error.isEmpty()) {
        console.log("validation error", error.array());
        return res
          .status(400)
          .render("categoryForm", { title: "Add", errors: error.array() });
      }
      const { name, description, icon, color } = matchedData(req);
      await Categories.addCategory({ name, description, icon, color });
      return res.redirect("/categories");
    } catch (error) {
      console.error("Error adding category:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];

const updateCategory = [
  validateCategoryForm,
  async (req, res) => {
    const { id } = req.params;
    console.log("update category id", id);
    try {
      const error = validationResult(req);
      if (!error.isEmpty()) {
        console.log("validation error", error.array());
        return res
          .status(400)
          .render("categoryForm", { title: "Edit", errors: error.array() });
      }
      const { name, description, icon, color } = matchedData(req);
      await Categories.updateCategory({ id, name, description, icon, color });
      return res.redirect("/categories");
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];

const deleteCategory = async (req, res) => {
  console.log("delete category id", req.params.id);
  try {
    await Categories.deleteCategory(req.params.id);
    return res.redirect("/categories");
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).send("Internal Server Error");
  }
  res.send("Delete category - to be implemented");
};

module.exports = {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  getAddCategoryForm,
  getUpdateCategoryForm,
};
