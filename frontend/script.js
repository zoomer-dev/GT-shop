
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

// НАСТРОЙКИ

const SUPPORT = "@r_rserr";
const SELLER = "@r_rserr";
const REVIEWS = "@huskar_repa";

// ДЕМО-ДАННЫЕ

const products = [
    {
        id: 1,
        title: "Цифровой товар #1",
        country: "Украина",
        code: "+380",
        description: "Цифровой продукт",
        price: 15,
        popular: true,
        icon: "🇺🇦"
    },

    {
        id: 2,
        title: "Цифровой товар #2",
        country: "США",
        code: "+1",
        description: "Цифровой продукт",
        price: 25,
        popular: true,
        icon: "🇺🇸"
    },

    {
        id: 3,
        title: "Цифровой товар #3",
        country: "Германия",
        code: "+49",
        description: "Цифровой продукт",
        price: 20,
        popular: false,
        icon: "🇩🇪"
    },

    {
        id: 4,
        title: "Цифровой товар #4",
        country: "Франция",
        code: "+33",
        description: "Цифровой продукт",
        price: 30,
        popular: false,
        icon: "🇫🇷"
    }
];

// ДЕМО-ИСТОРИЯ

const history = [
    {
        title: "Цифровой товар #1",
        price: 15,
        date: "28.12.2026"
    }
];

// ДЕМО-РОЗЫГРЫШИ

const giveaways = [
    {
        title: "Розыгрыш цифрового товара",
        prize: "Цифровой приз",
        description: "Участвуй в розыгрыше и получи шанс выиграть приз."
    },

    {
        title: "Большой розыгрыш GT Shop",
        prize: "Специальный приз",
        description: "Следи за обновлениями магазина и участвуй."
    }
];

// ПОЛЬЗОВАТЕЛЬ TELEGRAM

const user = tg.initDataUnsafe?.user;

if (user) {
    const name = user.username
        ? "@" + user.username
        : user.first_name;

    document.getElementById("userName").textContent = name;
    document.getElementById("profileName").textContent = name;

    if (user.photo_url) {
        document.getElementById("userAvatar").src = user.photo_url;
        document.getElementById("profileAvatar").src = user.photo_url;
    }
}

// ССЫЛКА ПРИГЛАШЕНИЯ

const userId = user?.id || 123456;

const referralLink =
    "https://t.me/YOUR_BOT?start=" + userId;

document.getElementById("referralLink").textContent = referralLink;

// СТАТИСТИКА

document.getElementById("soldCount").textContent = "1250";
document.getElementById("usersCount").textContent = "850";

// РЕНДЕР ТОВАРОВ

function renderProducts(list, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    list.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                ${product.icon}
            </div>

            <div class="product-title">
                ${product.title}
            </div>

            <div class="product-description">
                ${product.country}
            </div>

            <div class="product-price">
                $${product.price}
            </div>

            <button class="main-btn"
                onclick="openProduct(${product.id})">
                Подробнее
            </button>
        `;

        container.appendChild(card);
    });
}

// ПОПУЛЯРНЫЕ

renderProducts(
    products.filter(product => product.popular),
    "popularProducts"
);

// ВСЕ ТОВАРЫ

renderProducts(
    products,
    "allProducts"
);

// ОТКРЫТИЕ ТОВАРА

function openProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    document.getElementById("productDetails").innerHTML = `
        <div class="product-detail">

            <div class="detail-image">
                ${product.icon}
            </div>

            <h2>${product.title}</h2>

            <p>${product.description}</p>

            <div class="detail-row">
                <span>Страна</span>
                <span>${product.country}</span>
            </div>

            <div class="detail-row">
                <span>Код страны</span>
                <span>${product.code}</span>
            </div>

            <div class="detail-row">
                <span>Категория</span>
                <span>Цифровой товар</span>
            </div>

            <div class="detail-price">
                $${product.price}
            </div>

            <button class="main-btn" onclick="openSeller()">
                Связаться с продавцом
            </button>

        </div>
    `;

    showPage("productPage");
}

// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll(".bottom-nav button").forEach(button => {
        button.classList.remove("active");
    });

    if (pageId === "friendsPage") {
        document.getElementById("friendsNav").classList.add("active");
    }

    if (pageId === "profilePage") {
        document.getElementById("profileNav").classList.add("active");
    }

    if (pageId === "giveawaysPage") {
        document.getElementById("giveawaysNav").classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// TELEGRAM ССЫЛКИ

function openSupport() {
    window.open("https://t.me/" + SUPPORT.replace("@", ""), "_blank");
}

function openSeller() {
    window.open("https://t.me/" + SELLER.replace("@", ""), "_blank");
}

function openReviews() {
    window.open("https://t.me/" + REVIEWS.replace("@", ""), "_blank");
}

// КОПИРОВАНИЕ РЕФЕРАЛЬНОЙ ССЫЛКИ

function copyReferral() {
    const link = referralLink;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(link).then(() => {
            alert("Ссылка скопирована!");
        });
    } else {
        alert(link);
    }
}

// ВЫВОД СРЕДСТВ

function withdraw() {
    alert("Вывод средств будет доступен после подключения сервера.");
}

// ИСТОРИЯ

function renderHistory() {
    const container = document.getElementById("historyList");

    container.innerHTML = "";

    history.forEach(item => {
        const card = document.createElement("div");

        card.className = "history-item";

        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>Дата покупки: ${item.date}</p>
            <span>$${item.price}</span>
        `;

        container.appendChild(card);
    });
}

renderHistory();

// РОЗЫГРЫШИ

function renderGiveaways() {
    const container = document.getElementById("giveawaysList");

    container.innerHTML = "";

    giveaways.forEach(item => {
        const card = document.createElement("div");

        card.className = "giveaway-card";

        card.innerHTML = `
            <div class="giveaway-icon">🎁</div>

            <h3>${item.title}</h3>

            <p>Приз: ${item.prize}</p>

            <p>${item.description}</p>

            <button class="main-btn"
                onclick="alert('Участие будет доступно после подключения сервера.')">
                Участвовать
            </button>
        `;

        container.appendChild(card);
    });
}

renderGiveaways();
