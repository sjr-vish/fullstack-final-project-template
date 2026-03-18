const form = document.getElementById("item-form");
const list = document.getElementById("item-list");

async function loadItems() {
    const items = await getItems();
    list.innerHTML = "";

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name;
        list.appendChild(li);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const input = document.getElementById("item-input");
    await createItem({ name: input.value });

    input.value = "";
    loadItems();
});

loadItems();