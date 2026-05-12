/**
 * 主程序入口
 * 初始化交互诗应用
 */

// 音效预加载
const sfxClick = new Audio('assets/click.wav');
const sfxTypeVoices = [
    new Audio('assets/lowvoice.wav'),
    new Audio('assets/midvoice.wav'),
    new Audio('assets/highvoice.wav')
];

/**
 * 播放点击音效
 */
function playClickSound() {
    // 检查音效控制器是否启用
    if (window.sfxControl && !window.sfxControl.isEnabled()) return;

    const sfx = sfxClick.cloneNode();
    // 使用音效控制器的音量设置
    const baseVolume = window.sfxControl ? window.sfxControl.getVolume() : 0.5;
    sfx.volume = baseVolume * 0.8;
    sfx.play().catch(() => {});
}

/**
 * 播放随机打字机音效
 */
function playTypeSound() {
    // 检查音效控制器是否启用
    if (window.sfxControl && !window.sfxControl.isEnabled()) return;

    const sfx = sfxTypeVoices[Math.floor(Math.random() * sfxTypeVoices.length)].cloneNode();
    // 使用音效控制器的音量设置
    const baseVolume = window.sfxControl ? window.sfxControl.getVolume() : 0.5;
    sfx.volume = baseVolume * 0.4;
    sfx.play().catch(() => {});
}

document.addEventListener('DOMContentLoaded', () => {
    // 初始化BGM控制
    initBGMControl();
    // 初始化音效控制
    initSFXControl();
    // 绑定点击音效
    bindClickSounds();
    // 播放介绍页入场动画
    playIntroAnimation();
});

/**
 * 绑定点击音效到按钮
 */
function bindClickSounds() {
    // 主菜单"不要走"按钮
    const enterBtn = document.getElementById('enter-btn');
    if (enterBtn) {
        enterBtn.addEventListener('click', playClickSound);
    }

    // ENDING返回按钮
    document.addEventListener('click', (e) => {
        if (e.target.id === 'return-btn' || e.target.closest('#return-btn')) {
            playClickSound();
        }
    });
}

/**
 * 初始化BGM控制
 */
function initBGMControl() {
    const bgm = document.getElementById('bgm');
    const bgmBtn = document.getElementById('bgm-btn');
    const volumeWrap = document.getElementById('bgm-volume-wrap');
    const volumeSlider = document.getElementById('bgm-volume-slider');

    let isPlaying = false;
    let isMuted = false;
    let volumeHideTimer = null;
    let firstInteraction = true;
    let savedVolume = volumeSlider.value / 100;

    // 设置初始音量
    bgm.volume = savedVolume;

    // 更新BGM图标
    function updateBGMIcon() {
        if (isMuted || !isPlaying) {
            bgmBtn.innerHTML = `<svg class="music-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="1" y1="1" x2="23" y2="23"/>
                <path d="M9 18V5l12-2v13"/>
                <circle cx="6" cy="18" r="3"/>
                <circle cx="18" cy="16" r="3"/>
            </svg>`;
        } else {
            bgmBtn.innerHTML = `<svg class="music-icon spinning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18V5l12-2v13"/>
                <circle cx="6" cy="18" r="3"/>
                <circle cx="18" cy="16" r="3"/>
            </svg>`;
        }
    }

    // 尝试自动播放（部分浏览器允许）
    bgm.play().then(() => {
        isPlaying = true;
        updateBGMIcon();
    }).catch(() => {});

    // 首次用户交互时触发播放（应对浏览器自动播放限制）
    document.addEventListener('click', () => {
        if (firstInteraction && !isPlaying) {
            bgm.play().then(() => {
                isPlaying = true;
                updateBGMIcon();
            }).catch(() => {});
            firstInteraction = false;
        }
    }, { once: false });

    // 点击BGM图标：切换播放/暂停和静音
    bgmBtn.addEventListener('click', () => {
        firstInteraction = false;
        if (isMuted) {
            // 取消静音
            isMuted = false;
            bgm.volume = savedVolume;
            if (!isPlaying) {
                bgm.play().catch(() => {});
                isPlaying = true;
            }
        } else if (isPlaying) {
            // 静音
            isMuted = true;
            bgm.volume = 0;
        } else {
            // 开始播放
            bgm.play().catch(() => {});
            isPlaying = true;
        }
        updateBGMIcon();
    });

    // 鼠标悬停显示音量滑块
    bgmBtn.addEventListener('mouseenter', () => {
        clearTimeout(volumeHideTimer);
        volumeWrap.classList.add('visible');
    });

    // 鼠标离开延迟隐藏
    const controlArea = document.getElementById('bgm-control');
    controlArea.addEventListener('mouseleave', () => {
        volumeHideTimer = setTimeout(() => {
            volumeWrap.classList.remove('visible');
        }, 800);
    });

    controlArea.addEventListener('mouseenter', () => {
        clearTimeout(volumeHideTimer);
    });

    // 音量滑块调节
    volumeSlider.addEventListener('input', (e) => {
        savedVolume = e.target.value / 100;
        if (!isMuted) {
            bgm.volume = savedVolume;
        }
    });
}

