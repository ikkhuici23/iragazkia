const productsDataFile = "products.json"

async function loadData(file) {
    return await fetch(file).then(response => response.json());
}

function showProducts(products) {
    const productsListDiv = document.getElementById("products-list");

    productsListDiv.innerHTML = "";

    products.forEach(product => {
        const productDiv = document.createElement("div");

        productDiv.className = "product";
        productDiv.innerHTML = `
            <img class="product-image" src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price}€</p>
        `;

        productsListDiv.append(productDiv);
    });
}

function filterProducts(category) {
    loadData(productsDataFile).then(data => {
        const productsData = category === "all"
            ? Object.values(data.products).flat()
            : data.products[category];

        showProducts(productsData);
    });
}

window.addEventListener("load", () => {
    document.querySelectorAll("#filters [data-category]").forEach(button => {
        button.addEventListener("click", () => {
            filterProducts(button.dataset.category);
        });
    });
});
