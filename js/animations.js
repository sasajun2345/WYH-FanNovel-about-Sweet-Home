/**
 * 文字动画系统
 * 使用GSAP实现各种文字效果
 */

class TextAnimator {
    constructor() {
        this.timeline = null;
    }
    
    /**
     * 逐字显现效果
     * @param {HTMLElement} element - 目标元素
     * @param {string} text - 要显示的文本
     * @param {Object} options - 配置选项
     */
    typewriter(element, text, options = {}) {
        const {
            speed = 0.08,
            delay = 0,
            onComplete = null
        } = options;

        // 清空元素
        element.innerHTML = '';

        // 将文本分割成字符
        const chars = text.split('');
        const charElements = [];

        // 创建字符元素
        chars.forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';

            // 处理换行
            if (char === '\n') {
                span.style.display = 'block';
                span.style.height = '0';
            }

            element.appendChild(span);
            charElements.push(span);
        });

        // 创建GSAP时间轴
        this.timeline = gsap.timeline({
            delay: delay,
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });

        // 逐字动画
        this.timeline.to(charElements, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: speed,
            ease: "power2.out",
            onStart: () => {
                // 开始打字时播放打字音效循环
                this.startTypeSoundLoop(speed, chars.length);
            }
        });

        return this.timeline;
    }

    /**
     * 打字音效循环
     */
    startTypeSoundLoop(interval, totalChars) {
        // 停止之前的循环
        this.stopTypeSoundLoop();

        // 每0.1秒播放一次打字音效，不再与逐字同步
        this.typeSoundInterval = setInterval(() => {
            if (typeof playTypeSound === 'function') {
                playTypeSound();
            }
        }, 100);

        // 打字结束后停止音效循环
        const duration = totalChars * interval * 1000;
        this.typeSoundTimeout = setTimeout(() => {
            this.stopTypeSoundLoop();
        }, duration);
    }

    /**
     * 停止打字音效循环
     */
    stopTypeSoundLoop() {
        if (this.typeSoundInterval) {
            clearInterval(this.typeSoundInterval);
            this.typeSoundInterval = null;
        }
        if (this.typeSoundTimeout) {
            clearTimeout(this.typeSoundTimeout);
            this.typeSoundTimeout = null;
        }
    }
    
    /**
     * 抖动效果 - 用于焦虑场景
     * @param {HTMLElement} element - 目标元素
     * @param {Object} options - 配置选项
     */
    shake(element, options = {}) {
        const {
            duration = 0.5,
            intensity = 5,
            repeat = 0
        } = options;
        
        return gsap.to(element, {
            x: `random(-${intensity}, ${intensity})`,
            y: `random(-${intensity}, ${intensity})`,
            duration: 0.05,
            repeat: duration / 0.05,
            yoyo: true,
            ease: "none"
        });
    }
    
    /**
     * 闪烁效果 - 用于未接来电
     * @param {HTMLElement} element - 目标元素
     * @param {Object} options - 配置选项
     */
    blink(element, options = {}) {
        const {
            duration = 1,
            repeat = -1
        } = options;
        
        return gsap.to(element, {
            opacity: 0.3,
            duration: duration / 2,
            repeat: repeat,
            yoyo: true,
            ease: "power2.inOut"
        });
    }
    
    /**
     * 发光效果 - 用于告白场景
     * @param {HTMLElement} element - 目标元素
     * @param {Object} options - 配置选项
     */
    glow(element, options = {}) {
        const {
            color = '#60a5fa',
            duration = 2,
            repeat = -1
        } = options;
        
        return gsap.to(element, {
            textShadow: `0 0 30px ${color}, 0 0 60px ${color}`,
            duration: duration / 2,
            repeat: repeat,
            yoyo: true,
            ease: "power2.inOut"
        });
    }
    
    /**
     * 心跳效果 - 用于强调
     * @param {HTMLElement} element - 目标元素
     * @param {Object} options - 配置选项
     */
    heartbeat(element, options = {}) {
        const {
            duration = 1.5,
            scale = 1.05,
            repeat = -1
        } = options;
        
        return gsap.to(element, {
            scale: scale,
            duration: 0.2,
            repeat: repeat,
            repeatDelay: duration - 0.4,
            yoyo: true,
            ease: "power2.out"
        });
    }
    
    /**
     * 淡入效果
     * @param {HTMLElement} element - 目标元素
     * @param {Object} options - 配置选项
     */
    fadeIn(element, options = {}) {
        const {
            duration = 0.8,
            delay = 0,
            y = 20,
            onComplete = null
        } = options;
        
        gsap.set(element, { opacity: 0, y: y });
        
        return gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: duration,
            delay: delay,
            ease: "power2.out",
            onComplete: onComplete
        });
    }
    
    /**
     * 场景切换过渡
     * @param {HTMLElement} fromElement - 当前场景元素
     * @param {HTMLElement} toElement - 目标场景元素
     * @param {Object} options - 配置选项
     */
    sceneTransition(fromElement, toElement, options = {}) {
        const {
            duration = 0.8,
            onComplete = null
        } = options;
        
        const tl = gsap.timeline({
            onComplete: onComplete
        });
        
        // 淡出当前场景
        tl.to(fromElement, {
            opacity: 0,
            duration: duration / 2,
            ease: "power2.in",
            onComplete: () => {
                gsap.set(fromElement, { pointerEvents: 'none' });
            }
        })
        // 淡入新场景
        .set(toElement, { 
            opacity: 0, 
            pointerEvents: 'auto' 
        })
        .to(toElement, {
            opacity: 1,
            duration: duration / 2,
            ease: "power2.out"
        });
        
        return tl;
    }
    
    /**
     * 叶子飘落效果 - 用于数叶子游戏
     * @param {HTMLElement} container - 容器元素
     * @param {Object} options - 配置选项
     */
    fallingLeaves(container, options = {}) {
        const {
            count = 10,
            duration = 3,
            colors = ['#60a5fa', '#93c5fd', '#dbeafe']
        } = options;
        
        const leaves = [];
        
        for (let i = 0; i < count; i++) {
            const leaf = document.createElement('div');
            leaf.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: ${colors[i % colors.length]};
                border-radius: 50% 0 50% 50%;
                opacity: 0.7;
                pointer-events: none;
            `;
            
            leaf.style.left = Math.random() * 100 + '%';
            leaf.style.top = '-30px';
            
            container.appendChild(leaf);
            leaves.push(leaf);
            
            // 飘落动画
            gsap.to(leaf, {
                y: window.innerHeight + 50,
                x: `random(-100, 100)`,
                rotation: `random(360, 720)`,
                duration: `random(${duration - 1}, ${duration + 1})`,
                delay: i * 0.3,
                ease: "none",
                onComplete: () => leaf.remove()
            });
        }
        
        return leaves;
    }
    
    /**
     * 涟漪扩散效果
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     * @param {Object} options - 配置选项
     */
    ripple(x, y, options = {}) {
        const {
            color = 'var(--current-primary)',
            duration = 1
        } = options;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 2px solid ${color};
            transform: translate(-50%, -50%) scale(0);
            pointer-events: none;
            z-index: 100;
        `;
        
        document.body.appendChild(ripple);
        
        return gsap.to(ripple, {
            scale: 20,
            opacity: 0,
            duration: duration,
            ease: "power2.out",
            onComplete: () => ripple.remove()
        });
    }
    
    /**
     * 清除所有动画
     */
    clear() {
        // 停止打字音效循环
        this.stopTypeSoundLoop();

        if (this.timeline) {
            this.timeline.kill();
            this.timeline = null;
        }
        // 只清除文字相关的动画，保留其他效果
        gsap.killTweensOf(".poem-text, .poem-text span, .char");
    }
}

// 暴露到全局
window.TextAnimator = TextAnimator;
