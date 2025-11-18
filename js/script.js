// ===== Пасхалки и интерактивность =====

// Пасхалка: Счётчик кликов на логотип
let logoClickCount = 0;
const logo = document.querySelector('.logo');

if (logo) {
    logo.addEventListener('click', function() {
        logoClickCount++;
        
        if (logoClickCount === 5) {
            console.log("%c🎊 Ты нашёл пасхалку #3! Кликни на логотип ещё 5 раз для бонуса!", "font-size: 14px; color: #ff6b6b; font-weight: bold;");
        }
        
        if (logoClickCount === 10) {
            triggerConfetti();
            console.log("%c🎉 БОНУС РАЗБЛОКИРОВАН! Ты настоящий охотник за пасхалками!", "font-size: 16px; color: #4ecdc4; font-weight: bold; background: #fffacd; padding: 10px;");
        }
    });
}

// Пасхалка: Триггер конфетти
function triggerConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 2 + 2;
        const xMove = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { transform: 'translateY(0) translateX(0)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) translateX(${xMove}px)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }
}

// Пасхалка: Функция для кнопки в подвале
function triggerEasterEgg() {
    const messages = [
        "🎊 Отлично! Ты нашёл пасхалку #4!",
        "🔥 Ты на огне! Ищи ещё!",
        "💎 Редкая находка!",
        "🚀 Ты легенда!",
        "✨ Магия случается здесь!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    console.log("%c" + randomMessage, "font-size: 16px; color: #ff6b6b; font-weight: bold;");
    triggerConfetti();
}

// Пасхалка: Секретный код (Konami Code)
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            activateKonamiCode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateKonamiCode() {
    console.log("%c🎮 KONAMI CODE АКТИВИРОВАН! Пасхалка #5 разблокирована!", "font-size: 18px; color: #ff6b6b; font-weight: bold; background: #fffacd; padding: 10px;");
    
    // Инвертируем цвета на странице
    document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    
    // Показываем скрытое сообщение
    const secretMessage = document.createElement('div');
    secretMessage.style.position = 'fixed';
    secretMessage.style.top = '50%';
    secretMessage.style.left = '50%';
    secretMessage.style.transform = 'translate(-50%, -50%)';
    secretMessage.style.background = 'rgba(0, 0, 0, 0.9)';
    secretMessage.style.color = '#4ecdc4';
    secretMessage.style.padding = '40px';
    secretMessage.style.borderRadius = '10px';
    secretMessage.style.zIndex = '10000';
    secretMessage.style.textAlign = 'center';
    secretMessage.style.fontSize = '20px';
    secretMessage.style.fontWeight = 'bold';
    secretMessage.style.maxWidth = '500px';
    
    secretMessage.innerHTML = `
        <p>🎮 РЕЖИМ МАТРИЦЫ АКТИВИРОВАН 🎮</p>
        <p style="font-size: 14px; margin-top: 20px;">Ты нашёл секретный код! Нажми на это окно, чтобы вернуться в нормальный режим.</p>
    `;
    
    secretMessage.addEventListener('click', function() {
        document.body.style.filter = 'none';
        secretMessage.remove();
    });
    
    document.body.appendChild(secretMessage);
    
    triggerConfetti();
}

// Пасхалка: Скрытая пасхалка при наведении на определённый элемент
const allElements = document.querySelectorAll('*');
let secretElementFound = false;

allElements.forEach((el, index) => {
    if (index % 137 === 0 && !secretElementFound) {  // Магическое число 137
        el.addEventListener('mouseenter', function() {
            if (!secretElementFound) {
                console.log("%c✨ Пасхалка #6: Ты нашёл элемент с магическим номером! Поздравляем!", "font-size: 14px; color: #ffe66d; font-weight: bold;");
                secretElementFound = true;
                this.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.8)';
            }
        });
    }
});

// Пасхалка: Случайное сообщение при прокрутке
let scrollMessageShown = false;

window.addEventListener('scroll', function() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    if (scrollPercentage > 50 && !scrollMessageShown) {
        console.log("%c📜 Пасхалка #7: Ты прошёл половину пути! Продолжай в том же духе!", "font-size: 14px; color: #4ecdc4; font-weight: bold;");
        scrollMessageShown = true;
    }
});

