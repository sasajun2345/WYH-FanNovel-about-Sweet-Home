/**
 * 点击交互系统
 * 处理热点点击、场景切换和内容揭示
 */

class InteractionManager {
    constructor() {
        this.currentScene = 1;
        this.currentContentIndex = 0;
        this.animator = new TextAnimator();
        this.particles = null;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        // 初始化粒子系统
        this.particles = new ParticleSystem('particle-canvas');
        
        // 绑定导航点点击
        this.bindNavigation();
        
        // 加载第一个场景
        this.loadScene(1);
        
        // 更新导航点状态
        this.updateNavigationDots();
    }
    
    /**
     * 绑定导航点点击事件
     */
    bindNavigation() {
        const dots = document.querySelectorAll('.scene-dot');
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const sceneId = parseInt(e.target.dataset.scene);
                if (sceneId !== this.currentScene && !this.isTransitioning) {
                    this.transitionToScene(sceneId);
                }
            });
        });
    }
    
    /**
     * 加载场景
     */
    loadScene(sceneId) {
        const scene = PoetryScenes.getScene(sceneId);
        const sceneElement = document.getElementById(`scene-${sceneId}`);
        const poemText = sceneElement.querySelector('.poem-text');
        const hotspotsContainer = sceneElement.querySelector('.hotspots-container');
        
        // 清空之前的内容
        poemText.innerHTML = '';
        hotspotsContainer.innerHTML = '';
        
        // 确保元素可见
        poemText.style.opacity = '1';
        
        // 重置内容索引
        this.currentContentIndex = 0;
        
        // 更新粒子效果（先更新，避免延迟）
        this.particles.changeTheme(sceneId);
        
        // 创建热点
        this.createHotspots(scene, hotspotsContainer);
        
        // 显示第一个内容（延迟一点确保DOM就绪）
        setTimeout(() => {
            this.showContent(scene, 0);
        }, 100);
        
        // 更新场景指示器
        document.getElementById('scene-indicator').textContent = `${sceneId} / 4`;
    }
    
    /**
     * 创建交互热点 - 水平排列在页面底部
     */
    createHotspots(scene, container) {
        // 获取当前内容的热
        const content = scene.content[this.currentContentIndex];
        if (!content || !content.hotspots) return;

        content.hotspots.forEach((hotspot, index) => {
            const el = document.createElement('div');
            el.className = 'hotspot';
            el.dataset.index = index;

            // 根据大小调整
            const sizeMap = { small: 32, medium: 48, large: 64 };
            const size = sizeMap[hotspot.size] || 48;
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;

            // 点击事件
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleHotspotClick(scene, index, e);
            });

            container.appendChild(el);

            // 入场动画
            gsap.from(el, {
                scale: 0,
                opacity: 0,
                duration: 0.5,
                delay: index * 0.2,
                ease: "back.out(1.7)"
            });
        });
    }
    
    /**
     * 处理热点点击
     */
    handleHotspotClick(scene, hotspotIndex, event) {
        if (this.isTransitioning) return;
        
        const content = scene.content[this.currentContentIndex];
        
        // 涟漪效果
        this.animator.ripple(event.clientX, event.clientY);
        
        // 移除当前热点
        const hotspots = document.querySelectorAll(`#scene-${scene.id} .hotspot`);
        hotspots.forEach((h, i) => {
            if (i === hotspotIndex) {
                gsap.to(h, {
                    scale: 1.5,
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => h.remove()
                });
            } else {
                gsap.to(h, {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => h.remove()
                });
            }
        });
        
        // 延迟后显示下一个内容或场景
        setTimeout(() => {
            this.currentContentIndex++;
            
            if (this.currentContentIndex < scene.content.length) {
                // 显示下一个内容
                this.showContent(scene, this.currentContentIndex);
                // 创建新热点
                const container = document.querySelector(`#scene-${scene.id} .hotspots-container`);
                this.createHotspots(scene, container);
            } else {
                // 进入下一个场景或显示结局
                if (scene.id < 4) {
                    this.transitionToScene(scene.id + 1);
                } else {
                    // 场景4结束 - 显示结局
                    this.showEnding();
                }
            }
        }, 800);
    }
    
    /**
     * 显示内容
     */
    showContent(scene, index) {
        const content = scene.content[index];
        if (!content) return;

        const sceneElement = document.getElementById(`scene-${scene.id}`);
        const poemText = sceneElement.querySelector('.poem-text');

        // 清除之前的动画和特殊样式
        this.animator.clear();
        this.clearSpecialModes(sceneElement);

        // 处理音效触发
        this.handleSFX(content);

        // 应用特殊显示模式
        if (content.displayMode) {
            this.applyDisplayMode(content.displayMode, sceneElement, poemText, content);
        } else {
            // 默认打字机效果
            this.animator.typewriter(poemText, content.text, {
                speed: 0.06,
                onComplete: () => {
                    if (content.emotion === '告白') {
                        this.animator.glow(poemText);
                    }
                }
            });
        }

        // 应用特殊效果
        if (content.specialEffect) {
            this.applySpecialEffect(content.specialEffect, poemText);
        }
    }

    /**
     * 处理音效触发
     */
    handleSFX(content) {
        if (!window.sfxControl) return;

        // 心跳音效：失联段落（disappear）到第三天（third-day）
        if (content.id === 'disappear') {
            // 开始心跳
            window.sfxControl.play('heartbeat');
        } else if (content.id === 'third-day') {
            // 停止心跳
            window.sfxControl.stop('heartbeat');
        }

        // 手机音效：视频通话接入，进入下一内容时停止
        if (content.id === 'vibration') {
            window.sfxControl.play('phone');
        }
        if (content.id === 'reunion') {
            window.sfxControl.stop('phone');
        }

        // 冲突音效：红码冲突开始
        if (content.id === 'red-code') {
            window.sfxControl.play('conflict');
        }

        // 停止冲突音效：通报段落（punishment）
        if (content.id === 'punishment') {
            window.sfxControl.stop('conflict');
        }
    }

    /**
     * 清除特殊显示模式
     */
    clearSpecialModes(sceneElement) {
        sceneElement.classList.remove('wechat-bg', 'online-class-bg', 'pixel-bg', 'conflict-bg');
        sceneElement.style.backgroundImage = '';
        sceneElement.style.removeProperty('--bg-image');
        const oldBg = sceneElement.querySelector('.pixel-bg-image');
        if (oldBg) oldBg.remove();
        const poemText = sceneElement.querySelector('.poem-text');
        poemText.classList.remove('wechat-container', 'online-class-container', 'pixel-text');
        poemText.style.maxHeight = '';
        poemText.style.overflowY = '';
        poemText.innerHTML = '';
    }

    /**
     * 应用特殊显示模式
     */
    applyDisplayMode(mode, sceneElement, poemText, content) {
        switch (mode) {
            case 'wechat':
                this.renderWechatMode(sceneElement, poemText, content);
                break;
            case 'online-class':
                this.renderOnlineClassMode(sceneElement, poemText, content);
                break;
            case 'pixel':
                this.renderPixelMode(sceneElement, poemText, content);
                break;
            case 'missed-calls':
                this.renderMissedCallsMode(sceneElement, poemText, content);
                break;
            case 'phone-vibrate':
                this.renderPhoneVibrateMode(sceneElement, poemText, content);
                break;
            default:
                // 默认文本模式
                this.animator.typewriter(poemText, content.text, { speed: 0.06 });
        }
    }

    /**
     * 微信聊天模式
     */
    renderWechatMode(sceneElement, poemText, content) {
        sceneElement.classList.add('wechat-bg');
        poemText.classList.add('wechat-container');
        poemText.style.maxHeight = '70vh';
        poemText.style.overflowY = 'auto';

        // 使用 dialog 数据或从 text 解析
        let dialog = content.dialog || [];
        const chatTitle = content.chatTitle || '聊天';

        // 如果没有 dialog 数据，从 text 解析人名前缀
        if (dialog.length === 0 && content.text) {
            dialog = this.parseDialogFromText(content.text);
        }

        let html = `<div class="wechat-header">${chatTitle}</div>`;

        dialog.forEach((item, i) => {
            if (item.narrator) {
                // 旁白 - 漂浮文字样式
                html += `<div class="wechat-narrator" style="animation-delay: ${i * 0.2}s">${item.text}</div>`;
            } else if (item.system) {
                // 系统消息（如"对方未接听"）
                html += `<div class="wechat-system-msg" style="animation-delay: ${i * 0.2}s">${item.text}</div>`;
            } else if (item.speaker === 'zhao') {
                // 赵颖（第一人称）- 右边绿色气泡
                html += `<div class="wechat-bubble wechat-bubble-right" style="animation-delay: ${i * 0.2}s">${item.text}</div>`;
            } else {
                // 对方（王艺菡/喜子等）- 左边灰色气泡
                html += `<div class="wechat-bubble wechat-bubble-left" style="animation-delay: ${i * 0.2}s">${item.text}</div>`;
            }
        });

        poemText.innerHTML = html;
        poemText.style.opacity = '1';
    }

    /**
     * 从文本解析对话（支持人名前缀格式）
     * 格式：赵颖："..." 或 王艺菡："..." 或 无冒号的旁白
     */
    parseDialogFromText(text) {
        const lines = text.split('\n').filter(l => l.trim());
        const dialog = [];

        lines.forEach(line => {
            const trimmed = line.trim();
            
            // 匹配人名前缀格式：赵颖："..." 或 赵颖：...
            const match = trimmed.match(/^(赵颖|王艺菡|周喜|喜子)：\s*["']?(.+?)["']?$/);
            
            if (match) {
                const speaker = match[1];
                const content = match[2];
                
                if (speaker === '赵颖') {
                    dialog.push({ speaker: 'zhao', text: content });
                } else {
                    // 王艺菡、周喜、喜子都是对方
                    dialog.push({ speaker: 'other', text: content });
                }
            } else if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
                // 旧格式兼容：纯引号包裹
                const content = trimmed.slice(1, -1);
                // 根据内容判断说话者
                if (content.includes('老赵') || content.includes('老王')) {
                    dialog.push({ speaker: 'other', text: content });
                } else {
                    dialog.push({ speaker: 'zhao', text: content });
                }
            } else {
                // 旁白
                dialog.push({ narrator: true, text: trimmed });
            }
        });

        return dialog;
    }

    /**
     * 网课界面模式
     */
    renderOnlineClassMode(sceneElement, poemText, content) {
        sceneElement.classList.add('online-class-bg');
        poemText.classList.add('online-class-container');
        poemText.style.maxHeight = '70vh';
        poemText.style.overflowY = 'auto';

        let html = `
            <div class="online-class-header">
                <div class="online-class-dot"></div>
                <div class="online-class-dot"></div>
                <div class="online-class-dot"></div>
                <span class="online-class-title">线上课堂</span>
            </div>
            <div class="online-class-grid">
        `;

        // 生成模糊的视频窗口
        for (let i = 0; i < 9; i++) {
            const isAsleep = i === 2 || i === 5;
            const asleepClass = isAsleep ? 'asleep' : '';
            html += `
                <div class="online-class-video blur">
                    <div class="online-class-avatar ${asleepClass}">${String.fromCharCode(65 + i)}</div>
                    <span class="online-class-name">学生${i + 1}</span>
                </div>
            `;
        }
        html += '</div>';

        // 添加文字内容
        html += `<div class="pixel-text" style="padding: 20px; text-align: center;">${content.text.replace(/\n/g, '<br>')}</div>`;

        poemText.innerHTML = html;
        poemText.style.opacity = '1';
    }

    /**
     * 黑白像素模式
     */
    renderPixelMode(sceneElement, poemText, content) {
        sceneElement.classList.add('pixel-bg');
        poemText.classList.add('pixel-text');

        // 如果有背景图片，创建背景层
        if (content.displayBg) {
            // 移除旧的背景层
            const oldBg = sceneElement.querySelector('.pixel-bg-image');
            if (oldBg) oldBg.remove();

            const bgDiv = document.createElement('div');
            bgDiv.className = 'pixel-bg-image';
            bgDiv.style.backgroundImage = `url(${content.displayBg})`;
            sceneElement.insertBefore(bgDiv, sceneElement.firstChild);
        }

        this.animator.typewriter(poemText, content.text, { speed: 0.04 });
    }

    /**
     * 未接来电模式
     */
    renderMissedCallsMode(sceneElement, poemText, content) {
        sceneElement.classList.add('pixel-bg');

        let dialog = content.dialog || [];

        // 如果没有 dialog 数据，从 text 解析
        if (dialog.length === 0 && content.text) {
            dialog = this.parseDialogFromText(content.text);
        }

        let html = '<div class="missed-calls">';

        dialog.forEach((item, i) => {
            if (item.system) {
                html += `<div class="missed-call-item" style="animation-delay: ${i * 0.2}s">📞 ${item.text}</div>`;
            } else if (item.speaker === 'zhao') {
                html += `<div class="wechat-bubble wechat-bubble-right" style="margin: 10px 0; animation-delay: ${i * 0.2}s">${item.text}</div>`;
            } else if (item.speaker === 'other' || item.speaker === 'wang') {
                html += `<div class="wechat-bubble wechat-bubble-left" style="margin: 10px 0; animation-delay: ${i * 0.2}s">${item.text}</div>`;
            } else if (item.narrator) {
                html += `<div class="wechat-narrator" style="animation-delay: ${i * 0.2}s">${item.text}</div>`;
            }
        });

        html += '</div>';
        poemText.innerHTML = html;
        poemText.style.opacity = '1';
    }

    /**
     * 手机震动模式
     */
    renderPhoneVibrateMode(sceneElement, poemText, content) {
        sceneElement.classList.add('pixel-bg');

        poemText.innerHTML = `
            <div class="phone-screen phone-vibrate" id="vibrating-phone">
                <div class="phone-notch"></div>
                <div class="phone-call-screen">
                    <div class="phone-caller-name">王艺菡</div>
                    <div class="phone-status">视频通话</div>
                    <div style="font-size: 48px; margin: 20px 0;">📹</div>
                    <div class="phone-call-buttons">
                        <div class="phone-btn phone-btn-decline" id="decline-btn">📞</div>
                        <div class="phone-btn phone-btn-accept" id="accept-btn">📞</div>
                    </div>
                </div>
            </div>
            <div style="text-align: center; margin-top: 20px; color: #fff;" id="phone-hint">${content.text.replace(/\n/g, '<br>')}</div>
        `;
        poemText.style.opacity = '1';

        // 点击接通按钮停止震动
        const acceptBtn = document.getElementById('accept-btn');
        const phoneScreen = document.getElementById('vibrating-phone');
        const hint = document.getElementById('phone-hint');

        if (acceptBtn && phoneScreen) {
            acceptBtn.style.cursor = 'pointer';
            acceptBtn.addEventListener('click', () => {
                phoneScreen.classList.remove('phone-vibrate');
                hint.innerHTML = '已接通...';
            });
        }
    }
    
    /**
     * 应用特殊效果
     */
    applySpecialEffect(effect, element) {
        switch (effect) {
            case 'shake':
                // 延迟后开始抖动
                setTimeout(() => {
                    this.animator.shake(element, { duration: 2, intensity: 3 });
                }, 1000);
                break;
                
            case 'heartbeat':
                setTimeout(() => {
                    this.animator.heartbeat(element, { scale: 1.02 });
                }, 1500);
                break;
                
            case 'glow':
                // 发光效果在文字显示后应用
                break;
                
            case 'leaves':
                // 叶子飘落效果
                setTimeout(() => {
                    this.animator.fallingLeaves(document.body, {
                        count: 15,
                        duration: 4
                    });
                }, 2000);
                break;
        }
    }

    /**
     * 显示结局
     */
    showEnding() {
        const mainContainer = document.getElementById('main-container');

        // 渐隐主内容
        gsap.to(mainContainer, {
            opacity: 0,
            duration: 2,
            ease: 'power2.inOut',
            onComplete: () => {
                mainContainer.style.display = 'none';

                // 创建结局覆盖层
                let endingOverlay = document.getElementById('ending-overlay');
                if (!endingOverlay) {
                    endingOverlay = document.createElement('div');
                    endingOverlay.id = 'ending-overlay';
                    endingOverlay.className = 'ending-overlay';
                    endingOverlay.style.opacity = '0';
                    endingOverlay.innerHTML = `
                        <div class="ending-content">
                            <div class="ending-text">ENDING</div>
                            <button class="ending-btn" id="return-btn">谢谢你的存在。</button>
                        </div>
                    `;
                    document.body.appendChild(endingOverlay);

                    // 返回主菜单按钮
                    const returnBtn = document.getElementById('return-btn');
                    returnBtn.addEventListener('click', () => {
                        location.reload();
                    });
                }

                // 显示结局
                gsap.to(endingOverlay, {
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power2.out'
                });

                // 文字动画
                gsap.from('.ending-text', {
                    scale: 0.5,
                    opacity: 0,
                    duration: 1.5,
                    delay: 0.5,
                    ease: 'elastic.out(1, 0.5)'
                });

                // 按钮动画 - 使用 to 而不是 from，确保按钮最终可见
                const endingBtn = endingOverlay.querySelector('.ending-btn');
                gsap.set(endingBtn, { y: 30, opacity: 0 });
                gsap.to(endingBtn, {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 1.5,
                    ease: 'power2.out'
                });
            }
        });
    }

    /**
     * 场景切换
     */
    transitionToScene(sceneId) {
        if (this.isTransitioning) return;
        this.isTransitioning = true;
        
        const currentSceneEl = document.getElementById(`scene-${this.currentScene}`);
        const nextSceneEl = document.getElementById(`scene-${sceneId}`);
        
        // 更新当前场景
        this.currentScene = sceneId;
        PoetryScenes.setScene(sceneId);
        
        // 先加载新场景内容（在淡出时准备）
        this.loadScene(sceneId);
        this.updateNavigationDots();
        
        // 执行过渡动画
        this.animator.sceneTransition(currentSceneEl, nextSceneEl, {
            duration: 1,
            onComplete: () => {
                this.isTransitioning = false;
            }
        });
    }
    
    /**
     * 更新导航点状态
     */
    updateNavigationDots() {
        const dots = document.querySelectorAll('.scene-dot');
        dots.forEach((dot, index) => {
            if (index + 1 === this.currentScene) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    /**
     * 跳转到指定场景
     */
    goToScene(sceneId) {
        if (sceneId >= 1 && sceneId <= 4) {
            this.transitionToScene(sceneId);
        }
    }
}

// 暴露到全局
window.InteractionManager = InteractionManager;
