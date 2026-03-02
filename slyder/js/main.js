const slider = document.querySelector('.slider');
const leftBtn = document.querySelector('.left');
const rightBtn = document.querySelector('.right');

rightBtn.addEventListener('click', () => {
    slider.scrollBy({
        left: 300,
        behavior: 'smooth'
    });
});

leftBtn.addEventListener('click', () => {
    slider.scrollBy({
        left: -300,
        behavior: 'smooth'
    });
});