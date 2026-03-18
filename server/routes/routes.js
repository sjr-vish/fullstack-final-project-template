const express = require("express");
const router = express.Router();

const controller = require("../controllers/controller");

// Example routes
router.get("/items", controller.getItems);
router.post("/items", controller.createItem);

module.exports = router;