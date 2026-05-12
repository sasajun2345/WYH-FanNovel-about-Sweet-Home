# 《無用話》交互小说 - 部署说明

## 项目结构

```
.
├── index.html          # 入口文件
├── css/                # 样式文件
│   ├── base.css
│   ├── themes.css
│   ├── animations.css
│   └── special-effects.css
├── js/                 # JavaScript 文件
│   ├── main.js
│   ├── scenes.js
│   ├── interactions.js
│   ├── animations.js
│   └── particles.js
└── assets/             # 资源文件
    ├── broken-love.mp3      # BGM
    ├── click.wav            # 点击音效
    ├── lowvoice.wav         # 打字机音效（低）
    ├── midvoice.wav         # 打字机音效（中）
    ├── highvoice.wav        # 打字机音效（高）
    ├── heartbeat.wav        # 心跳音效
    ├── phone.wav            # 手机铃声
    ├── conflict.wav         # 冲突音效
    ├── yiqing-bg.png        # 冲突场景背景图
    ├── scene1_cold.jpg      # 场景1背景
    ├── scene2_mixed.jpg     # 场景2背景
    ├── scene3_anxiety.jpg   # 场景3背景
    └── scene4_warm.jpg      # 场景4背景
```

## GitHub Pages 部署步骤

### 方法一：直接上传（推荐）

1. 将所有文件上传到 GitHub 仓库
2. 进入仓库 Settings → Pages
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "main" 或 "master"，文件夹选择 "/ (root)"
5. 点击 Save，等待部署完成

### 方法二：使用 Git 命令行

```bash
# 1. 克隆仓库（或创建新仓库）
git clone https://github.com/你的用户名/仓库名.git
cd 仓库名

# 2. 复制所有文件到仓库目录
# 将 index.html, css/, js/, assets/ 复制到此目录

# 3. 提交并推送
git add .
git commit -m "Initial commit: 無用話交互小说"
git push origin main
```

### 方法三：使用 GitHub Desktop

1. 打开 GitHub Desktop，选择仓库
2. 将所有文件复制到本地仓库文件夹
3. 在 GitHub Desktop 中填写提交信息
4. 点击 "Commit to main" 然后 "Push origin"

## 访问地址

部署完成后，网站地址为：
```
https://你的用户名.github.io/仓库名/
```

## 注意事项

1. **音频自动播放限制**：现代浏览器限制自动播放音频，用户需要首次点击页面后才能播放音效
2. **文件大小**：`heartbeat.wav` 和 `conflict.wav` 较大，首次加载可能需要几秒
3. **浏览器兼容性**：推荐使用 Chrome、Firefox、Safari 最新版本
4. **移动端**：已做响应式适配，支持手机访问

## 自定义配置

如需修改 BGM，替换 `assets/broken-love.mp3` 即可。
