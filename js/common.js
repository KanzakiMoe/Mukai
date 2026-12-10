// 初始化主题
(function initTheme() {
    const saved = localStorage.getItem('mukai_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {
    // 主题切换按钮
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const updateIcon = () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            themeBtn.textContent = isDark ? '☀️' : '🌙';
            themeBtn.title = isDark ? '切换浅色模式' : '切换深色模式';
        };
        updateIcon();
        themeBtn.addEventListener('click', () => {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('mukai_theme', next);
            updateIcon();
        });
    }

    // 站内卡片实时搜索
    const searchInput = document.getElementById('searchInput');
    if (searchInput && !window.customSearchHandled) {
        searchInput.addEventListener('input', (e) => {
            const keyword = e.target.value.trim().toLowerCase();
            const cards = document.querySelectorAll('.anime-card');
            let visibleCount = 0;
            cards.forEach(card => {
                const title = (card.querySelector('.card-title')?.textContent || '').toLowerCase();
                const match = title.includes(keyword);
                card.style.display = match ? '' : 'none';
                if (match) visibleCount++;
            });

            const emptyEl = document.getElementById('searchEmpty');
            if (emptyEl) {
                emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    }
});