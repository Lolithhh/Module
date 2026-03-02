// Функция для валидации email
export function initValidation() {
    const form = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('emailInput');
    const errorDiv = document.getElementById('errorMessage');
    
    if (form && emailInput && errorDiv) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Отменяем отправку формы
            
            const email = emailInput.value.trim();
            
            // Очищаем предыдущее сообщение об ошибке
            errorDiv.textContent = '';
            
            // Проверка на пустое поле
            if (email === '') {
                errorDiv.textContent = 'Пожалуйста, введите email';
                return;
            }
            
            // Простая валидация email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                errorDiv.textContent = 'Введите корректный email (например: name@domain.com)';
                return;
            }
            
            // Если всё ок
            alert('Спасибо за подписку!'); // Здесь можно отправить данные на сервер
            emailInput.value = ''; // Очищаем поле
        });
        
        // Очищаем ошибку при вводе
        emailInput.addEventListener('input', () => {
            errorDiv.textContent = '';
        });
    }
}