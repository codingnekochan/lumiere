const { Router } = require("express");
const categoriesRouter = Router();
const categoriesController = require("../controllers/categories");

categoriesRouter.get("/", categoriesController.getCategories);
categoriesRouter.get("/new", categoriesController.getAddCategoryForm);
categoriesRouter.post("/new", categoriesController.addCategory);
categoriesRouter.get("/:id/edit", categoriesController.getUpdateCategoryForm);
categoriesRouter.post("/:id/edit", categoriesController.updateCategory);
categoriesRouter.post("/:id/delete", categoriesController.deleteCategory);

module.exports = categoriesRouter