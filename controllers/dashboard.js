const Categories = require("../models/categories");
const Products = require("../models/products");

const getHome = async (req, res) => {
  const totalProducts = await Products.getProductCount();
  const totalCategories = await Categories.getCategoryCount();
  const topCategories = await Categories.getTopSevenCategoriesWithProductCount();
  const lowStockProducts = await Products.getLowStockCount();
  const outOfStockProducts = await Products.getOutofStockCount();
  const mostRecentProducts = await Products.getMostRecentProducts(); 
  res.render("index", {
    totalProducts : 0,
    totalCategories,
    topCategories,
    lowStockProducts,
    outOfStockProducts,
    mostRecentProducts
  });
};

module.exports = { getHome };
