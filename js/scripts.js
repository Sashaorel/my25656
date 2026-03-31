function shootsmth() {
    const container = document.querySelector('.kiss-container');
    const photo = document.querySelector('.sasha-image');

    // 1. Ефект збільшення фото
    if (photo) {
        photo.classList.add('is-growing');
        
        // Прибираємо клас через 400мс, щоб фото повернулося назад
        setTimeout(() => {
            photo.classList.remove('is-growing');
        }, 400);
    }

    // 2. Твій існуючий код для поцілунків
    for (let i = 0; i < 20; i++) {
        const kiss = document.createElement('div');
        kiss.classList.add('kiss');

        const kisses = ['💋','😘','😍'];
        kiss.textContent = kisses[Math.floor(Math.random() * kisses.length)];

        // випадкова позиція
        kiss.style.left = Math.random() * 100 + '%';
        kiss.style.top = Math.random() * 100 + '%';

        // випадкова швидкість
        kiss.style.animationDuration = (2 + Math.random() * 3) + 's';

        container.appendChild(kiss);

        setTimeout(() => {
            kiss.remove();
        }, 4000);
    }
}