// Пасхалка: Скрытая информация при наведении на определённый текст
const footerText = document.querySelector('.footer p:first-child');
if (footerText) {
    footerText.style.cursor = 'pointer';
    footerText.title = 'Кликни на меня!';
    
    footerText.addEventListener('click', function() {
        console.log("%c❤️ Пасхалка #8: Спасибо за внимание к деталям! Ты настоящий профессионал!", "font-size: 14px; color: #ff6b6b; font-weight: bold;");
        alert('❤️ Спасибо за то, что учишься веб-разработке! Ты молодец!');
    });
}

// Пасхалка: Скрытое сообщение при двойном клике
let doubleClickCount = 0;

document.addEventListener('dblclick', function(e) {
    if (e.target.tagName === 'P' || e.target.tagName === 'H3') {
        doubleClickCount++;
        
        if (doubleClickCount === 3) {
            console.log("%c🎯 Пасхалка #9: Ты мастер двойного клика! Три раза — и ты легенда!", "font-size: 14px; color: #ff6b6b; font-weight: bold;");
            doubleClickCount = 0;
        }
    }
});

// Пасхалка: Пасхалка при нажатии на определённую комбинацию
let clickSequence = [];
const secretSequence = ['task-card', 'tag-card', 'card'];

document.addEventListener('click', function(e) {
    const classList = e.target.className;
    
    for (let className of secretSequence) {
        if (classList.includes(className)) {
            clickSequence.push(className);
            break;
        }
    }
    
    if (clickSequence.length > 3) {
        clickSequence.shift();
    }
    
    if (clickSequence.join('-').includes('task-card-tag-card-card')) {
        console.log("%c🏆 Пасхалка #10: ФИНАЛЬНАЯ ПАСХАЛКА! Ты нашёл все! Ты легенда интернета!", "font-size: 16px; color: #4ecdc4; font-weight: bold; background: #fffacd; padding: 10px;");
        triggerConfetti();
    }
});

// Функция для плавной прокрутки
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Пасхалка: Сообщение при загрузке страницы
window.addEventListener('load', function() {
    console.log("%c%c", "font-size: 50px; background: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2250%22 text-anchor=%22middle%22 dy=%22.3em%22%3E📚%3C/text%3E%3C/svg%3E') center / cover;");
    
    console.log("%cДобро пожаловать на HTML-Учебник! 🎉", "font-size: 24px; color: #ff6b6b; font-weight: bold;");
    console.log("%cНа этом сайте спрятано 10 пасхалок. Найди их все!", "font-size: 14px; color: #4ecdc4;");
    console.log("%cПодсказки:", "font-size: 12px; font-weight: bold;");
    console.log("%c1. Проверь консоль (уже нашёл!)", "font-size: 12px; color: #666;");
    console.log("%c2. Кликни на кнопку в задании", "font-size: 12px; color: #666;");
    console.log("%c3. Кликни на логотип 10 раз", "font-size: 12px; color: #666;");
    console.log("%c4. Кликни на текст в подвале", "font-size: 12px; color: #666;");
    console.log("%c5. Введи код: ↑ ↑ ↓ ↓ ← → ← → B A", "font-size: 12px; color: #666;");
    console.log("%c6-10. Ищи внимательнее! 🔍", "font-size: 12px; color: #666;");
});

// Пасхалка: Анимация при наведении на код
const codeBlocks = document.querySelectorAll('.code-block');
codeBlocks.forEach(block => {
    block.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });
    
    block.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Пасхалка: Скрытое сообщение при нажатии на определённую клавишу
document.addEventListener('keypress', function(e) {
    if (e.key === '?' && e.ctrlKey) {
        console.log("%c❓ Справка по пасхалкам:", "font-size: 14px; color: #ff6b6b; font-weight: bold;");
        console.log("%cВсего пасхалок: 10", "font-size: 12px;");
        console.log("%cНайдено: Проверь консоль для подсчёта!", "font-size: 12px;");
    }
});

// Инициализация
console.log("%c", "font-size: 1px; padding: 100px 100px; background: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2290%22 fill=%22%234ecdc4%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%22100%22 text-anchor=%22middle%22 dy=%22.3em%22%3E✨%3C/text%3E%3C/svg%3E') center / contain no-repeat;");
