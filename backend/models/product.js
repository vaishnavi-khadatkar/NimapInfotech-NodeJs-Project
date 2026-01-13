const database = require("../config/database");

exports.add = (data, callback) => {
  database.query(
    "insert into product(product_name, category_id) values(?,?)",
    [data.product_name, data.category_id],
    callback
  );
};

exports.count = (callback) => {
  database.query("select count(*) as total from product", callback);
};

exports.getAll = (limit, offset, callback) => {
  const sql = `
    select p.product_id, p.product_name, c.category_id, c.category_name
    from product p
    join category c on p.category_id = c.category_id
    limit ? offset ?
  `;
  database.query(sql, [limit, offset], callback);
};
