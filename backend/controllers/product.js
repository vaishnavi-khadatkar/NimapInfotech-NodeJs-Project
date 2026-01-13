const Product = require("../models/product");

exports.addProduct = (req, res) => {
  Product.add(req.body, () => {
    res.redirect("/product.html");
  });
};

exports.getProducts = (req, res) => {
  const page = Number(req.query.page) || 1;
  const size = 10;
  const offset = (page - 1) * size;

  Product.count((err, total) => {
    const totalPages = Math.ceil(total[0].total / size);

    Product.getAll(size, offset, (err, data) => {
      res.json({ data, page, totalPages });
    });
  });
};
