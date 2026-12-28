
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

// НАСТРОЙКИ

const SUPPORT = "YOUR_SUPPORT";
const SELLER = "YOUR_SELLER";
const REVIEWS = "YOUR_REVIEWS";
const BOT_USERNAME = "YOUR_BOT";

// ТОВАРЫ

const products = [
    {
        id: 1,
        title: "Цифровой товар #1",
        country: "Украина",
        countryCode: "+380",
        sku: "UA48271",
        description: "Цифровой продукт",
        price: 15,
        popular: true,
        flag: "🇺🇦"
    },

    {
        id: 2,
        title: "Цифровой товар #2",
        country: "США",
        countryCode: "+1",
        sku: "US58321",
        description: "Цифровой продукт",
        price: 25,
        popular: true,
        flag: "🇺🇸"
    },

    {
        id: 3,
        title: "Цифровой товар #3",
        country: "Германия",
        countryCode: "+49",
        sku: "DE39142",
        description: "Цифровой продукт",
        price: 20,
        popular: false,
        flag: "🇩🇪"
    },

    {
        id: 4,
        title: "Цифровой товар #4",
        country: "Франция",
        countryCode: "+33",
        sku: "FR48271",
        description: "Цифровой продукт",
        price: 30,
        popular: false,
        flag: "🇫🇷"
    }
];

// ТЕСТОВАЯ ИСТОРИЯ

const history = [
    {
        title: "Цифровой товар #1",
        price: 15,
        date: "28.12.2026"
    }
];

// ТЕСТОВЫЕ РОЗЫГРЫШИ

const giveaways = [
    {
        title: "Розыгрыш GT Shop",
        prize: "Специальный приз",
        description: "Участвуй и получи шанс выиграть приз."
    },

    {
        title: "Большой розыгрыш",
        prize: "Цифровой приз",
        description: "Следи за обновлениями магазина."
    }
];

// TELEGRAM USER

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

// РЕФЕРАЛЬНАЯ ССЫЛКА

const userId = user?.id || 123456;

const referralLink =
    "https://t.me/" + BOT_USERNAME + "?start=" + userId;

document.getElementById("referralLink").textContent = referralLink;

// ТЕСТОВАЯ СТАТИСТИКА

document.getElementById("soldCount").textContent = "1250";
document.getElementById("usersCount").textContent = "850";

// КАРТОЧКИ ТОВАРОВ

function renderProducts(list, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    list.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <span class="product-flag">${product.flag}</span>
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

            <button class="main-btn" onclick="openProduct(${product.id})">
                Купить
            </button>
        `;

        container.appendChild(card);
    });
}

// ПОПУЛЯРНЫЕ ТОВАРЫ

renderProducts(
    products.filter(product => product.popular),
    "popularProducts"
);

// ПОЛНЫЙ КАТАЛОГ

renderProducts(
    products,
    "allProducts"
);

// СТРАНИЦА ТОВАРА

function openProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    document.getElementById("productDetails").innerHTML = `
        <div class="product-detail">

            <div class="detail-image">
                <span class="product-flag">${product.flag}</span>
            </div>

            <h2>${product.title}</h2>

            <p>${product.description}</p>

            <div class="detail-row">
                <span>Страна</span>
                <span>${product.country}</span>
            </div>

            <div class="detail-row">
                <span>Код страны</span>
                <span>${product.countryCode}</span>
            </div>

            <div class="detail-row">
                <span>Категория</span>
                <span>Цифровой товар</span>
            </div>

            <div class="product-code">
                ${product.sku}
            </div>

            <div class="code-explanation">
                <p>
                    При обращении к продавцу укажите этот номер,
                    чтобы мы могли быстрее найти нужный товар.
                </p>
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

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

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
    window.open(
        "https://t.me/" + SUPPORT.replace("@", ""),
        "_blank"
    );
}

function openSeller() {
    window.open(
        "https://t.me/" + SELLER.replace("@", ""),
        "_blank"
    );
}

function openReviews() {
    window.open(
        "https://t.me/" + REVIEWS.replace("@", ""),
        "_blank"
    );
}

// КОПИРОВАНИЕ ССЫЛКИ

function copyReferral() {
    navigator.clipboard.writeText(referralLink)
        .then(() => {
            alert("Ссылка скопирована!");
        })
        .catch(() => {
            alert("Скопируй ссылку вручную: " + referralLink);
        });
}

// ВЫВОД

function withdraw() {
    alert("Вывод средств будет доступен после подключения backend.");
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
                onclick="alert('Участие будет доступно после подключения backend.')">
                Участвовать
            </button>
        `;

        container.appendChild(card);
    });
}

renderGiveaways();
