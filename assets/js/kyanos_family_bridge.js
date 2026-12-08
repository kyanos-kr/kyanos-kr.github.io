/**
 * Kyanos 4-Axis Family Bridge Web Component (Shadow DOM Isolated)
 * Axes: kyanos | erythros | antvision-editorial | antvision-broadcast
 * Zero CSS/JS leakage into host pages (main.html, erythros.html, antvision.html, antvision_tv.html)
 */
(function () {
  'use strict';

  const BRIDGE_HEIGHT = 38;

  const ROUTES = {
    local: [
      { id: 'kyanos', label: '키아노스 본체', sub: 'KYANOS', href: 'main.html' },
      { id: 'erythros', label: '에리트로스 2050', sub: 'ERYTHROS', href: 'erythros.html' },
      { id: 'antvision-editorial', label: '앤트비전 저널', sub: 'ANTVISION', href: 'antvision.html' },
      { id: 'antvision-broadcast', label: '앤트비전 TV', sub: 'ON-AIR', href: 'antvision_tv.html' }
    ],
    sovereign: [
      { id: 'kyanos', label: '키아노스 본체', sub: 'KYANOS', href: 'https://kyanos.kr' },
      { id: 'erythros', label: '에리트로스 2050', sub: 'ERYTHROS', href: 'https://erythros.kyanos.kr' },
      { id: 'antvision-editorial', label: '앤트비전 저널', sub: 'ANTVISION', href: 'https://antvision.kr' },
      { id: 'antvision-broadcast', label: '앤트비전 TV', sub: 'ON-AIR', href: 'https://tv.antvision.kr' }
    ]
  };

  function detectActiveAxis(host) {
    const explicit = host.getAttribute('data-axis');
    if (explicit) return explicit;
    const p = (window.location.pathname || '').toLowerCase();
    if (p.includes('erythros')) return 'erythros';
    if (p.includes('antvision_tv') || p.includes('broadcast')) return 'antvision-broadcast';
    if (p.includes('antvision')) return 'antvision-editorial';
    return 'kyanos';
  }

  class KyanosFamilyBridge extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const shadow = this.attachShadow({ mode: 'open' });
      const activeAxis = detectActiveAxis(this);
      const mode = this.getAttribute('data-domain-mode') === 'sovereign' ? 'sovereign' : 'local';
      const items = ROUTES[mode];

      document.documentElement.style.setProperty('--kyanos-bridge-h', `${BRIDGE_HEIGHT}px`);

      const style = document.createElement('style');
      style.textContent = `
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: ${BRIDGE_HEIGHT}px;
          z-index: 950;
          font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          transition: transform 0.25s ease, opacity 0.25s ease;
          user-select: none;
        }
        :host([data-hidden="true"]) {
          transform: translateY(-100%);
          opacity: 0;
          pointer-events: none;
        }
        .kyanos-bridge-bar {
          height: 100%;
          width: 100%;
          background: rgba(8, 14, 28, 0.94);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.28);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          box-sizing: border-box;
          gap: 12px;
        }
        .kyanos-bridge-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #D4AF37;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          white-space: nowrap;
        }
        .kyanos-bridge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #D4AF37;
          flex-shrink: 0;
        }
        .kyanos-bridge-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .kyanos-bridge-nav::-webkit-scrollbar { display: none; }
        .kyanos-bridge-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 11px;
          border-radius: 6px;
          text-decoration: none;
          color: #94A3B8;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          border: 1px solid transparent;
          transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;
        }
        .kyanos-bridge-link:hover {
          color: #F8FAFC;
          background: rgba(255, 255, 255, 0.06);
        }
        .kyanos-bridge-link.is-active {
          color: #F3E5AB;
          background: rgba(212, 175, 55, 0.14);
          border-color: rgba(212, 175, 55, 0.45);
          font-weight: 700;
        }
        .kyanos-bridge-sub {
          font-size: 10px;
          letter-spacing: 0.08em;
          opacity: 0.72;
        }
        @media (max-width: 720px) {
          .kyanos-bridge-brand { display: none; }
          .kyanos-bridge-bar { padding: 0 10px; justify-content: center; }
          .kyanos-bridge-sub { display: none; }
          .kyanos-bridge-link { padding: 4px 8px; font-size: 11px; }
        }
      `;

      const nav = document.createElement('nav');
      nav.className = 'kyanos-bridge-bar';
      nav.setAttribute('aria-label', '키아노스 4대 축 패밀리 내비게이션');

      const brand = document.createElement('div');
      brand.className = 'kyanos-bridge-brand';
      brand.innerHTML = '<span class="kyanos-bridge-dot"></span><span>KYANOS REALM</span>';

      const linksWrap = document.createElement('div');
      linksWrap.className = 'kyanos-bridge-nav';

      items.forEach(function (item) {
        const a = document.createElement('a');
        a.className = 'kyanos-bridge-link' + (item.id === activeAxis ? ' is-active' : '');
        a.href = item.href;
        if (item.id === activeAxis) a.setAttribute('aria-current', 'page');

        const labelSpan = document.createElement('span');
        labelSpan.textContent = item.label;
        const subSpan = document.createElement('span');
        subSpan.className = 'kyanos-bridge-sub';
        subSpan.textContent = item.sub;

        a.appendChild(labelSpan);
        a.appendChild(subSpan);
        linksWrap.appendChild(a);
      });

      nav.appendChild(brand);
      nav.appendChild(linksWrap);
      shadow.appendChild(style);
      shadow.appendChild(nav);
    }
  }

  if (!customElements.get('kyanos-family-bridge')) {
    customElements.define('kyanos-family-bridge', KyanosFamilyBridge);
  }
})();
