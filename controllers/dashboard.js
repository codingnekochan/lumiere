const Categories = require("../models/categories");
const Products = require("../models/products");

const getHome = async (req, res) => {
  const totalProducts = await Products.getProductCount();
  const totalCategories = await Categories.getCategoryCount();
  const topCategories = await Categories.getTopSevenCategoriesWithProductCount();
  const lowStockProducts = await Products.getLowStockCount();
  const outOfStockProducts = await Products.getOutofStockCount();
  const mostRecentProducts = await Products.getMostRecentProducts();
  console.log("dashboard data", {
    totalProducts,
    totalCategories,
    topCategories,
    lowStockProducts,
    outOfStockProducts,
    mostRecentProducts
  }); 
  res.render("index", {
    totalProducts,
    totalCategories,
    topCategories,
    lowStockProducts,
    outOfStockProducts,
    mostRecentProducts
  });
};

module.exports = { getHome };
