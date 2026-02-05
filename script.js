// Данные товаров
const products = [
    // Футбольные товары
    {
        id: 1,
        name: "Футбольный мяч Adidas Champions League",
        price: 3499,
        category: "football",
        image: "https://avatars.mds.yandex.net/get-mpic/12415859/2a00000197ddd94a30dfbd95f15b0d7a604d/orig"
    },
    {
        id: 2,
        name: "Футбольные бутсы Nike Mercurial",
        price: 12999,
        category: "football",
        image: "https://cdn1.ozone.ru/s3/multimedia-p/c600/6380824333.jpg"
    },
    {
        id: 3,
        name: "Футбольная форма команды",
        price: 5999,
        category: "football",
        image: "https://ir.ozone.ru/s3/multimedia-h/c600/6842770577.jpg"
    },

    // Баскетбольные товары
    {
        id: 4,
        name: "Баскетбольный мяч Spalding NBA",
        price: 4599,
        category: "basketball",
        image: "https://cdn1.ozone.ru/s3/multimedia-t/c600/6634633169.jpg"
    },
    {
        id: 5,
        name: "Баскетбольные кроссовки Jordan",
        price: 15999,
        category: "basketball",
        image: "https://avatars.mds.yandex.net/get-mpic/16111726/img_id1980585238905611925.jpeg/orig"
    },
    {
        id: 6,
        name: "Баскетбольная сетка с щитом",
        price: 8999,
        category: "basketball",
        image: "https://avatars.mds.yandex.net/i?id=ecde6c827021affe83ff39427bd608bb_l-10703682-images-thumbs&n=13"
    },

    // Теннисные товары
    {
        id: 7,
        name: "Теннисная ракетка Wilson Pro",
        price: 8999,
        category: "tennis",
        image: "https://avatars.mds.yandex.net/i?id=77d3f6a6dfd7a7ec41e0726fe6dff7e55d4ae02f-7013926-images-thumbs&n=13"
    },
    {
        id: 8,
        name: "Теннисные мячи Wilson (4 шт)",
        price: 1299,
        category: "tennis",
        image: "https://myachiki.by/upload/iblock/8fa/1ex6qu198q8qyxu2nl0dracedzbtahgz.webp"
    },
    {
        id: 9,
        name: "Чехол для теннисных ракеток",
        price: 2499,
        category: "tennis",
        image: "https://ir.ozone.ru/multimedia/1036509012.jpg"
    },

    // Беговые товары
    {
        id: 10,
        name: "Беговые кроссовки Nike Air Zoom",
        price: 11999,
        category: "running",
        image: "https://avatars.mds.yandex.net/get-mpic/1859594/2a000001934fdd6748cee4361e504389609b/orig"
    },
    {
        id: 11,
        name: "Фитнес-браслет Garmin Forerunner",
        price: 17999,
        category: "running",
        image: "https://avatars.mds.yandex.net/get-mpic/12371932/2a0000019214f9613baee9565606ac64abe0/orig"
    },
    {
        id: 12,
        name: "Бутылка для воды Salomon",
        price: 2999,
        category: "running",
        image: "https://avatars.mds.yandex.net/i?id=6c562f13632747c1b5e085a0a80d4bf6_l-11547768-images-thumbs&n=13"
    },

    // Гольф товары
    {
        id: 13,
        name: "Набор клюшек для гольфа",
        price: 35999,
        category: "golf",
        image: "https://avatars.mds.yandex.net/i?id=6e34010563bfe6e613fe6f5260c0199d_l-10353822-images-thumbs&n=13"
    },
    {
        id: 14,
        name: "Мячи для гольфа Titleist (12 шт)",
        price: 2999,
        category: "golf",
        image: "https://avatars.mds.yandex.net/get-mpic/10637301/2a00000197a374902fcc2c1b911104b1095b/orig"
    },
    {
        id: 15,
        name: "Сумка для гольфа на тележке",
        price: 12999,
        category: "golf",
        image: "https://avatars.mds.yandex.net/get-mpic/4219828/img_id2056554201968885322.jpeg/orig"
    },

    // Велосипеды и аксессуары
    {
        id: 16,
        name: "Горный велосипед Trek X-Caliber",
        price: 45999,
        category: "bicycles",
        image: "https://avatars.mds.yandex.net/get-mpic/96484/img_id8950192733446792558/orig"
    },
    {
        id: 17,
        name: "Велосипедный шлем Giro",
        price: 4999,
        category: "bicycles",
        image: "https://avatars.mds.yandex.net/get-mpic/1581127/img_id4097663541105468490.jpeg/orig"
    },
    {
        id: 18,
        name: "Велосипедная фара CatEye",
        price: 2499,
        category: "bicycles",
        image: "https://gipermir.com/wa-data/public/shop/products/81/50/75081/images/52957/52957.970.jpg"
    },

    // Спортивная одежда
    {
        id: 19,
        name: "Термобелье для спорта",
        price: 3499,
        category: "clothing",
        image: "https://cdn1.ozone.ru/s3/multimedia-d/c600/6291278713.jpg"
    },
    {
        id: 20,
        name: "Спортивный костюм Adidas",
        price: 7999,
        category: "clothing",
        image: "https://avatars.mds.yandex.net/i?id=1e2cef31c188a941db22750a78eeb4c4_l-9182192-images-thumbs&n=13"
    },
    {
        id: 21,
        name: "Компрессионные гетры",
        price: 1999,
        category: "clothing",
        image: "https://avatars.mds.yandex.net/i?id=2a0000019b6cc86bd16ea354cded38d18be7-19015452-yarec&n=13"
    },

    // Спортивное оборудование
    {
        id: 22,
        name: "Разборные гантели 2x20 кг",
        price: 8999,
        category: "equipment",
        image: "https://avatars.mds.yandex.net/i?id=52dde72848e98b469fa2eedff9915c98_l-5338505-images-thumbs&n=13"
    },
    {
        id: 23,
        name: "Скейтборд профессиональный",
        price: 12999,
        category: "equipment",
        image: "https://avatars.mds.yandex.net/get-mpic/5169675/2a00000195af1dd53c187b930306410ab750/orig"
    },
    {
        id: 24,
        name: "Коврик для йоги премиум класса",
        price: 1999,
        category: "equipment",
        image: "https://avatars.mds.yandex.net/i?id=d56255661a5b7aca6f1199067978d2f0_l-8497122-images-thumbs&n=13"
    }
];

