let tables = [];
let currentTable = null;

const menuItems = [

  { name: "Chicken Biryani", price: 180 },
  { name: "Mutton Biryani", price: 220 },
  { name: "Fish Biryani", price: 200 },
  { name: "Veg Biryani", price: 150 },


  { name: "Egg Fried Rice", price: 130 },
  { name: "Chicken Fried Rice", price: 160 },
  { name: "Prawns Fried Rice", price: 190 },
  { name: "Veg Fried Rice", price: 120 },


  { name: "Chicken 65", price: 160 },
  { name: "Chilli Chicken", price: 170 },


  { name: "Roti", price: 20 },
  { name: "Paneer Curry", price: 150 },
  { name: "Chicken Curry", price: 180 },
  { name: "Mutton Curry", price: 210 },


  { name: "Coke", price: 40 },
];


function init() {
  for (let i = 1; i <= 6; i++) {
    tables.push({ id: i, name: `Table ${i}`, items: [] });
  }
  renderTables();
  renderMenu();
}

function renderTables() {
  const container = document.getElementById("tables-container");
  container.innerHTML = "";

  tables.forEach((table) => {
    const totalItems = table.items.reduce((a, b) => a + b.qty, 0);
    const totalAmount = table.items.reduce((a, b) => a + b.qty * b.price, 0);

    const div = document.createElement("div");
    div.className = "table-box";
    div.id = `table-${table.id}`;
    div.innerHTML = `
      <h4>${table.name}</h4>
      <p>Items: ${totalItems}</p>
      <p>Total: ₹${totalAmount}</p>
    `;

    div.addEventListener("click", () => openTablePopup(table.id));

    div.addEventListener("dragover", (e) => {
      e.preventDefault();
      div.classList.add("drag-over");
    });

    div.addEventListener("dragleave", () => {
      div.classList.remove("drag-over");
    });

    div.addEventListener("drop", (e) => {
      e.preventDefault();
      div.classList.remove("drag-over");
      const itemName = e.dataTransfer.getData("text/plain");
      const item = menuItems.find((m) => m.name === itemName);
      addItemToTable(table.id, item);
    });

    container.appendChild(div);
  });

  const addDiv = document.createElement("div");
  addDiv.className = "table-box add-table";
  addDiv.textContent = "+";
  addDiv.title = "Add new table";
  addDiv.onclick = addNewTable;
  container.appendChild(addDiv);
}

function renderMenu() {
  const menu = document.getElementById("menu-list");
  menu.innerHTML = "<h2>Menu</h2>";

  menuItems.forEach((item) => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.textContent = `${item.name} - ₹${item.price}`;
    div.draggable = true;

    div.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", item.name);
    });

    menu.appendChild(div);
  });
}

function addItemToTable(tableId, item) {
  const table = tables.find((t) => t.id === tableId);
  const existing = table.items.find((i) => i.name === item.name);

  if (existing) existing.qty++;
  else table.items.push({ ...item, qty: 1 });

  renderTables();
  if (currentTable && currentTable.id === tableId) renderOrderList();
}


function openTablePopup(id) {
  currentTable = tables.find((t) => t.id === id);
  document.getElementById("order-popup").classList.remove("hidden");
  document.getElementById("table-title").textContent = currentTable.name;
  renderOrderList();
}

function closePopup() {
  document.getElementById("order-popup").classList.add("hidden");
  currentTable = null;
}


function renderOrderList() {
  const list = document.getElementById("order-list");
  list.innerHTML = "";

  let total = 0;
  currentTable.items.forEach((item, index) => {
    total += item.qty * item.price;

    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `
      <span>${item.name} (₹${item.price})</span>
      <div class="qty-controls">
        <button onclick="changeQty(${index}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
    `;
    list.appendChild(row);
  });

  document.getElementById("total-amount").textContent = total;
}


function changeQty(index, delta) {
  const item = currentTable.items[index];
  item.qty += delta;
  if (item.qty <= 0) currentTable.items.splice(index, 1);
  renderOrderList();
  renderTables();
}

// --- Generate Bill ---
document.getElementById("generate-bill").onclick = () => {
  if (!currentTable) return;
  const total = currentTable.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  alert(`Please pay your bill: ₹${total}`);
  currentTable.items = [];
  renderTables();
  closePopup();
};

// --- Close Popup ---
document.getElementById("close-popup").onclick = closePopup;

// --- Add New Table ---
function addNewTable() {
  const newId = tables.length + 1;
  tables.push({ id: newId, name: `Table ${newId}`, items: [] });
  renderTables();
}

// Start app
init();
