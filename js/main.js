/* VPNKnows Minimal Vanilla JS - Mobile Menu + Reading Progress + Back to Top + Official Contact Modal */
(function () {
  var btn = document.getElementById('dock-menu-btn');
  var panel = document.getElementById('mobile-panel');
  if (btn && panel) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  }

  var bar = document.getElementById('read-progress');
  if (bar) {
    var updateBar = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }

  var topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Auto-attach data-label from thead th to td for scrollbar-free mobile card tables */
  document.querySelectorAll('.data-table').forEach(function (table) {
    var headers = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) {
      return (th.textContent || '').trim();
    });
    if (!headers.length) return;
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, idx) {
        if (headers[idx] && !td.getAttribute('data-label')) {
          td.setAttribute('data-label', headers[idx]);
        }
      });
    });
  });

  /* Copy-to-clipboard helper (works on both https:// and local file://) */
  function copyText(text, triggerBtn) {
    var done = function () {
      if (!triggerBtn) return;
      var orig = triggerBtn.getAttribute('data-orig-label') || triggerBtn.textContent;
      triggerBtn.setAttribute('data-orig-label', orig);
      triggerBtn.textContent = '✓ 已复制';
      triggerBtn.classList.add('is-copied');
      window.clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = window.setTimeout(function () {
        triggerBtn.textContent = orig;
        triggerBtn.classList.remove('is-copied');
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  document.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy-text]');
    if (copyBtn) {
      e.preventDefault();
      copyText(copyBtn.getAttribute('data-copy-text') || '', copyBtn);
    }
  });

  /* Official Contact Modal (Gmail + Telegram) */
  var modalEl = null;
  var lastFocus = null;

  function ensureContactModal() {
    if (modalEl) return modalEl;
    modalEl = document.getElementById('contact-modal');
    if (modalEl) return modalEl;

    var wrap = document.createElement('div');
    wrap.id = 'contact-modal';
    wrap.className = 'contact-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'contact-modal-title');
    wrap.setAttribute('aria-hidden', 'true');

    wrap.innerHTML =
      '<div class="contact-modal-dialog">' +
        '<button type="button" class="contact-modal-close" data-close-contact aria-label="关闭联络窗口">&times;</button>' +
        '<div class="contact-status-pill"><span class="contact-status-dot" aria-hidden="true"></span>OFFICIAL CONTACT · 商务合作与读者支持</div>' +
        '<h2 id="contact-modal-title" style="margin-bottom:0.45rem;font-size:1.38rem">联络 VPNKnows 官方团队</h2>' +
        '<p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:0.2rem">如需商务合作、机场独立测评收录、节点价格核验纠错或个人选型咨询，请通过下方唯一官方 Gmail 或 Telegram 渠道直接联络我们。</p>' +
        '<div class="contact-channel-grid">' +
          '<div class="contact-channel-card is-gmail">' +
            '<div class="contact-channel-head">' +
              '<span class="contact-icon-badge is-gmail" aria-hidden="true">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                  '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
                  '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
                '</svg>' +
              '</span>' +
              '<div>' +
                '<div class="contact-channel-label">Official Gmail</div>' +
                '<div class="contact-channel-title">Gmail 官方邮箱</div>' +
              '</div>' +
            '</div>' +
            '<div class="contact-handle">xintangtang888@gmail.com</div>' +
            '<p class="contact-channel-desc">适合发送完整商务合作方案、品牌测评送测资料、图文纠错与版权沟通邮件。</p>' +
            '<div class="contact-btn-row">' +
              '<a class="contact-action-btn is-gmail" href="mailto:xintangtang888@gmail.com?subject=VPNKnows%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%E4%B8%8E%E5%92%A8%E8%AF%A2">发送 Gmail ↗</a>' +
              '<button type="button" class="contact-copy-btn" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-card is-tlg">' +
            '<div class="contact-channel-head">' +
              '<span class="contact-icon-badge is-tlg" aria-hidden="true">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                  '<path d="M21.2 4.6 2.8 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .8-.2 1.1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.7-1.5Z"></path>' +
                  '<path d="m8.3 14.7 9.6-6"></path>' +
                '</svg>' +
              '</span>' +
              '<div>' +
                '<div class="contact-channel-label">Telegram Direct</div>' +
                '<div class="contact-channel-title">Telegram 即时沟通</div>' +
              '</div>' +
            '</div>' +
            '<div class="contact-handle">@xintangtang</div>' +
            '<p class="contact-channel-desc">适合快速商务对接、套餐价格更新提醒、机场推荐选型答疑，通常 12 小时内回复。</p>' +
            '<div class="contact-btn-row">' +
              '<a class="contact-action-btn is-tlg" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram ↗</a>' +
              '<button type="button" class="contact-copy-btn" data-copy-text="@xintangtang">复制账号</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="contact-scope-box">' +
          '<strong style="color:var(--cyan)">专业来信与对接指引</strong>' +
          '<ul>' +
            '<li><strong>机场品牌测评 / 合作</strong>：请附上官网地址、主力套餐价格/流量规格、线路架构与测试节点说明。</li>' +
            '<li><strong>读者选型 / 排错建议</strong>：请告知宽带运营商（电信/联通/移动）、主力设备与预算区间，勿发个人订阅链接。</li>' +
            '<li><strong>官方防伪提示</strong>：本站仅认准 <code>xintangtang888@gmail.com</code> 与 <code>@xintangtang</code>，请谨防仿冒。</li>' +
          '</ul>' +
        '</div>' +
        '<div class="contact-modal-foot">' +
          '<span>服务时间：周一至周日 09:00–23:00 (UTC+8)</span>' +
          '<span>按 ESC 键或点击空白处即可关闭</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap || e.target.closest('[data-close-contact]')) {
        closeContactModal();
      }
    });

    return modalEl;
  }

  function openContactModal(trigger) {
    lastFocus = trigger || document.activeElement;
    var m = ensureContactModal();
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = m.querySelector('[data-close-contact]');
    if (closeBtn) closeBtn.focus();
  }

  function closeContactModal() {
    if (!modalEl || !modalEl.classList.contains('is-open')) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-open-contact]');
    if (openBtn) {
      e.preventDefault();
      if (panel && panel.classList.contains('is-open') && btn) {
        panel.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
      openContactModal(openBtn);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeContactModal();
    }
  });

  /* =========================================================
     DYNAMIC COSMIC SKY: AURORA + TWINKLING STARS + SHOOTING STARS + CONSTELLATION GLOW
     ========================================================= */
  (function initCosmicSky() {
    if (!document.body || document.getElementById('cosmic-backdrop')) return;

    var layer = document.createElement('div');
    layer.id = 'cosmic-backdrop';
    layer.className = 'cosmic-backdrop';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML =
      '<div class="cosmic-aurora cosmic-aurora-1"></div>' +
      '<div class="cosmic-aurora cosmic-aurora-2"></div>' +
      '<div class="cosmic-aurora cosmic-aurora-3"></div>' +
      '<canvas class="cosmic-canvas" id="cosmic-canvas"></canvas>';
    document.body.insertBefore(layer, document.body.firstChild);

    var canvas = document.getElementById('cosmic-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var w = 0;
    var h = 0;
    var dpr = 1;
    var stars = [];
    var sparkles = [];
    var orbs = [];
    var meteors = [];
    var particles = [];
    var mouse = { x: -9999, y: -9999, active: false };
    var rafId = 0;
    var lastTime = 0;
    var nextMeteorIn = 180;

    var METEOR_PALETTES = [
      { head: '#ffffff', glow: 'rgba(34, 211, 238, 1)', mid: 'rgba(34, 211, 238, 0.88)', tail: 'rgba(34, 211, 238, 0)' },
      { head: '#ffffff', glow: 'rgba(192, 132, 252, 1)', mid: 'rgba(167, 139, 250, 0.88)', tail: 'rgba(167, 139, 250, 0)' },
      { head: '#ffffff', glow: 'rgba(52, 211, 153, 1)', mid: 'rgba(52, 211, 153, 0.85)', tail: 'rgba(52, 211, 153, 0)' },
      { head: '#fffbeb', glow: 'rgba(251, 191, 36, 1)', mid: 'rgba(251, 191, 36, 0.85)', tail: 'rgba(251, 191, 36, 0)' },
      { head: '#fff1f2', glow: 'rgba(244, 114, 182, 1)', mid: 'rgba(244, 114, 182, 0.82)', tail: 'rgba(244, 114, 182, 0)' },
    ];

    var ORB_COLORS = ['34, 211, 238', '167, 139, 250', '52, 211, 153', '244, 114, 182', '251, 191, 36'];

    function seedStars() {
      var area = Math.max(1, w * h);
      var count = Math.min(240, Math.max(110, Math.round(area / 7500)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var depth = 0.45 + Math.random() * 1.05;
        var tintRoll = Math.random();
        var color = tintRoll < 0.34 ? '125, 211, 252' : tintRoll < 0.58 ? '216, 180, 254' : tintRoll < 0.72 ? '110, 231, 183' : '248, 250, 252';
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: (0.75 + Math.random() * 1.55) * depth,
          baseAlpha: 0.42 + Math.random() * 0.56,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0014 + Math.random() * 0.0032,
          vx: -0.011 * depth,
          vy: 0.007 * depth,
          color: color,
        });
      }

      sparkles = [];
      var spCount = Math.min(24, Math.max(12, Math.round(w / 72)));
      for (var j = 0; j < spCount; j++) {
        sparkles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: 5 + Math.random() * 7.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0018 + Math.random() * 0.0026,
          color: ORB_COLORS[j % ORB_COLORS.length],
        });
      }

      orbs = [];
      var orbCount = Math.min(22, Math.max(10, Math.round(w / 85)));
      for (var k = 0; k < orbCount; k++) {
        orbs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 8 + Math.random() * 20,
          vx: (Math.random() - 0.5) * 0.018,
          vy: -(0.012 + Math.random() * 0.022),
          phase: Math.random() * Math.PI * 2,
          speed: 0.001 + Math.random() * 0.0018,
          color: ORB_COLORS[k % ORB_COLORS.length],
        });
      }
    }

    function resize() {
      w = window.innerWidth || 1280;
      h = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
      if (reduceMotion) drawFrame(0, 0);
    }

    function spawnMeteor(initial) {
      var pal = METEOR_PALETTES[Math.floor(Math.random() * METEOR_PALETTES.length)];
      var fromTop = Math.random() < 0.7;
      var startX = initial
        ? w * (0.25 + Math.random() * 0.75)
        : fromTop
          ? w * (0.12 + Math.random() * 1.05)
          : w + 30;
      var startY = initial
        ? h * (0.04 + Math.random() * 0.35)
        : fromTop
          ? -20
          : h * (0.02 + Math.random() * 0.55);
      var angle = (Math.PI * (130 + Math.random() * 20)) / 180;
      var speed = 0.62 + Math.random() * 0.55;
      var len = 185 + Math.random() * 165;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: len,
        width: 2.3 + Math.random() * 1.9,
        life: 0,
        maxLife: 1100 + Math.random() * 850,
        pal: pal,
        sparkTick: 0,
      });
    }

    function drawSparkle(s, now) {
      var pulse = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(now * s.speed + s.phase));
      var r = s.size * (0.78 + 0.42 * pulse);
      ctx.save();
      ctx.translate(s.x, s.y);

      var halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.35);
      halo.addColorStop(0, 'rgba(' + s.color + ', ' + (0.48 * pulse).toFixed(3) + ')');
      halo.addColorStop(1, 'rgba(' + s.color + ', 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(' + s.color + ', ' + (0.9 * pulse).toFixed(3) + ')';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.moveTo(0, -r);
      ctx.lineTo(0, r);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.95 * pulse).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(0, 0, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(now, dt) {
      ctx.clearRect(0, 0, w, h);

      // 0. Floating luminous stardust bokeh orbs
      for (var k = 0; k < orbs.length; k++) {
        var o = orbs[k];
        if (dt > 0) {
          o.x += o.vx * dt;
          o.y += o.vy * dt;
          if (o.y < -o.r * 2) {
            o.y = h + o.r * 2;
            o.x = Math.random() * w;
          }
          if (o.x < -o.r * 2) o.x = w + o.r * 2;
          if (o.x > w + o.r * 2) o.x = -o.r * 2;
        }
        var oPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(now * o.speed + o.phase));
        var og = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        og.addColorStop(0, 'rgba(' + o.color + ', ' + (0.34 * oPulse).toFixed(3) + ')');
        og.addColorStop(0.5, 'rgba(' + o.color + ', ' + (0.12 * oPulse).toFixed(3) + ')');
        og.addColorStop(1, 'rgba(' + o.color + ', 0)');
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft ambient aura around desktop cursor
      if (mouse.active) {
        var cg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 130);
        cg.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
        cg.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      // 1. Vivid twinkling starfield + interactive constellation filaments
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        if (dt > 0) {
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          if (st.x < -4) st.x = w + 4;
          if (st.y > h + 4) st.y = -4;
        }
        var alpha = st.baseAlpha * (0.52 + 0.48 * Math.sin(now * st.twinkleSpeed + st.phase));
        ctx.fillStyle = 'rgba(' + st.color + ', ' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();

        if (mouse.active) {
          var dx = st.x - mouse.x;
          var dy = st.y - mouse.y;
          var distSq = dx * dx + dy * dy;
          if (distSq < 30625) {
            var dist = Math.sqrt(distSq);
            var lineAlpha = (1 - dist / 175) * 0.46;
            ctx.strokeStyle = 'rgba(34, 211, 238, ' + lineAlpha.toFixed(3) + ')';
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // 2. Glowing 4-point cross sparkle stars
      for (var j = 0; j < sparkles.length; j++) {
        drawSparkle(sparkles[j], now);
      }

      if (reduceMotion) return;

      // 3. Abundant, vivid shooting stars (meteors)
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0 && meteors.length < 10) {
        spawnMeteor(false);
        if (Math.random() < 0.35 && meteors.length < 10) spawnMeteor(false);
        nextMeteorIn = 340 + Math.random() * 560;
      }

      for (var mIdx = meteors.length - 1; mIdx >= 0; mIdx--) {
        var m = meteors[mIdx];
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.sparkTick += dt;

        var progress = m.life / m.maxLife;
        var fade = progress < 0.1 ? progress / 0.1 : progress > 0.72 ? Math.max(0, (1 - progress) / 0.28) : 1;

        var speedMag = Math.sqrt(m.vx * m.vx + m.vy * m.vy) || 1;
        var tailX = m.x - (m.vx / speedMag) * m.len;
        var tailY = m.y - (m.vy / speedMag) * m.len;

        ctx.save();
        ctx.globalAlpha = fade;

        // Outer neon glow trail
        var outerGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        outerGrad.addColorStop(0, m.pal.glow);
        outerGrad.addColorStop(0.35, m.pal.mid);
        outerGrad.addColorStop(1, m.pal.tail);
        ctx.strokeStyle = outerGrad;
        ctx.lineWidth = m.width * 2.5;
        ctx.lineCap = 'round';
        ctx.globalAlpha = fade * 0.34;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Crisp bright white-to-neon core trail
        var coreGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.18, m.pal.glow);
        coreGrad.addColorStop(0.55, m.pal.mid);
        coreGrad.addColorStop(1, m.pal.tail);
        ctx.strokeStyle = coreGrad;
        ctx.lineWidth = m.width;
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright radial head halo + 4-point star flare
        var headR = 16;
        var headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, headR);
        headGlow.addColorStop(0, '#ffffff');
        headGlow.addColorStop(0.28, m.pal.glow);
        headGlow.addColorStop(1, m.pal.tail);
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, headR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(m.x - 8, m.y);
        ctx.lineTo(m.x + 8, m.y);
        ctx.moveTo(m.x, m.y - 8);
        ctx.lineTo(m.x, m.y + 8);
        ctx.stroke();
        ctx.restore();

        // Shed sparkling stardust behind meteor head
        if (m.sparkTick > 28 && particles.length < 140 && fade > 0.25) {
          m.sparkTick = 0;
          particles.push({
            x: m.x + (Math.random() - 0.5) * 6,
            y: m.y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.045,
            vy: (Math.random() - 0.5) * 0.045 + 0.018,
            r: 1.1 + Math.random() * 1.6,
            life: 0,
            maxLife: 520 + Math.random() * 480,
            color: m.pal.glow,
          });
        }

        if (m.life >= m.maxLife || m.x < -m.len - 80 || m.y > h + m.len + 80) {
          meteors.splice(mIdx, 1);
        }
      }

      // 4. Sparkling meteor stardust
      for (var pIdx = particles.length - 1; pIdx >= 0; pIdx--) {
        var p = particles[pIdx];
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        var pAlpha = Math.max(0, 1 - p.life / p.maxLife) * 0.92;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = pAlpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (p.life >= p.maxLife) particles.splice(pIdx, 1);
      }
    }

    function loop(now) {
      if (!lastTime) lastTime = now;
      var dt = Math.min(50, now - lastTime);
      lastTime = now;
      drawFrame(now, dt);
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    window.addEventListener('mouseleave', function () {
      mouse.active = false;
    });

    document.addEventListener('visibilitychange', function () {
      if (reduceMotion) return;
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(loop);
      }
    });

    resize();
    if (!reduceMotion) {
      spawnMeteor(true);
      spawnMeteor(true);
      spawnMeteor(true);
      spawnMeteor(false);
      rafId = window.requestAnimationFrame(loop);
    }
  })();
})();
