const database = require("../config/database");

exports.add = (name, callback) => {
  database.query("insert into category(category_name) values(?)", [name], callback);
};

exports.count = (callback) => {
  database.query("select count(*) as total from category", callback);
};

exports.getAll = (limit, offset, callback) => {
  database.query(
    "select * from category limit ? offset ?",
    [limit, offset],
    callback
  );
};
