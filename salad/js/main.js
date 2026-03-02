// Импортируем модули
import { initBurger } from './modules/burger.js';
import { initValidation } from './modules/validation.js';
import { showMessage } from './modules/utils.js';

// Функция инициализации всего приложения
function initApp() {
    console.log('Приложение запущено');
    
    // Инициализация бургер-меню
    initBurger();
    
    // Инициализация валидации формы
    initValidation();
    
    // Показываем приветственное сообщение (для примера)
    showMessage('Страница загружена', 'success');
}

// Запускаем приложение после полной загрузки DOM
document.addEventListener('DOMContentLoaded', initApp);