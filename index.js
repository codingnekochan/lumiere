const express = require("express");
const path = require("node:path");
const categoriesRouter = require("./routes/categories");
const productsRouter = require("./routes/products");
const dashboardController = require("./controllers/dashboard")
const app = express();
const publicFile = express.static("public");

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

app.use(publicFile);
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", dashboardController.getHome);
app.use("/categories", categoriesRouter);
app.use("/products", productsRouter);


app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
