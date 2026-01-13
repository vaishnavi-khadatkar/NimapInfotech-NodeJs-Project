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
