const API_URL = "http://localhost:3000/api";

async function getItems() {
    const res = await fetch(`${API_URL}/items`);
    return res.json();
}

async function createItem(data) {
    const res = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}