// Вспомогательные функции
export function showMessage(message, type = 'info') {
    console.log(`[${type.toUpperCase()}]: ${message}`);
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString('ru-RU');
}