# TurHome
TurHome

.DS_Store
Thumbs.db
.vscode/
.idea/
node_modules/
dist/


<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TurHome 龜途</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Architects+Daughter&family=Noto+Sans+TC:wght@300;400&family=Noto+Serif+TC:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="home-page">
  <!-- 右上角固定三條線快速選單按鈕 -->
  <button
    type="button"
    id="menu-toggle"
    class="menu-toggle"
    aria-label="開啟快速選單"
    aria-expanded="false"
    aria-controls="quick-menu"
  >
    <span class="menu-bar"></span>
    <span class="menu-bar"></span>
    <span class="menu-bar"></span>
  </button>

  <!-- 內收式快速選單遮罩 -->
  <div id="menu-backdrop" class="menu-backdrop" aria-hidden="true"></div>

  <!-- 內收式快速選單面板 -->
  <nav id="quick-menu" class="quick-menu" aria-label="快速選單" aria-hidden="true">
    <div class="quick-menu-header">
      <span class="quick-menu-brand">龜途 Tur-Home</span>
    </div>
    <ul class="quick-menu-list">
      <li><a href="#story" class="quick-menu-link">大稻埕故事</a></li>
      <li><a href="#scent" class="quick-menu-link">香調介紹</a></li>
      <li><a href="#products" class="quick-menu-link">商品介紹</a></li>
      <li><a href="#contact" class="quick-menu-link">聯絡我們</a></li>
    </ul>
  </nav>

  <main>
    <!-- 首頁 1：全螢幕大稻埕街景與左上角商標 -->
    <section id="home" class="hero-section">
      <a href="#home" class="brand-logo" aria-label="TurHome 龜途 首頁">
        <img src="images/logo.png" alt="龜途 Tur-Home 商標">
      </a>
    </section>

    <!-- 首頁 2：全幅老店照片向左收縮 + 傳統回紋外框與文字依序浮現 -->
    <section id="story" class="story-section" aria-label="大稻埕故事">
      <!-- 右側暖米色背景與回紋外框 + 文字區 -->
      <div class="story-content-area">
        <div class="story-quote-box">
          <img
            src="images/story_frame.png"
            alt=""
            aria-hidden="true"
            class="story-frame-img"
          >
          <img
            src="images/story_text.png"
            alt="透過龜途，尋找你最熟悉的味道。"
            class="story-text-img"
          >
        </div>
      </div>

      <!-- 初始全寬的老店照片，進入畫面後 1 秒內往左側收縮 -->
      <div class="story-photo-wrap">
        <img
          src="images/story_shop.jpg"
          alt="大稻埕傳統南北貨與茶行店景"
          class="story-photo-img"
        >
      </div>
    </section>

    <!-- 香調介紹：隨向下滑動，三隻烏龜輪流沿弧線現身於右側，左側呈現對應香調介紹 -->
    <section id="scent" class="scent-section" aria-label="香調介紹">
      <div class="scent-sticky">
        <h2 class="scent-section-heading">香調介紹</h2>

        <div class="scent-stage">
          <!-- 左側香調介紹區（使用原版透明文字排版圖檔） -->
          <div class="scent-info-col">
            <!-- 1. 薰衣草 -->
            <article class="scent-text-panel is-active" data-scent-index="0">
              <img
                src="images/scent_text_lavender.png"
                alt="Lavender 薰衣草：以鎮靜的花草香氣與天然舒緩特性聞名，廣泛用於緩解壓力、幫助安穩入睡以及安撫肌膚。"
                class="scent-text-img"
              >
            </article>

            <!-- 2. 迷迭香 -->
            <article class="scent-text-panel is-next" data-scent-index="1">
              <img
                src="images/scent_text_rosemary.png"
                alt="Rosemary 迷迭香：香氣有助於醒腦與維持注意力，常用於白天工作、讀書或需要集中精神的時刻。"
                class="scent-text-img"
              >
            </article>

            <!-- 3. 薄荷 -->
            <article class="scent-text-panel is-next" data-scent-index="2">
              <img
                src="images/scent_text_mint.png"
                alt="Mint 薄荷：富含薄荷醇與天然抗氧化物，常被用來提神醒腦、舒緩消化不適，並帶來清涼舒緩的感受。"
                class="scent-text-img"
              >
            </article>
          </div>

          <!-- 右側烏龜弧線輪播區 -->
          <div class="scent-visual-col" aria-hidden="true">
            <div class="scent-turtle-item is-active" data-scent-index="0">
              <img src="images/turtle_lavender.png" alt="薰衣草烏龜插畫" class="scent-turtle-img">
            </div>
            <div class="scent-turtle-item is-next" data-scent-index="1">
              <img src="images/turtle_rosemary.png" alt="迷迭香烏龜插畫" class="scent-turtle-img">
            </div>
            <div class="scent-turtle-item is-next" data-scent-index="2">
              <img src="images/turtle_mint.png" alt="薄荷烏龜插畫" class="scent-turtle-img">
            </div>
          </div>
        </div>

        <!-- 底部進度切換點（顯示目前香調，也可直接點擊跳轉） -->
        <div class="scent-nav" role="tablist" aria-label="切換香調">
          <button type="button" class="scent-dot is-active" data-target-index="0" aria-label="薰衣草 Lavender">
            <span>薰衣草</span>
          </button>
          <button type="button" class="scent-dot" data-target-index="1" aria-label="迷迭香 Rosemary">
            <span>迷迭香</span>
          </button>
          <button type="button" class="scent-dot" data-target-index="2" aria-label="薄荷 Mint">
            <span>薄荷</span>
          </button>
        </div>
      </div>
    </section>
  </main>

  <script src="js/main.js"></script>
</body>
</html>

# TurHome

純 HTML、CSS 與 JavaScript 建立的 Web 專案。

## 專案結構

```text
TurHome/
├── index.html       # 主頁面
├── css/
│   └── style.css    # 樣式表
├── js/
│   └── main.js      # 主要腳本
└── README.md        # 專案說明
```

## 如何執行

直接以瀏覽器開啟 `index.html`，或在專案目錄下啟動本地伺服器：

```bash
# 使用 Python 內建伺服器
python -m http.server 8000

# 或使用 Node.js npx serve
npx serve .
```

