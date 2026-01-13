const express = require("express");
const router = express.Router();
const controller = require("../controllers/category");

router.post("/add", controller.addCategory);
router.get("/list", controller.getCategories);

module.exports = router;
