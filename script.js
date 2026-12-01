const menuToggle = document.getElementById("menu-toggle");
const navContainer = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navContainer.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navContainer.classList.remove("active");
    });
});

// ==========================
// AOS INIT
// ==========================

if (window.AOS) {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}
// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    console.log("Page Loaded");

    const loader = document.getElementById("loader");

    loader.classList.add("hide");

    setTimeout(() => {
        loader.remove();
    }, 600);

});
// ==========================
// SCROLL TO TOP
// ==========================

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ==========================
// ACTIVE NAVBAR (FINAL)
// ==========================

const navLinkItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinkItems.forEach((link) => link.classList.remove("active"));

        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );

        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  },
  {
    root: null,
    rootMargin: "-40% 0px -40% 0px",
    threshold: 0
  }
);

document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});
// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.getAttribute("data-target");

            let count = 0;
            const increment = target / 80;

            const updateCounter = () => {

                if (count < target) {

                    count += increment;
                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});
document.getElementById("year").textContent = new Date().getFullYear();

// ===========================================
// PRODUCT RENDER
// ===========================================

const productGrid = document.getElementById("productGrid");
const productModal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const closeModal = document.getElementById("closeModal");
const clearSearch = document.getElementById("clearSearch");
const sortProducts = document.getElementById("sortProducts");
function renderProducts(productList) {

    if (!productGrid) return;

    // Clear existing products
    productGrid.innerHTML = "";

    // No products message
    if (productList.length === 0) {
        noProducts.style.display = "block";
    } else {
        noProducts.style.display = "none";
    }

    // Update product count
    if (productCount) {
        productCount.textContent = `Showing ${productList.length} Products`;
    }

    // Build all cards at once
    const productsHTML = productList.map(product => `

        <div class="product-card">

            <div class="product-image">

                <img
                    src="${encodeURI(product.image)}"
                    alt="${product.name}"
                    loading="lazy"
                    decoding="async"
                    onerror="this.onerror=null;this.src='./Assets/no-image.webp';"
                >

            </div>

            <div class="product-content">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <button
                    class="view-product-btn"
                    onclick="openProduct(
                        '${product.image}',
                        '${product.name}',
                        '${product.category}',
                        '${product.body || ""}',
                        '${product.wattage || ""}',
                        '${product.cutout || ""}',
                        '${product.cct || ""}',
                        '${product.warranty || ""}',
                        '${product.mrp || ""}'
                    )"
                >
                    View Product
                </button>

            </div>

        </div>

    `).join("");

    // Insert all cards in one operation
    productGrid.innerHTML = productsHTML;
}
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
renderProducts(products);
// ======================================
// SEARCH + CATEGORY FILTER
// ======================================

const searchInput = document.getElementById("searchProduct");
const categoryButtons = document.querySelectorAll(".category-filter button");

let currentCategory = "All";

function filterProducts() {

    const search = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchSearch =
            product.name.toLowerCase().includes(search);

        return matchCategory && matchSearch;

    });

    if (sortProducts.value === "az") {

    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

} else if (sortProducts.value === "za") {

    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));

}

renderProducts(filteredProducts);

if (search.length) {

    clearSearch.style.display = "block";

} else {

    clearSearch.style.display = "none";

}

}

searchInput.addEventListener("input", filterProducts);

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentCategory = button.dataset.category;

        filterProducts();

    });

});
// ======================================
// CATEGORY PRODUCT COUNT
// ======================================

categoryButtons.forEach(button => {

    const category = button.dataset.category;

    if (category === "All") {

        button.textContent = `All (${products.length})`;

    } else {

        const count = products.filter(product =>
            product.category === category
        ).length;

        button.textContent = `${category} (${count})`;

    }

});
function openProduct(image, name, category) {

    // Set basic product information
    modalImage.src = image;
    modalTitle.textContent = name;
    modalCategory.textContent = category;

    // Find the complete product from products array
    const product = products.find(p => p.name === name);

    let specsHTML = "";

    if (product) {

        // ======================================
        // MODEL
        // ======================================

        specsHTML += `
            <div class="spec-row">
                <span>Model</span>
                <strong>${product.name}</strong>
            </div>
        `;


        // ======================================
        // PDF SPECIFICATIONS
        // ======================================

        if (
            product.specifications &&
            Object.keys(product.specifications).length > 0
        ) {

            Object.entries(product.specifications).forEach(
                ([label, value]) => {

                    specsHTML += `
                        <div class="spec-row">
                            <span>${label}</span>
                            <strong>${value}</strong>
                        </div>
                    `;

                }
            );

        }


        // ======================================
        // OLD PRODUCT SPECIFICATIONS
        // Only show these if PDF specifications
        // are NOT available
        // ======================================

        else {

            if (product.body) {

                specsHTML += `
                    <div class="spec-row">
                        <span>Body</span>
                        <strong>${product.body}</strong>
                    </div>
                `;

            }


            if (product.wattage) {

                specsHTML += `
                    <div class="spec-row">
                        <span>Wattage</span>
                        <strong>${product.wattage}</strong>
                    </div>
                `;

            }


            if (product.cutout) {

                specsHTML += `
                    <div class="spec-row">
                        <span>Cutout</span>
                        <strong>${product.cutout}</strong>
                    </div>
                `;

            }


            if (product.cct) {

                specsHTML += `
                    <div class="spec-row">
                        <span>CCT</span>
                        <strong>${product.cct}</strong>
                    </div>
                `;

            }


            if (product.warranty) {

                specsHTML += `
                    <div class="spec-row">
                        <span>Warranty</span>
                        <strong>${product.warranty}</strong>
                    </div>
                `;

            }

        }


        // ======================================
// PRICE / DLP
// ======================================

if (product.prices && Object.keys(product.prices).length > 0) {

    Object.entries(product.prices).forEach(([variant, price]) => {

        specsHTML += `
            <div class="spec-row">
                <span>${variant}</span>
                <strong class="price-row">
                    ₹${price}
                </strong>
            </div>
        `;

    });

} else {

    specsHTML += `
        <div class="spec-row">
            <span>Price</span>
            <strong class="price-row">
                Not provided
            </strong>
        </div>
    `;

}


        // ======================================
        // INSERT SPECIFICATIONS
        // ======================================

        document.getElementById("modalSpecs").innerHTML = specsHTML;


        // ======================================
        // WHATSAPP MESSAGE
        // ======================================

        const message = `Hello Sai Baba Products Team,

I am interested in this product.

Product Code: ${product.name}
Category: ${product.category}

Please share the complete product details and best price.

Thank you.`;

document.getElementById("whatsappBtn").href =
    `https://wa.me/918435244444?text=${encodeURIComponent(message)}`;

    }


    // ======================================
    // OPEN MODAL
    // ======================================

    productModal.classList.add("active");

}
      


function closeProduct() {

    productModal.classList.remove("active");

}

closeModal.addEventListener("click", closeProduct);

productModal.addEventListener("click", function (e) {

    if (e.target === productModal) {
        closeProduct();
    }

});

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        closeProduct();
    }

});
if (clearSearch) {

    clearSearch.addEventListener("click", () => {

        searchInput.value = "";

        currentCategory = "All";

        categoryButtons.forEach(btn => btn.classList.remove("active"));

        categoryButtons[0].classList.add("active");

        filterProducts();

    });

}
if (sortProducts) {

    sortProducts.addEventListener("change", () => {

        filterProducts();

    });

}