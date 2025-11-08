// ===========================
// CONFIGURATION
// ВАЖНО: Замените эти URL на реальные ссылки для загрузки
// ===========================
const DOWNLOAD_CONFIG = {
    windows: {
        primary: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.exe',
        github: 'https://github.com/nalmehelm/matrixchecker/releases/tag/realese',
        mirror: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.exe',
        platform: 'Windows',
        version: 'v2.4.1',
        size: '12.1 MB'
    },
    macos: {
        primary: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.dmg',
        github: 'https://github.com/nalmehelm/matrixchecker/releases/tag/realese',
        mirror: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.dmg',
        platform: 'macOS',
        version: 'v2.4.0',
        size: '12.1 MB'
    },
    linux: {
        primary: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.deb',
        github: 'https://github.com/nalmehelm/matrixchecker/releases/tag/realese',
        mirror: 'https://github.com/nalmehelm/matrixchecker/releases/download/realese/MatrixScanner.deb',
        platform: 'Linux',
        version: 'v2.4.0',
        size: '12.1 MB'
    }
};

// ===========================
// MATRIX RAIN EFFECT
// ===========================
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function initMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;

    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const rainDrops = [];

    for (let x = 0; x < columns; x++) {
        rainDrops[x] = Math.random() * canvas.height / fontSize;
    }

    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff00';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    }

    setInterval(drawMatrix, 30);
}

initMatrix();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===========================
// MOBILE MENU
// ===========================
const burgerMenu = document.getElementById('burger-menu');
const navMenu = document.querySelector('.nav-menu');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===========================
// DOWNLOAD FUNCTIONALITY
// ===========================
const downloadButtons = document.querySelectorAll('.btn-download');
const downloadModal = document.getElementById('download-modal');
const modalClose = document.getElementById('modal-close');
const modalPlatform = document.querySelector('.modal-platform');
const mirrorLinks = document.querySelectorAll('.mirror-link');

let currentPlatform = null;

downloadButtons.forEach(button => {
    button.addEventListener('click', () => {
        const platform = button.getAttribute('data-platform');
        currentPlatform = platform;
        
        const config = DOWNLOAD_CONFIG[platform];
        modalPlatform.textContent = `${config.platform} — ${config.version} (${config.size})`;
        
        // Update mirror links
        mirrorLinks.forEach(link => {
            const mirror = link.getAttribute('data-mirror');
            link.href = config[mirror];
        });
        
        downloadModal.classList.add('active');
    });
});

modalClose.addEventListener('click', () => {
    downloadModal.classList.remove('active');
});

downloadModal.addEventListener('click', (e) => {
    if (e.target === downloadModal) {
        downloadModal.classList.remove('active');
    }
});

// Track download clicks (можно использовать для аналитики)
mirrorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const mirror = link.getAttribute('data-mirror');
        console.log(`Download started: ${currentPlatform} from ${mirror}`);
        
        // Здесь можно добавить отправку события в аналитику:
        // gtag('event', 'download', {
        //     'platform': currentPlatform,
        //     'mirror': mirror
        // });
        
        // Закрываем модальное окно после клика
        setTimeout(() => {
            downloadModal.classList.remove('active');
        }, 500);
    });
});

// ===========================
// FAQ ACCORDION
// ===========================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===========================
// VERIFY SIGNATURE BUTTON
// ===========================
const verifyBtn = document.getElementById('verify-btn');

verifyBtn.addEventListener('click', () => {
    // Здесь можно добавить логику проверки подписи
    // Например, открыть модальное окно с инструкциями
    alert('Для проверки SHA256 хеша:\n\nWindows: certutil -hashfile filename.exe SHA256\nmacOS/Linux: shasum -a 256 filename.dmg\n\nСравните полученный хеш с указанным на сайте.');
});

// ===========================
// SCROLL ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .requirement-card, .included-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// HEADER SCROLL EFFECT
// ===========================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.boxShadow = '0 0 30px rgba(0, 255, 0, 0.5)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.3)';
    }

    lastScroll = currentScroll;
});

// ===========================
// KEYBOARD SHORTCUTS
// ===========================
document.addEventListener('keydown', (e) => {
    // ESC to close modal
    if (e.key === 'Escape' && downloadModal.classList.contains('active')) {
        downloadModal.classList.remove('active');
    }
});

// ===========================
// CONSOLE EASTER EGG
// ===========================
console.log('%c█▀▄▀█ ▄▀█ ▀█▀ █▀█ █ ▀▄▀   █▀ █▀▀ ▄▀█ █▄ █ █▄ █ █▀▀ █▀█', 'color: #00ff00; font-weight: bold; font-size: 14px;');
console.log('%c█ ▀ █ █▀█  █  █▀▄ █ █ █   ▄█ █▄▄ █▀█ █ ▀█ █ ▀█ ██▄ █▀▄', 'color: #00ff00; font-weight: bold; font-size: 14px;');
console.log('%cAdvanced Threat Detection System', 'color: #00cc00; font-size: 12px;');
console.log('%c\nИнтересуешься, как это работает? Посети наш GitHub!', 'color: #00ff00;');

console.log('%cхули ты тут читаешь чепуха', 'color: #33ff33; text-decoration: underline;');

