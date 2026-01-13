// const express = require("express");
// const mysql = require("mysql2");
// const bodyParser = require("body-parser");
// const path = require("path");

// const app = express();
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "public")));

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Vaishnavi@11102002",
//   database: "shop",
//   port: 3307
// });

// db.connect(err => {
//   if (err) throw err;
//   console.log("MySQL Connected");
// });


// app.post("/category/add",(req,res)=>{
//   db.query("INSERT INTO category(category_name) VALUES(?)",
//   [req.body.category_name],()=>res.redirect("/category.html"));
// });

// app.get("/category/list",(req,res)=>{
//   let page = Number(req.query.page) || 1;
//   const pageSize = 10;
//   const offset = (page-1)*pageSize;

//   db.query("SELECT COUNT(*) as total FROM category", (err, countResult)=>{
//     if(err) return res.status(500).json(err);
//     const totalPages = Math.ceil(countResult[0].total/pageSize);

//     db.query("SELECT * FROM category ORDER BY category_id LIMIT ? OFFSET ?", [pageSize, offset], (err, data)=>{
//       if(err) return res.status(500).json(err);
//       res.json({ data, page, totalPages });
//     });
//   });
// });


// app.post("/product/add",(req,res)=>{
//   db.query("INSERT INTO product(product_name, category_id) VALUES(?,?)",
//     [req.body.product_name, req.body.category_id],
//     ()=>res.redirect("/product.html"));
// });

// app.get("/products-list",(req,res)=>{
//   let page = Number(req.query.page) || 1;
//   const pageSize = 10;
//   const offset = (page-1)*pageSize;

//   db.query("SELECT COUNT(*) as total FROM product", (err, countResult)=>{
//     if(err) return res.status(500).json(err);
//     const totalPages = Math.ceil(countResult[0].total/pageSize);

//     const sql = `
//       SELECT p.product_id, p.product_name, c.category_id, c.category_name
//       FROM product p
//       INNER JOIN category c ON p.category_id = c.category_id
//       ORDER BY p.product_id
//       LIMIT ? OFFSET ?
//     `;
//     db.query(sql, [pageSize, offset], (err, data)=>{
//       if(err) return res.status(500).json(err);
//       res.json({ data, page, totalPages });
//     });
//   });
// });


// app.listen(3000,()=>console.log("Server running at http://localhost:3000"));



const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/category", require("./routes/category"));
app.use("/products", require("./routes/product"));

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
