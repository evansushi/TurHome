document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const quickMenu = document.getElementById('quick-menu');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const menuLinks = document.querySelectorAll('.quick-menu-link');
  const heroSection = document.getElementById('home');
  const storySection = document.getElementById('story');
  const scentSection = document.getElementById('scent');

  // 內收式快速選單控制
  if (menuToggle && quickMenu && menuBackdrop) {
    const setMenuState = (isOpen) => {
      menuToggle.classList.toggle('is-open', isOpen);
      quickMenu.classList.toggle('is-open', isOpen);
      menuBackdrop.classList.toggle('is-open', isOpen);

      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? '關閉快速選單' : '開啟快速選單');
      quickMenu.setAttribute('aria-hidden', String(!isOpen));
      menuBackdrop.setAttribute('aria-hidden', String(!isOpen));
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = !quickMenu.classList.contains('is-open');
      setMenuState(isOpen);
    });

    menuBackdrop.addEventListener('click', () => setMenuState(false));

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && quickMenu.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  // 右上角三條線按鈕自動依背景深淺切換顏色（首頁 1 為白色、米色區塊自動轉深棕色）
  if (menuToggle && heroSection) {
    const updateMenuButtonContrast = () => {
      const heroRect = heroSection.getBoundingClientRect();
      const isOnLightBg = heroRect.bottom <= 60;
      menuToggle.classList.toggle('on-light', isOnLightBg);
    };

    window.addEventListener('scroll', updateMenuButtonContrast, { passive: true });
    updateMenuButtonContrast();
  }

  // 首頁 2 捲動觸發動畫：完整照片 -> 1 秒內往左內縮 -> 外框浮現 -> 0.3 秒內文字浮現
  if (storySection) {
    const storyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.45) {
            storySection.classList.add('is-active');
          } else if (entry.intersectionRatio <= 0.02) {
            storySection.classList.remove('is-active');
          }
        });
      },
      {
        threshold: [0, 0.02, 0.45],
      }
    );

    storyObserver.observe(storySection);
  }

  // 香調介紹：隨向下滑動輪流切換薰衣草、迷迭香、薄荷（弧線進場與退場）
  if (scentSection) {
    const textPanels = Array.from(scentSection.querySelectorAll('.scent-text-panel'));
    const turtleItems = Array.from(scentSection.querySelectorAll('.scent-turtle-item'));
    const navDots = Array.from(scentSection.querySelectorAll('.scent-dot'));
    const totalScents = turtleItems.length;
    let currentIndex = -1;

    const setActiveScent = (index) => {
      if (index === currentIndex) return;
      currentIndex = index;

      textPanels.forEach((panel, i) => {
        panel.classList.toggle('is-active', i === index);
        panel.classList.toggle('is-prev', i < index);
        panel.classList.toggle('is-next', i > index);
      });

      turtleItems.forEach((item, i) => {
        item.classList.toggle('is-active', i === index);
        item.classList.toggle('is-prev', i < index);
        item.classList.toggle('is-next', i > index);
      });

      navDots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
        dot.setAttribute('aria-selected', String(i === index));
      });
    };

    const updateScentByScroll = () => {
      const rect = scentSection.getBoundingClientRect();
      const scrollable = scentSection.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setActiveScent(0);
        return;
      }

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextIndex = Math.min(totalScents - 1, Math.floor(progress * totalScents));
      setActiveScent(nextIndex);
    };

    // 點擊底部香調標籤可平滑捲動到該香調對應位置
    navDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = Number(dot.dataset.targetIndex);
        const scrollable = scentSection.offsetHeight - window.innerHeight;
        const sectionTop = scentSection.offsetTop;
        const targetProgress = (targetIndex + 0.15) / totalScents;
        window.scrollTo({
          top: sectionTop + scrollable * targetProgress,
          behavior: 'smooth',
        });
      });
    });

    window.addEventListener('scroll', updateScentByScroll, { passive: true });
    window.addEventListener('resize', updateScentByScroll, { passive: true });
    updateScentByScroll();
  }
});