/**
 * 初始化音效控制
 */
function initSFXControl() {
    const sfxBtn = document.getElementById('sfx-btn');
    const volumeWrap = document.getElementById('sfx-volume-wrap');
    const volumeSlider = document.getElementById('sfx-volume-slider');

    // 获取所有音效元素
    const sfxElements = {
        heartbeat: document.getElementById('sfx-heartbeat'),
        phone: document.getElementById('sfx-phone'),
        conflict: document.getElementById('sfx-conflict')
    };

    let isEnabled = true;
    let volumeHideTimer = null;
    let sfxVolume = volumeSlider.value / 100;

    // 记录当前正在播放的循环音效（用于恢复）
    let playingSFX = new Set();

    // 设置初始音量
    Object.values(sfxElements).forEach(el => {
        if (el) el.volume = sfxVolume;
    });

    // 更新音效图标
    function updateSFXIcon() {
        if (isEnabled) {
            sfxBtn.innerHTML = `<svg class="music-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>`;
        } else {
            sfxBtn.innerHTML = `<svg class="music-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <line x1="23" y1="9" x2="17" y2="15"/>
                <line x1="17" y1="9" x2="23" y2="15"/>
            </svg>`;
        }
    }

    // 点击音效图标：切换启用/禁用
    sfxBtn.addEventListener('click', () => {
        isEnabled = !isEnabled;
        if (isEnabled) {
            // 恢复之前正在播放的循环音效
            playingSFX.forEach(name => {
                const el = sfxElements[name];
                if (el) {
                    el.volume = sfxVolume;
                    el.play().catch(() => {});
                }
            });
        } else {
            // 停止所有音效
            Object.values(sfxElements).forEach(el => {
                if (el) {
                    el.pause();
                    el.currentTime = 0;
                }
            });
        }
        updateSFXIcon();
    });

    // 鼠标悬停显示音量滑块
    sfxBtn.addEventListener('mouseenter', () => {
        clearTimeout(volumeHideTimer);
        volumeWrap.classList.add('visible');
    });

    // 鼠标离开延迟隐藏
    const controlArea = document.getElementById('sfx-control');
    controlArea.addEventListener('mouseleave', () => {
        volumeHideTimer = setTimeout(() => {
            volumeWrap.classList.remove('visible');
        }, 800);
    });

    controlArea.addEventListener('mouseenter', () => {
        clearTimeout(volumeHideTimer);
    });

    // 音量滑块调节
    volumeSlider.addEventListener('input', (e) => {
        sfxVolume = e.target.value / 100;
        Object.values(sfxElements).forEach(el => {
            if (el) el.volume = sfxVolume;
        });
    });

    // 导出音效控制API到全局
    window.sfxControl = {
        play: (name) => {
            const el = sfxElements[name];
            if (el) {
                el.currentTime = 0;
                el.volume = sfxVolume;
                if (isEnabled) {
                    el.play().catch(() => {});
                }
                // 记录循环音效
                if (name === 'heartbeat' || name === 'conflict') {
                    playingSFX.add(name);
                }
            }
        },
        stop: (name) => {
            const el = sfxElements[name];
            if (el) {
                el.pause();
                el.currentTime = 0;
            }
            playingSFX.delete(name);
        },
        isEnabled: () => isEnabled,
        getVolume: () => sfxVolume
    };
}

