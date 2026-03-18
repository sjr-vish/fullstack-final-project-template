// In-memory example (replace with DB later)
let items = [];

exports.getAllItems = async () => {
    return items;
};

exports.addItem = async (data) => {
    const item = { id: Date.now(), ...data };
    items.push(item);
    return item;
};