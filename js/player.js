function initAnimePlayer(config) {
    const { animeId, title, episodes } = config;
    const storageKey = `mukai_last_ep_${animeId}`;

    const videoEl = document.getElementById('mainVideo');
    const loadingEl = document.getElementById('videoLoading');
    const titleEl = document.getElementById('animeTitle');
    const currentEpBadge = document.getElementById('currentEpBadge');
    const epGrid = document.getElementById('episodeGrid');
    const epCount = document.getElementById('episodeCount');
    const prevBtn = document.getElementById('prevEpBtn');
    const nextBtn = document.getElementById('nextEpBtn');
    const autoPlayCheck = document.getElementById('autoPlayNext');
    const lightsBtn = document.getElementById('lightsBtn');

    titleEl.textContent = title;
    epCount.textContent = `共 ${episodes.length} 集`;

    let currentIndex = parseInt(localStorage.getItem(storageKey) || '0', 10);
    if (isNaN(currentIndex) || currentIndex < 0 || currentIndex >= episodes.length) {
        currentIndex = 0;
    }

    // 渲染选集按钮
    episodes.forEach((ep, idx) => {
        const btn = document.createElement('button');
        btn.className = 'ep-btn';
        btn.textContent = ep.label;
        btn.addEventListener('click', () => loadEpisode(idx, true));
        epGrid.appendChild(btn);
    });

    function loadEpisode(index, shouldPlay = false) {
        currentIndex = index;
        localStorage.setItem(storageKey, index);
        const ep = episodes[index];

        currentEpBadge.textContent = `正在播放：第 ${ep.label} 话`;
        videoEl.src = ep.src;
        if (shouldPlay) {
            videoEl.play().catch(() => {});
        }

        // 更新高亮状态
        const btns = epGrid.querySelectorAll('.ep-btn');
        btns.forEach((b, i) => b.classList.toggle('active', i === index));

        // 上一集/下一集状态
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === episodes.length - 1;
    }

    // 加载动画
    videoEl.addEventListener('waiting', () => loadingEl.style.display = 'flex');
    videoEl.addEventListener('playing', () => loadingEl.style.display = 'none');
    videoEl.addEventListener('canplay', () => loadingEl.style.display = 'none');

    // 自动连播下一集
    videoEl.addEventListener('ended', () => {
        if (autoPlayCheck.checked && currentIndex < episodes.length - 1) {
            loadEpisode(currentIndex + 1, true);
        }
    });

    // 上一集 / 下一集
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) loadEpisode(currentIndex - 1, true);
    });
    nextBtn.addEventListener('click', () => {
        if (currentIndex < episodes.length - 1) loadEpisode(currentIndex + 1, true);
    });

    // 关灯模式
    lightsBtn.addEventListener('click', () => {
        const isOff = document.body.classList.toggle('lights-off');
        lightsBtn.textContent = isOff ? '💡 开灯' : '🌙 关灯';
    });

    // 默认加载上次观看集数
    loadEpisode(currentIndex, false);
}