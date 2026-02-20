const products = [
        {
                name: "Wireless Headphones",
                price: "$129.99",
                category: "electronics",
                image: "image/headphones.png"
        },
        {
                name: "Cotton T-Shirt",
                price: "$24.99",
                category: "clothing",
                image: "image/T-shirt.png"
        },
        {
                name: "Bluetooth Speaker",
                price: "$89.99",
                category: "electronics",
                image: "image/speaker.png"
        },
        {
                name: "Denim Jeans",
                price: "$59.99",
                category: "clothing",
                image: "image/jeans.png"
        },
        {
                name: "Earphone",
                price: "$39.99",
                category: "electronics",
                image: "image/Earphone.png"
        },
        {
                name: "Jacket",
                price: "$79.99",
                category: "clothing",
                image: "image/Jacket.png"
        },
        {
                name: "new t-shirt",
                price: "$29.99",
                category: "clothing",
                image: "image/new t-shirt.png"
        },
        {
                name: "USB Hub",
                price: "$49.99",
                category: "electronics",
                image: "image/usbhub.png"
        },
        {
                name: "shirt",
                price: "$34.99",
                category: "clothing",
                image: "image/shirt.png"
        },

        {
                name: "Baggy Jeans.",
                price: "$64.99",
                category: "clothing",
                image: "image/Baggy Jeans.png"
        },
        {
                name: "BOMBER JACKET",
                price: "$89.99",
                category: "clothing",
                image: "image/BOMBER JACKET.png"
        },
        {
                name: "CORDUROY JACKET",
                price: "$99.99",
                category: "clothing",
                image: "image/CORDUROY JACKET.png"
        },
        {
                name: "Sweatshirt",
                price: "$49.99",
                category: "clothing",
                image: "image/Sweatshirt.png"
        },
        {
                name: "macbook",
                price: "$999.99",
                category: "electronics",
                image: "image/macbook.png"
        },
        {
                name: "Lenovo LOQ",
                price: "$799.99",
                category: "electronics",
                image: "image/lenovo loq.png"
        }

];
const grid = document.getElementById("productGrid");
const filter = document.getElementById("filter");

function showProducts(category) {
        grid.innerHTML = "";

        const filtered = category === "all"
                ? products
                : products.filter(p => p.category === category);

        filtered.forEach(p => {
                const card = document.createElement("div");
                card.className = "product-card";

                card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="product-title">${p.name}</div>
      <div class="product-price">${p.price}</div>
      <span class="badge ${p.category}">${p.category}</span>
    `;

                grid.appendChild(card);
        });
}

showProducts("all");

filter.addEventListener("change", e => {
        showProducts(e.target.value);
});
