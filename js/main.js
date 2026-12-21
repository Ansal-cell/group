/* ================= 通用动态脚本 ================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. 气泡背景 ---- */
  const bubbleBox = document.getElementById('bubbles');
  if (bubbleBox) {
    const COUNT = 22;
    for (let i = 0; i < COUNT; i++) {
      const b = document.createElement('div');
      b.className = 'bubble';
      const size = 20 + Math.random() * 80;
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      b.style.left = Math.random() * 100 + 'vw';
      b.style.animationDuration = (10 + Math.random() * 16) + 's';
      b.style.animationDelay = (-Math.random() * 20) + 's';
      b.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
      bubbleBox.appendChild(b);
    }
  }

  /* ---- 2. 导航栏滚动收缩 + 返回顶部 ---- */
  const header = document.querySelector('.site-header');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('compact', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- 3. 移动端菜单 ---- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
  }

  /* ---- 4. 当前导航高亮 ---- */
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === cur) a.classList.add('active');
  });

  /* ---- 5. 轮播图 ---- */
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.hero-dots button')];
  if (slides.length) {
    let idx = 0, timer;
    const show = (i) => {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('active', k === idx));
      dots.forEach((d, k) => d.classList.toggle('active', k === idx));
    };
    const play = () => { timer = setInterval(() => show(idx + 1), 4500); };
    const stop = () => clearInterval(timer);
    dots.forEach((d, k) => d.addEventListener('click', () => { stop(); show(k); play(); }));
    const prev = document.querySelector('.hero-arrow.prev');
    const next = document.querySelector('.hero-arrow.next');
    if (prev) prev.addEventListener('click', () => { stop(); show(idx - 1); play(); });
    if (next) next.addEventListener('click', () => { stop(); show(idx + 1); play(); });
    show(0); play();
  }

  /* ---- 6. 滚动淡入 ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---- 7. 数字跳动增强（初始已显示目标值，这里做视觉跳动） ---- */
  const nums = document.querySelectorAll('[data-count]');
  if (nums.length) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        let curN = Math.max(0, target - Math.ceil(target * 0.3)); // 从70%处跳起，不会归零
        const step = Math.max(1, Math.ceil((target - curN) / 18));
        const t = setInterval(() => {
          curN += step;
          if (curN >= target) { curN = target; clearInterval(t); }
          el.textContent = curN + suffix;
        }, 40);
        io2.unobserve(el);
      });
    }, { threshold: 0.5 });
    nums.forEach(n => io2.observe(n));
  }

  /* ---- 8. 图片灯箱 ---- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lbImg.src = img.src;
        lightbox.classList.add('show');
      });
    });
    const close = () => lightbox.classList.remove('show');
    lightbox.querySelector('.close').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---- 9. 播放按钮提示 ---- */
  document.querySelectorAll('.video-frame').forEach(vf => {
    vf.addEventListener('click', () => {
      const btn = vf.querySelector('.play-btn');
      if (btn) {
        btn.textContent = btn.textContent.trim() === '▶' ? '❚❚' : '▶';
      }
    });
  });

  /* ---- 10. 表单交互（互动问答/报名，仅提示不提交） ---- */
  document.querySelectorAll('[data-toast]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = el.dataset.toast || '功能演示';
      let tip = document.getElementById('toastTip');
      if (!tip) {
        tip = document.createElement('div');
        tip.id = 'toastTip';
        tip.style.cssText = 'position:fixed;left:50%;bottom:40px;transform:translateX(-50%) translateY(20px);' +
          'background:rgba(43,58,74,.95);color:#fff;padding:12px 26px;border-radius:24px;font-size:14px;' +
          'z-index:300;opacity:0;transition:.3s;box-shadow:0 8px 24px rgba(0,0,0,.3);pointer-events:none;';
        document.body.appendChild(tip);
      }
      tip.textContent = msg;
      requestAnimationFrame(() => { tip.style.opacity = '1'; tip.style.transform = 'translateX(-50%) translateY(0)'; });
      clearTimeout(tip._t);
      tip._t = setTimeout(() => { tip.style.opacity = '0'; tip.style.transform = 'translateX(-50%) translateY(20px)'; }, 2200);
    });
  });

});
