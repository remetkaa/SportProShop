// auth.js - управление авторизацией для всего сайта

// ============================================
// КОНСТАНТЫ ДЛЯ LOCALSTORAGE
// ============================================
const AUTH_KEYS = {
    IS_LOGGED_IN: 'isLoggedIn',
    USER_NAME: 'userName',
    USER_EMAIL: 'userEmail',
    USER_DATA: 'userData'
};

// ============================================
// ОСНОВНЫЕ ФУНКЦИИ АВТОРИЗАЦИИ
// ============================================

// Проверяет авторизацию и обновляет навигацию
function checkAuth() {
    console.log('Проверяем авторизацию...');
    
    const isLoggedIn = localStorage.getItem(AUTH_KEYS.IS_LOGGED_IN) === 'true';
    const userName = localStorage.getItem(AUTH_KEYS.USER_NAME);
    
    console.log('Статус входа:', isLoggedIn);
    console.log('Имя пользователя:', userName);
    
    if (isLoggedIn && userName) {
        updateNavigation(userName);
    } else {
        showDefaultNavigation();
    }
}

// Обновляет навигацию для авторизованного пользователя
function updateNavigation(userName) {
    console.log('Обновляем навигацию для:', userName);
    
    const navActions = document.querySelector('.nav-actions');
    
    if (!navActions) {
        console.log('Элемент .nav-actions не найден');
        return;
    }
    
    // Создаем HTML для авторизованного пользователя
    navActions.innerHTML = `
        <div class="user-info">
            <span class="user-name">
                <i class="fas fa-user"></i> ${userName}
            </span>
            <button class="btn-logout" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Выйти
            </button>
        </div>
    `;
    
    console.log('Навигация обновлена');
}

// Показывает стандартную навигацию (кнопки Войти/Регистрация)
function showDefaultNavigation() {
    console.log('Показываем стандартную навигацию');
    
    const navActions = document.querySelector('.nav-actions');
    
    if (!navActions) {
        console.log('Элемент .nav-actions не найден');
        return;
    }
    
    navActions.innerHTML = `
        <a href="login.html" class="btn-login">
            <i class="fas fa-sign-in-alt"></i> Войти
        </a>
        <a href="register.html" class="btn-register">
            <i class="fas fa-user-plus"></i> Регистрация
        </a>
    `;
}

// Выход из системы
function logout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        console.log('Выход из системы');
        
        // Удаляем все данные авторизации
        Object.values(AUTH_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        
        // Показываем стандартную навигацию
        showDefaultNavigation();
        
        // Перенаправляем на главную страницу
        window.location.href = 'index.html';
    }
}

// Получает информацию о текущем пользователе
function getCurrentUser() {
    return {
        isLoggedIn: localStorage.getItem(AUTH_KEYS.IS_LOGGED_IN) === 'true',
        userName: localStorage.getItem(AUTH_KEYS.USER_NAME),
        userEmail: localStorage.getItem(AUTH_KEYS.USER_EMAIL)
    };
}

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================

// Показывает приветствие на главной странице
function showWelcomeMessage() {
    const user = getCurrentUser();
    
    if (user.isLoggedIn && user.userName) {
        const welcomeSection = document.getElementById('welcome-section');
        
        if (welcomeSection) {
            welcomeSection.style.display = 'block';
            document.getElementById('welcome-name').textContent = user.userName;
        }
    }
}

// Проверяет, авторизован ли пользователь
function isAuthenticated() {
    return localStorage.getItem(AUTH_KEYS.IS_LOGGED_IN) === 'true';
}

// Перенаправляет на страницу входа если не авторизован
function requireAuth(redirectUrl = 'login.html') {
    if (!isAuthenticated()) {
        alert('Для доступа к этой странице необходимо войти в систему');
        window.location.href = redirectUrl;
        return false;
    }
    return true;
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ============================================

// Эта функция запускается при загрузке каждой страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Инициализация системы авторизации...');
    
    // Проверяем и обновляем навигацию
    checkAuth();
    
    // Показываем приветствие на главной
    if (window.location.pathname.includes('index.html') || 
        window.location.pathname === '/' || 
        window.location.pathname.endsWith('/')) {
        showWelcomeMessage();
    }
    
    console.log('Система авторизации инициализирована');
});

// Делаем функции доступными глобально
window.logout = logout;
window.getCurrentUser = getCurrentUser;
window.isAuthenticated = isAuthenticated;
window.requireAuth = requireAuth;