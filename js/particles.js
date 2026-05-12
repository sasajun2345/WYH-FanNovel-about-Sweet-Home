/**
 * 粒子背景系统
 * 为每个场景创建不同的氛围粒子效果
 */

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.currentTheme = 'cold';
        this.animationId = null;
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.createParticles(60);
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles(count, options = {}) {
        this.particles = [];
        const type = options.type || 'down';
        
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createParticle(type, options));
        }
    }
    
    createParticle(type, options) {
        const baseParticle = {
            x: Math.random() * this.canvas.width,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.5 + 0.2
        };
        
        switch (type) {
            case 'down':
                // 冷色下沉粒子
                return {
                    ...baseParticle,
                    y: Math.random() * this.canvas.height,
                    speedY: options.speed || 0.5,
                    speedX: (Math.random() - 0.5) * 0.3,
                    color: options.color || 'rgba(160, 160, 160, 0.3)'
                };
                
            case 'up':
                // 暖色上升粒子
                return {
                    ...baseParticle,
                    y: this.canvas.height + Math.random() * 100,
                    speedY: -(options.speed || 1),
                    speedX: (Math.random() - 0.5) * 0.5,
                    color: options.color || 'rgba(147, 197, 253, 0.5)'
                };
                
            case 'mixed':
                // 冷暖混合粒子
                const isLeft = baseParticle.x < this.canvas.width / 2;
                return {
                    ...baseParticle,
                    y: Math.random() * this.canvas.height,
                    speedY: isLeft ? -(options.leftSpeed || 0.3) : (options.rightSpeed || 0.5),
                    speedX: (Math.random() - 0.5) * 0.4,
                    color: isLeft 
                        ? (options.leftColor || 'rgba(140, 140, 140, 0.3)')
                        : (options.rightColor || 'rgba(180, 180, 180, 0.35)')
                };
                
            case 'slow':
                // 缓慢稀疏粒子
                return {
                    ...baseParticle,
                    y: Math.random() * this.canvas.height,
                    speedY: options.speed || 0.1,
                    speedX: (Math.random() - 0.5) * 0.2,
                    color: options.color || 'rgba(80, 80, 80, 0.25)',
                    size: Math.random() * 2 + 0.5
                };
                
            default:
                return {
                    ...baseParticle,
                    y: Math.random() * this.canvas.height,
                    speedY: 0.5,
                    speedX: (Math.random() - 0.5) * 0.3,
                    color: 'rgba(148, 163, 184, 0.4)'
                };
        }
    }
    
    updateParticle(particle, type) {
        particle.y += particle.speedY;
        particle.x += particle.speedX;
        
        // 边界检查
        if (type === 'down') {
            if (particle.y > this.canvas.height + 10) {
                particle.y = -10;
                particle.x = Math.random() * this.canvas.width;
            }
        } else if (type === 'up') {
            if (particle.y < -10) {
                particle.y = this.canvas.height + 10;
                particle.x = Math.random() * this.canvas.width;
            }
        } else {
            // mixed 或其他
            if (particle.y > this.canvas.height + 10) {
                particle.y = -10;
            } else if (particle.y < -10) {
                particle.y = this.canvas.height + 10;
            }
            
            if (particle.x < -10) {
                particle.x = this.canvas.width + 10;
            } else if (particle.x > this.canvas.width + 10) {
                particle.x = -10;
            }
        }
    }
    
    drawParticle(particle) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = particle.color;
        this.ctx.fill();
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            this.updateParticle(particle, this.currentTheme);
            this.drawParticle(particle);
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    // 切换场景粒子效果
    changeTheme(sceneId) {
        const scene = PoetryScenes.getScene(sceneId);
        if (scene && scene.particles) {
            const { type, count, speed, color, leftSpeed, rightSpeed, leftColor, rightColor } = scene.particles;
            
            this.currentTheme = type;
            this.createParticles(count, { type, speed, color, leftSpeed, rightSpeed, leftColor, rightColor });
            
            // 更新主题类
            document.body.className = `theme-${scene.theme}`;
            
            // 只对没有CSS定义的场景设置内联背景
            if (scene.theme !== 'mixed') {
                document.body.style.background = scene.background;
            }
        }
    }
    
    // 停止动画
    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// 暴露到全局
window.ParticleSystem = ParticleSystem;
