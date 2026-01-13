const Category = require("../models/category");

exports.addCategory = (req, res) => {
  Category.add(req.body.category_name, () => {
    res.redirect("/category.html");
  });
};

exports.getCategories = (req, res) => {
  const page = Number(req.query.page) || 1;
  const size = 10;
  const offset = (page - 1) * size;

  Category.count((err, total) => {
    const totalPages = Math.ceil(total[0].total / size);

    Category.getAll(size, offset, (err, data) => {
      res.json({ data, page, totalPages });
    });
  });
};
