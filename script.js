/* ========================================
   🌟 EN-KAMA.RU — УЛУЧШЕННАЯ ВЕРСИЯ
   ======================================== */

// === ГЛОБАЛЬНЫЕ ДАННЫЕ ===
const articlesData = {
    1: {
        id: 1,
        title: "15 марта Татарстан накроет туман",
        date: "2026-03-14T12:18:00",
        category: "safety",
        categoryLabel: "Безопасность",
        image: "https://images.unsplash.com/photo-1518182170543-323a9c604b24?w=800&h=400&fit=crop",
        excerpt: "По данным Гидрометцентра, 15 марта на территории региона ожидается туман...",
        content: `
            <p>По данным Гидрометцентра Республики Татарстан, 15 марта на территории региона ожидается туман с видимостью менее 500 метров.</p>
            <p>Синоптики предупреждают о возможных затруднениях в работе транспорта. Автомобилистам рекомендуется быть особенно внимательными на дорогах, использовать противотуманные фары и соблюдать безопасную дистанцию.</p>
            <p>В ночные часы местами возможна гололедица. Пешеходам следует передвигаться с осторожностью.</p>
            <h4>Рекомендации:</h4>
            <ul>
                <li>Не оставляйте автомобиль на проезжей части</li>
                <li>Используйте световые приборы</li>
                <li>Снижайте скорость в условиях плохой видимости</li>
                <li>Следите за прогнозом погоды</li>
            </ul>
        `,
        views: 1247,
        tags: ["погода", "туман", "безопасность"]
    },
    2: {
        id: 2,
        title: "Шаги к большим достижениям: молодёжь Татарстана в «Академии Первых»",
        date: "2026-03-13T19:01:00",
        category: "youth",
        categoryLabel: "Молодежь",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=400&fit=crop",
        excerpt: "В Казани прошла образовательная программа для активной молодежи...",
        content: `
            <p>В Казани прошла образовательная программа «Академия Первых» для активной молодежи Республики Татарстан. В мероприятии приняли участие более 200 молодых людей из разных районов республики.</p>
            <p>Проект направлен на развитие лидерских качеств, профессиональных компетенций и гражданской активности среди молодежи.</p>
        `,
        views: 892,
        tags: ["молодежь", "образование", "лидерство"]
    },
    // ... добавь больше статей по аналогии
};

// Состояние приложения
const state = {
    darkMode: localStorage.getItem('theme') === 'dark',
    accessibility: localStorage.getItem('accessibility') === 'true',
    bookmarks: JSON.parse(localStorage.getItem('bookmarks') || '[]'),
    currentFilter: 'all',
    loadedArticles: 7,
    allArticles: Object.values(articlesData)
};

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAccessibility();
    renderNews();
    initScrollFeatures();
    initCookieBanner();
    initSearch();
    updateYear();
    simulateWeather();
});