/**
 * 介绍页入场动画 + 按钮绑定
 */
function playIntroAnimation() {
    const title = document.querySelector('.intro-title');
    const notes = document.querySelector('.intro-notes');
    const btnWrap = document.querySelector('.intro-button-wrap');
    const enterBtn = document.getElementById('enter-btn');

    // 标题淡入 + 启动打字机交替
    gsap.to(title, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.3,
        ease: 'power2.out',
        onStart: () => {
            title.style.transform = 'translateY(20px)';
            startTypewriterLoop();
        }
    });

    // Notes 淡入
    gsap.to(notes, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1,
        ease: 'power2.out',
        onStart: () => { notes.style.transform = 'translateY(15px)'; }
    });

    // 按钮淡入
    gsap.to(btnWrap, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.6,
        ease: 'power2.out',
        onStart: () => { btnWrap.style.transform = 'translateY(15px)'; }
    });

    // 点击按钮进入正文
    enterBtn.addEventListener('click', enterMainContent);
}

/**
 * 打字机交替效果
 */
let typewriterTimer = null;

function startTypewriterLoop() {
    const texts = [
        '《無用話》——交互小说体验作品',
        '王艺菡 可不可以不要离开我'
    ];
    const el = document.getElementById('typewriter-text');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 120;
    const deleteSpeed = 60;
    const pauseAfterType = 2000;
    const pauseAfterDelete = 500;

    function tick() {
        const current = texts[textIndex];

        if (!isDeleting) {
            // 打字
            el.textContent = current.substring(0, charIndex + 1);
            document.title = el.textContent;
            charIndex++;
            if (charIndex >= current.length) {
                // 打完了，暂停后开始删除
                typewriterTimer = setTimeout(() => {
                    isDeleting = true;
                    tick();
                }, pauseAfterType);
                return;
            }
            typewriterTimer = setTimeout(tick, typeSpeed);
        } else {
            // 删除
            el.textContent = current.substring(0, charIndex - 1);
            document.title = el.textContent;
            charIndex--;
            if (charIndex <= 0) {
                // 删完了，切换到下一段
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typewriterTimer = setTimeout(tick, pauseAfterDelete);
                return;
            }
            typewriterTimer = setTimeout(tick, deleteSpeed);
        }
    }

    tick();
}

function stopTypewriterLoop() {
    if (typewriterTimer) {
        clearTimeout(typewriterTimer);
        typewriterTimer = null;
    }
}

/**
 * 点击"不要走"进入正文
 */
function enterMainContent() {
    const overlay = document.getElementById('intro-overlay');
    const mainContainer = document.getElementById('main-container');

    // 停止打字机
    stopTypewriterLoop();

    // 介绍页淡出
    gsap.to(overlay, {
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
            overlay.style.display = 'none';

            // 显示主容器并初始化应用
            mainContainer.style.display = '';
            const app = new InteractionManager();
            window.poetryApp = app;

            console.log('《无用话》交互诗已加载');
            console.log('使用 window.poetryApp 访问应用实例');
            console.log('- poetryApp.goToScene(n) 跳转到场景 n (1-4)');
        }
    });
}

// 页面可见性变化时暂停/恢复动画
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        gsap.globalTimeline.pause();
    } else {
        // 页面显示时恢复动画
        gsap.globalTimeline.resume();
    }
});
