const { Router } = require("express");
const productsRouter = Router();
const productsController = require("../controllers/products");

productsRouter.get("/", productsController.getProducts);
productsRouter.get("/new", productsController.getAddProductForm);
productsRouter.post("/new", productsController.addProduct);
productsRouter.get("/:id/edit", productsController.getUpdateProductForm);
productsRouter.post("/:id/edit", productsController.updateProduct);
productsRouter.post("/:id/delete", productsController.deleteProduct);

module.exports = productsRouter