// === ТЕМЫ ===
function initTheme() {
    if (state.darkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

function toggleDarkMode() {
    state.darkMode = !state.darkMode;
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', state.darkMode ? 'dark' : 'light');
    showToast(state.darkMode ? '🌙 Тёмная тема включена' : '☀️ Светлая тема включена');
}

// === ДОСТУПНОСТЬ ===
function initAccessibility() {
    if (state.accessibility) {
        document.documentElement.setAttribute('data-accessibility', 'true');
    }
}

function toggleAccessibility() {
    state.accessibility = !state.accessibility;
    document.documentElement.setAttribute('data-accessibility', state.accessibility ? 'true' : 'false');
    localStorage.setItem('accessibility', state.accessibility);
    showToast(state.accessibility ? '👁 Версия для слабовидящих включена' : 'Обычный режим');
}

// === РЕНДЕР НОВОСТЕЙ ===
function renderNews(articles = state.allArticles) {
    const newsList = document.getElementById('newsList');
    const articlesToShow = articles.slice(0, state.loadedArticles);
    
    newsList.innerHTML = articlesToShow.map((article, index) => `
        <article class="news-item fade-in" style="animation-delay: ${index * 0.1}s">
            <div class="news-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                ${article.views > 1000 ? '<span class="badge badge-hot">🔥</span>' : ''}
            </div>
            <div class="news-content">
                <time datetime="${article.date}">${formatDate(article.date)}</time>
                <h3><a href="article.html?id=${article.id}" target="_blank">${article.title}</a></h3>
                <p class="news-excerpt">${article.excerpt}</p>
                <div class="news-meta">
                    <span class="news-category">${article.categoryLabel}</span>
                    <div class="news-actions">
                        <button onclick="toggleBookmark(${article.id}, event)" 
                                aria-label="Добавить в закладки"
                                class="${state.bookmarks.includes(article.id) ? 'bookmarked' : ''}">
                            ${state.bookmarks.includes(article.id) ? '⭐' : '☆'}
                        </button>
                        <button onclick="shareArticle(${article.id}, event)" aria-label="Поделиться">🔗</button>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
    
    // Управление кнопкой "Ещё"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (state.loadedArticles >= articles.length) {
        loadMoreBtn.classList.add('hidden');
    } else {
        loadMoreBtn.classList.remove('hidden');
    }
}

// Форматирование даты
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('ru-RU', options).replace('г.', '');
}

// === ФИЛЬТРАЦИЯ ===
function filterByCategory(e, category) {
    e.preventDefault();
    state.currentFilter = category;
    
    // Обновляем активный класс
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.toggle('active', card.dataset.category === category);
    });
    
    const filtered = category === 'all' 
        ? state.allArticles 
        : state.allArticles.filter(a => a.category === category);
    
    state.loadedArticles = 7;
    renderNews(filtered);
    showToast(`Показаны новости: ${category === 'all' ? 'все' : document.querySelector(`[data-category="${category}"] .cat-name`).textContent}`);
}

function toggleFilters() {
    document.getElementById('filtersPanel').classList.toggle('hidden');
}

function applyFilters() {
    const dateFilter = document.getElementById('dateFilter').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    let filtered = [...state.allArticles];
    
    // Фильтр по категории
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(a => a.category === categoryFilter);
    }
    
    // Фильтр по дате
    const now = new Date();
    if (dateFilter === 'today') {
        filtered = filtered.filter(a => new Date(a.date).toDateString() === now.toDateString());
    } else if (dateFilter === 'week') {
        const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(a => new Date(a.date) >= weekAgo);
    } else if (dateFilter === 'month') {
        const monthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(a => new Date(a.date) >= monthAgo);
    }
    
    // Сортировка
    if (sortFilter === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortFilter === 'oldest') {
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortFilter === 'popular') {
        filtered.sort((a, b) => b.views - a.views);
    }
    
    state.loadedArticles = 7;
    renderNews(filtered);
}

function resetFilters() {
    document.getElementById('dateFilter').value = 'all';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sortFilter').value = 'newest';
    state.currentFilter = 'all';
    state.loadedArticles = 7;
    renderNews();
    showToast('Фильтры сброшены');
}

// === ЗАГРУЗКА ЕЩЁ ===
function loadMoreNews() {
    const btn = document.getElementById('loadMoreBtn');
    btn.classList.add('loading');
    
    // Имитация загрузки
    setTimeout(() => {
        state.loadedArticles += 5;
        renderNews(state.currentFilter === 'all' 
            ? state.allArticles 
            : state.allArticles.filter(a => a.category === state.currentFilter));
        btn.classList.remove('loading');
    }, 800);
}

// === ЗАКЛАДКИ ===
function toggleBookmark(articleId, e) {
    e.preventDefault();
    e.stopPropagation();
    
    const index = state.bookmarks.indexOf(articleId);
    if (index === -1) {
        state.bookmarks.push(articleId);
        showToast('⭐ Добавлено в закладки');
    } else {
        state.bookmarks.splice(index, 1);
        showToast('⭐ Удалено из закладок');
    }
    
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
    renderNews(); // Перерисовать для обновления иконок
}

// === ПОИСК ===
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            results.classList.remove('active');
            return;
        }
        
        const matches = state.allArticles.filter(a => 
            a.title.toLowerCase().includes(query) || 
            a.excerpt.toLowerCase().includes(query) ||
            a.tags?.some(t => t.toLowerCase().includes(query))
        );
        
        if (matches.length > 0) {
            results.innerHTML = matches.slice(0, 5).map(a => `
                <a href="article.html?id=${a.id}" class="search-result-item">
                    <strong>${highlightMatch(a.title, query)}</strong>
                    <div style="font-size:12px;color:var(--color-text-muted)">${a.categoryLabel}</div>
                </a>
            `).join('');
            results.classList.add('active');
        } else {
            results.innerHTML = '<div class="search-result-item">Ничего не найдено</div>';
            results.classList.add('active');
        }
    });
    
    // Закрыть при клике вне
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-form')) {
            results.classList.remove('active');
        }
    });
}

function highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function handleSearch(e) {
    e.preventDefault();
    const query = document.getElementById('searchInput').value;
    if (query.trim()) {
        showToast(`🔍 Поиск: "${query}"`);
        // В реальной версии — переход на страницу результатов
    }
}

// === МОДАЛЬНЫЕ ОКНА ===
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// Закрытие по клику вне
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal.id);
    });
});

// Закрытие по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }
});

function openFeedbackModal() { openModal('feedbackModal'); }
function openNewsletterModal(e) { e.preventDefault(); openModal('newsletterModal'); }

function openGallery(e, articleId) {
    e.preventDefault();
    const article = articlesData[articleId];
    if (article) {
        document.getElementById('galleryContainer').innerHTML = `
            <img src="${article.image}" alt="${article.title}" style="grid-column: 1/-1; height: 300px;">
            <p><strong>${article.title}</strong></p>
            <p style="color:var(--color-text-muted)">${article.date}</p>
        `;
        openModal('galleryModal');
    }
}

// === ФОРМЫ ===
function submitFeedback(e) {
    e.preventDefault();
    closeModal('feedbackModal');
    showToast('✅ Обращение отправлено! Ответим в течение 3 дней.', 'success');
    e.target.reset();
}

function subscribeNewsletter(e) {
    e.preventDefault();
    closeModal('newsletterModal');
    showToast('📧 Вы подписаны на новости!', 'success');
    e.target.reset();
}

function submitPoll(e) {
    e.preventDefault();
    document.querySelector('.poll-form').classList.add('hidden');
    document.querySelector('.poll-results').classList.remove('hidden');
    showToast('🗳️ Спасибо за ваш голос!');
}

// === УВЕДОМЛЕНИЯ ===
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(toast);
    
    // Автоудаление
    setTimeout(() => toast.remove(), 5000);
}

// === СКРОЛЛ ===
function initScrollFeatures() {
    // Кнопка наверх
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        // Прогресс чтения на странице статьи
        const progress = document.querySelector('.reading-progress');
        if (progress) {
            const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            progress.style.width = `${Math.min(scrolled, 100)}%`;
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// === МОБИЛЬНОЕ МЕНЮ ===
function toggleMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.getElementById('mainNav');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    
    btn.setAttribute('aria-expanded', !expanded);
    nav.classList.toggle('active');
    
    // Блокировка прокрутки
    document.body.style.overflow = !expanded ? 'hidden' : '';
}

// Закрытие меню при клике на ссылку
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            document.querySelector('.mobile-menu-btn').setAttribute('aria-expanded', 'false');
            document.getElementById('mainNav').classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Выпадающее меню на мобильном
document.querySelectorAll('.dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            link.parentElement.classList.toggle('active');
        }
    });
});

// === COOKIE ===
function initCookieBanner() {
    if (!localStorage.getItem('cookiesAccepted')) {
        document.getElementById('cookieBanner').classList.remove('hidden');
    }
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    document.getElementById('cookieBanner').classList.add('hidden');
}

// === ПОГОДА (симуляция) ===
function simulateWeather() {
    const widgets = document.querySelectorAll('.weather-widget');
    const conditions = [
        { icon: '🌤️', temp: '+3', desc: 'Туман' },
        { icon: '☀️', temp: '+8', desc: 'Ясно' },
        { icon: '🌧️', temp: '+1', desc: 'Дождь' },
        { icon: '❄️', temp: '-2', desc: 'Снег' }
    ];
    
    // В реальной версии — API запрос
    const random = conditions[Math.floor(Math.random() * conditions.length)];
    widgets.forEach(w => {
        w.querySelector('.weather-icon').textContent = random.icon;
        w.querySelector('.weather-temp').textContent = random.temp + '°C';
        w.querySelector('.weather-desc').textContent = random.desc;
    });
}

// === ШЕРИНГ ===
function shareArticle(id, e) {
    e.preventDefault();
    e.stopPropagation();
    
    const url = `${window.location.origin}${window.location.pathname}article.html?id=${id}`;
    
    if (navigator.share) {
        navigator.share({ title: 'Новость', url });
    } else {
        navigator.clipboard.writeText(url);
        showToast('🔗 Ссылка скопирована!');
    }
}

function shareQuote() {
    const text = document.querySelector('.quote-content blockquote p').textContent;
    if (navigator.share) {
        navigator.share({ title: 'Цитата главы', text });
    } else {
        navigator.clipboard.writeText(text);
        showToast('📋 Цитата скопирована!');
    }
}

function copyQuote() {
    const text = document.querySelector('.quote-content blockquote p').textContent;
    navigator.clipboard.writeText(text);
    showToast('📋 Скопировано в буфер!');
}

// === УТИЛИТЫ ===
function updateYear() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
}

// === ЭКСПОРТ ДЛЯ article.html ===
window.loadArticle = function(id) {
    const article = articlesData[id];
    const container = document.getElementById('articleContent');
    
    if (!article) {
        container.innerHTML = '<h1>❌ Статья не найдена</h1><a href="index.html">← На главную</a>';
        return;
    }
    
    container.innerHTML = `
        <div class="reading-progress"></div>
        <h1>${article.title}</h1>
        <div class="article-meta">
            <span>📅 ${formatDate(article.date)}</span>
            <span>📂 ${article.categoryLabel}</span>
            <span>👁 ${article.views} просмотров</span>
        </div>
        <img src="${article.image}" alt="${article.title}" class="article-image">
        <div class="article-text">${article.content}</div>
        ${article.tags ? `
        <div class="article-tags">
            ${article.tags.map(t => `<a href="#">#${t}</a>`).join('')}
        </div>` : ''}
        <div class="article-share">
            <button onclick="shareArticle(${article.id}, event)">🔗 Поделиться</button>
            <button onclick="toggleBookmark(${article.id}, event)">
                ${state.bookmarks.includes(article.id) ? '⭐ В закладках' : '☆ В закладки'}
            </button>
            <button onclick="window.print()">🖨️ Печать</button>
        </div>
        <div style="margin-top:40px;padding-top:20px;border-top:1px solid var(--color-border)">
            <a href="index.html" class="btn-primary" style="display:inline-block">← Все новости</a>
        </div>
    `;
    document.title = article.title + ' — e-nkama.ru';
};