// Корзина
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Функция для обновления счетчика корзины
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// Функция для отображения популярных товаров на главной странице
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    // Используем первые 6 товаров для главной страницы
    const featuredProducts = [
        products[0], // Футбольный мяч
        products[1], // Футбольные бутсы
        products[2], // Футбольная форма
        products[3], // Баскетбольный мяч
        products[4], // Баскетбольные кроссовки
        products[5]  // Баскетбольная сетка
    ];
    
    container.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price.toLocaleString()} ₽</p>
                <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Добавить в корзину
                </button>
            </div>
        </div>
    `).join('');
}

// Функция для отображения последних отзывов на главной
function displayFeaturedReviews() {
    const container = document.getElementById('featured-reviews');
    if (!container) return;
    
    // Получаем отзывы из localStorage
    const reviews = JSON.parse(localStorage.getItem('reviews')) || [
        {
            id: 1,
            name: "Алексей Иванов",
            text: "Отличный магазин! Заказал футбольный мяч, доставили быстро.",
            rating: 5,
            date: "2024-01-15"
        },
        {
            id: 2,
            name: "Мария Петрова",
            text: "Купила кроссовки для бега. Очень удобные!",
            rating: 4,
            date: "2024-01-20"
        }
    ];
    
    // Берем только 3 последних отзыва
    const featuredReviews = reviews.slice(-3);
    
    container.innerHTML = featuredReviews.map(review => `
        <div class="product-card">
            <div class="product-info">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h3 class="product-title" style="margin: 0;">${review.name}</h3>
                    <div style="color: #f39c12; font-size: 0.9rem;">
                        ${generateStars(review.rating)}
                    </div>
                </div>
                <p style="color: #666; font-style: italic; margin-bottom: 1rem;">"${review.text.substring(0, 100)}${review.text.length > 100 ? '...' : ''}"</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <small style="color: #888;">${formatDateShort(review.date)}</small>
                    <a href="reviews.html" style="color: #3498db; text-decoration: none;">
                        Читать далее <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Функция для генерации звезд
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Функция для короткого формата даты
function formatDateShort(dateString) {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${day}.${month}.${date.getFullYear()}`;
}

// Функция добавления в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Показываем уведомление
    showNotification('Товар добавлен в корзину!');
}

// Функция показа уведомления
function showNotification(message) {
    // Удаляем старое уведомление, если есть
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализация...');
    updateCartCount();
    
    // Проверяем, на какой странице мы находимся
    if (document.getElementById('featured-products')) {
        displayFeaturedProducts();
    }
    
    if (document.getElementById('featured-reviews')) {
        displayFeaturedReviews();
    }
    
    // Инициализация страницы товаров
    if (document.getElementById('all-products')) {
        // Загружаем функцию displayAllProducts из products.html
        if (typeof displayAllProducts === 'function') {
            displayAllProducts();
        }
    }
    
    // Проверяем, есть ли контейнер для товаров
    const container = document.getElementById('featured-products');
    if (container) {
        console.log('Контейнер для товаров найден');
    }
});

// Добавляем анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);