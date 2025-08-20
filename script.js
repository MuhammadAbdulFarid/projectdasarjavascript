// script.js
// Sistem Manajemen Produk

const form = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const productList = document.getElementById("product-list");

let products = [];
let editIndex = null;

function renderProducts() {
  productList.innerHTML = "";
  products.forEach((product, index) => {
    const li = document.createElement("li");
    const infoDiv = document.createElement("div");
    infoDiv.className = "product-info";
    infoDiv.innerHTML = `<h3>${
      product.name
    }</h3><p>Rp ${product.price.toLocaleString("id-ID")}</p>`;

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => startEditProduct(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Hapus";
    deleteBtn.onclick = () => deleteProduct(index);

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);
    productList.appendChild(li);
  });
}

function addProduct(name, price) {
  products.push({ name, price });
  renderProducts();
}

function startEditProduct(index) {
  nameInput.value = products[index].name;
  priceInput.value = products[index].price;
  editIndex = index;
  document.getElementById("submit-btn").textContent = "Update Produk";
}

function updateProduct(name, price) {
  if (editIndex !== null) {
    products[editIndex] = { name, price };
    editIndex = null;
    document.getElementById("submit-btn").textContent = "Tambah Produk";
    renderProducts();
  }
}

function deleteProduct(index) {
  products.splice(index, 1);
  renderProducts();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = nameInput.value.trim();
  const price = parseInt(priceInput.value, 10);
  if (!name || isNaN(price)) return;
  if (editIndex !== null) {
    updateProduct(name, price);
  } else {
    addProduct(name, price);
  }
  form.reset();
});

// Optional: Animasi pada console.log
function animatedConsoleLog(message) {
  const el = document.createElement("div");
  el.textContent = message;
  el.className = "console-animation";
  document.body.appendChild(el);
  setTimeout(() => document.body.removeChild(el), 1000);
}
// animatedConsoleLog('Aplikasi siap digunakan!');
