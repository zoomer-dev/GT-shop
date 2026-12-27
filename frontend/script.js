
const tg = window.Telegram.WebApp;

// Подготовка Telegram Mini App
tg.ready();
tg.expand();

// =========================
// ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ
// =========================

const user = tg.initDataUnsafe.user;

const usernameElement = document.getElementById("username");
const avatarElement = document.getElementById("avatar");

if (user) {
    usernameElement.textContent = user.username
        ? "@" + user.username
        : user.first_name;

    if (user.photo_url) {
        avatarElement.src = user.photo_url;
    }
} else {
    usernameElement.textContent = "@demo_user";
}

// =========================
// ТЕСТОВЫЕ ТОВАРЫ
// =========================

const products = [
    {
        id: 1,
        country: "USA",
        flag: "🇺🇸",
        stock: 12,
        time: "7 дней",
        price: 199
    },

    {
        id: 2,
        country: "Germany",
        flag: "🇩🇪",
        stock: 8,
        time: "14 дней",
        price: 249
    },

    {
        id: 3,
        country: "Ukraine",
        flag: "🇺🇦",
        stock: 5,
        time: "3 дня",
        price: 149
    },

    {
        id: 4,
        country: "France",
        flag: "🇫🇷",
        stock: 0,
        time: "30 дней",
        price: 299
    }
];

// =========================
// ОТОБРАЖЕНИЕ КАТАЛОГА
// =========================

const productsContainer = document.getElementById("products");

function renderProducts() {

    productsContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product";

        card.innerHTML = `
            <div class="flag-wrapper">
                <span class="flag">
                    ${product.flag}
                </span>
            </div>

            <div class="product-info">

                <h3>${product.country}</h3>

                <p class="stock">
                    ${product.stock > 0
                        ? "● В наличии: " + product.stock
                        : "● Нет в наличии"}
                </p>

                <p>
                    ◷ Отлёжка: ${product.time}
                </p>

            </div>

            <div class="product-price">

                <div class="price">
                    ${product.price} ₽
                </div>

                <button
                    class="buy-button"
                    ${product.stock === 0 ? "disabled" : ""}
                    onclick="buyProduct(${product.id})"
                >
                    ${product.stock > 0 ? "Купить" : "Нет"}
                </button>

            </div>
        `;

        productsContainer.appendChild(card);

    });
}

// Запускаем создание карточек
renderProducts();

// =========================
// КНОПКИ
// =========================

function buyProduct(id) {

    const product = products.find(item => item.id === id);

    if (!product) {
        return;
    }

    alert(
        "Вы выбрали: " + product.country +
        "\nЦена: " + product.price + " ₽" +
        "\nОтлёжка: " + product.time
    );
}

function openSupport() {
    window.open("https://t.me/YOUR_SUPPORT");
}

function showAllProducts() {
    alert("Полный каталог");
}

function openHome() {
    alert("Главная");
}

function openCart() {
    alert("Корзина");
}

function openHistory() {
    alert("История заказов");
}
