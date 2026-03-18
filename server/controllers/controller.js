const model = require("../models/model");

// GET
exports.getItems = async (req, res) => {
    try {
        const items = await model.getAllItems();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST
exports.createItem = async (req, res) => {
    try {
        const newItem = await model.addItem(req.body);
        res.json(newItem);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};