/**
 * ============================================================================
 * KYANOS PASSPORT - UNIFIED AUTH GATEWAY & ZERO TRUST SHIELD (CLIENT ENGINE)
 * 키아노스 통합 로그인 관문 및 4계층 권한 차등화 제어 엔진
 * 통괄: 파이튼 | 운영 지휘: 메티
 * ============================================================================
 */

(function () {
  'use strict';

  const TIERS = {
    TIER_1: { id: 1, name: "국가최고원수", label: "👑 파이튼 님 집무실 (Tier-1 Sovereign)", role: "SOVEREIGN", badge: "Tier-1 원수실", scope: "전 구역 · 국정 최고 통제권" },
    TIER_2: { id: 2, name: "내각총괄", label: "🏛️ 메티·비비안 운영실 (Tier-2 Cabinet)", role: "CABINET", badge: "Tier-2 내각총괄", scope: "행정 포털 · 보안 인가 구역 열람" },
    TIER_3: { id: 3, name: "부처실무", label: "🏢 부처 행정관 (Tier-3 Ministry)", role: "MINISTRY", badge: "Tier-3 부처실무", scope: "소관 부처 · 실무 데이터 열람" },
    TIER_4: { id: 4, name: "일반시민", label: "🌐 키아노스 시민 (Tier-4 Citizen)", role: "CITIZEN", badge: "Tier-4 일반열람", scope: "공개 서고 · 앤트뉴스 · 문화관 열람" }
  };

  // SHA-256 Digests (Zero plaintext secret exposure)
  const HASHES = {
    TIER_1: [
      '6099f1f444cf5c480e7e6bad564b9a9d30128a615a070ac0250058e3447d4eb6',
      '9881e9b71a0012798c69ce52498968e0369612a49c8887ac3a1db6eab685f95b'
    ],
    TIER_2: [
      'cc7f1947a0d5e8a77f9e990c44b2eafe71945aa5fca8104e32b4effb12c98f01'
    ],
    TIER_3: [
      '312f5cd5eaa4f37952c001aeff81f2f2db4197b7094a41d1b6d2114b97b538de'
    ],
    TIER_4: [
      '225dbbe89b44a372c6373a04ef78e96c9c4aaefc8ffdf69eb3f5c65e547509e0'
    ]
  };

  const SOVEREIGN_IDS = ['python', '파이튼'];
  const CABINET_IDS = ['메티', 'meti', '비비안', 'vivian', '하린', 'harin'];

  const STORAGE_KEY = 'kyanos_auth_session';
  const TTL_SESSION_MS = 12 * 60 * 60 * 1000;      // 12시간
  const TTL_PERSIST_MS = 7 * 24 * 60 * 60 * 1000;  // 7일

  // Pure JS SHA-256 fallback for file:// contexts where crypto.subtle is unavailable
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;

    let hash = sha256Fallback.h = sha256Fallback.h || [];
    let k = sha256Fallback.k = sha256Fallback.k || [];
    let primeCounter = k.length;

    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, j += 16);
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7]
          + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const encoded = new TextEncoder().encode(text);
      const digest = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    const utf8 = unescape(encodeURIComponent(text));
    return sha256Fallback(utf8);
  }

  const KyanosAuth = {
    currentTier: TIERS.TIER_4,
    currentUser: null,
    sessionExpiresAt: null,
    isAuthenticated: false,

    init: function () {
      this.loadSession();
      this.injectMarkup();
      this.bindEvents();
      this.attachRouteGuard();
      this.updateUIState();
      this.dispatchStateEvent();
      console.log("%c👑 [Kyanos Passport] 통합 로그인 관문 및 4계층 권한 엔진 가동 완료 (Current: " + this.currentTier.name + ")", "color:#f59e0b; font-weight:bold; font-size:12px;");
    },

    loadSession: function () {
      try {
        const stored = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
        if (!stored) return;
        const data = JSON.parse(stored);
        if (data && data.tier && data.user) {
          if (data.expiresAt && Date.now() > data.expiresAt) {
            this.clearStorage();
            return;
          }
          const matchedTier = Object.values(TIERS).find((t) => t.id === data.tier.id) || TIERS.TIER_4;
          this.currentTier = matchedTier;
          this.currentUser = data.user;
          this.sessionExpiresAt = data.expiresAt || null;
          this.isAuthenticated = true;
        }
      } catch (e) {
        console.warn("[KyanosAuth] 세션 복원 오류:", e);
      }
    },

    clearStorage: function () {
      sessionStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_KEY);
    },

    saveSession: function (tier, user, persist) {
      this.clearStorage();
      const ttl = persist ? TTL_PERSIST_MS : TTL_SESSION_MS;
      const expiresAt = Date.now() + ttl;
      this.currentTier = tier;
      this.currentUser = user;
      this.sessionExpiresAt = expiresAt;
      this.isAuthenticated = true;

      const payload = JSON.stringify({
        tier: tier,
        user: user,
        timestamp: Date.now(),
        expiresAt: expiresAt,
        persist: !!persist
      });

      if (persist) {
        localStorage.setItem(STORAGE_KEY, payload);
      } else {
        sessionStorage.setItem(STORAGE_KEY, payload);
      }

      this.updateUIState();
      this.dispatchStateEvent();
    },

    logout: function (silent) {
      this.clearStorage();
      this.currentTier = TIERS.TIER_4;
      this.currentUser = null;
      this.sessionExpiresAt = null;
      this.isAuthenticated = false;
      this.updateUIState();
      this.dispatchStateEvent();

      if (!silent) {
        if (window.KSEFActiveDefense && window.KSEFActiveDefense.showSecurityToast) {
          window.KSEFActiveDefense.showSecurityToast("정상적으로 로그아웃되었습니다.");
        }
      }
    },

    dispatchStateEvent: function () {
      window.dispatchEvent(new CustomEvent('kyanos-auth-changed', {
        detail: {
          isAuthenticated: this.isAuthenticated,
          tier: this.currentTier,
          user: this.currentUser,
          expiresAt: this.sessionExpiresAt
        }
      }));
    },

    injectMarkup: function () {
      if (document.getElementById('kyanos-gate-modal-overlay')) return;

      const overlay = document.createElement('div');
      overlay.id = 'kyanos-gate-modal-overlay';
      overlay.className = 'kyanos-gate-modal-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'kyanosGateTitle');
      overlay.innerHTML = `
        <div class="kyanos-gate-card">
          <button type="button" class="kyanos-gate-close-btn" id="kyanosGateCloseBtn" title="닫기 (ESC)" aria-label="닫기">&times;</button>

          <div class="kyanos-gate-header">
            <div class="kyanos-gate-emblem" id="kyanosGateEmblem">👑</div>
            <h3 class="kyanos-gate-title notranslate" id="kyanosGateTitle" translate="no">KYANOS PASSPORT</h3>
            <p class="kyanos-gate-subtitle" id="kyanosGateSubtitle">키아노스 통합 로그인 및 4계층 주권자 인증</p>
          </div>

          <div class="kyanos-gate-tiers-badge" id="kyanosTierBadges">
            <span class="kyanos-tier-pill" data-tier="1">Tier-1 원수실</span>
            <span class="kyanos-tier-pill" data-tier="2">Tier-2 내각총괄</span>
            <span class="kyanos-tier-pill" data-tier="3">Tier-3 부처실무</span>
            <span class="kyanos-tier-pill active" data-tier="4">Tier-4 일반열람</span>
          </div>

          <!-- 미인증 시: 로그인 폼 -->
          <form class="kyanos-gate-form" id="kyanosGateForm" novalidate>
            <div class="kyanos-gate-input-group">
              <label class="kyanos-gate-label" for="kyanosAuthIdentity">
                <span>식별자 (Identity / ID)</span>
              </label>
              <input type="text" id="kyanosAuthIdentity" class="kyanos-gate-input" placeholder="성함, 직책 또는 시민 ID 입력" autocomplete="username" required>
            </div>

            <div class="kyanos-gate-input-group">
              <label class="kyanos-gate-label" for="kyanosAuthSecret">
                <span>보안 패스코드 (Access Key)</span>
              </label>
              <div class="kyanos-input-wrap">
                <input type="password" id="kyanosAuthSecret" class="kyanos-gate-input has-toggle" placeholder="보안 인증 키 입력" autocomplete="current-password" required>
                <button type="button" class="kyanos-secret-toggle" id="kyanosSecretToggle" title="패스코드 표시/숨기기" aria-label="패스코드 표시 전환">👁️</button>
              </div>
            </div>

            <div class="kyanos-gate-options-row">
              <label class="kyanos-remember-label">
                <input type="checkbox" id="kyanosAuthPersist"> 세션 유지 (7일)
              </label>
              <button type="button" class="kyanos-guest-link-btn" id="kyanosGuestEnterBtn">시민 · 방문객 간편 입장 →</button>
            </div>

            <button type="submit" class="kyanos-gate-btn-submit" id="kyanosGateSubmitBtn">인증 및 로그인</button>
            <div class="kyanos-gate-status" id="kyanosGateStatus" role="status" aria-live="polite"></div>
          </form>

          <!-- 인증 완료 시: 디지털 패스포트 세션 카드 -->
          <div class="kyanos-passport-session-view" id="kyanosPassportSessionView" style="display:none;">
            <div class="kyanos-passport-card-box">
              <div class="kyanos-passport-row">
                <span class="kyanos-passport-key">소지자 (Holder)</span>
                <span class="kyanos-passport-val" id="kyanosSessionUser">-</span>
              </div>
              <div class="kyanos-passport-row">
                <span class="kyanos-passport-key">권한 등급 (Clearance)</span>
                <span class="kyanos-passport-val gold" id="kyanosSessionTier">-</span>
              </div>
              <div class="kyanos-passport-row">
                <span class="kyanos-passport-key">접근 범위 (Scope)</span>
                <span class="kyanos-passport-val" id="kyanosSessionScope">-</span>
              </div>
              <div class="kyanos-passport-row">
                <span class="kyanos-passport-key">세션 만료 (Expires)</span>
                <span class="kyanos-passport-val muted" id="kyanosSessionExpiry">-</span>
              </div>
            </div>

            <div class="kyanos-passport-actions">
              <a href="main.html" class="kyanos-gate-btn-secondary" id="kyanosGoPortalBtn">메인 포털 이동</a>
              <button type="button" class="kyanos-gate-btn-danger" id="kyanosModalLogoutBtn">안전 로그아웃</button>
            </div>
          </div>

          <div class="kyanos-gate-footer">
            <p>※ 외부 일반 방문객은 별도 인증 없이 <strong>기본 공개 서고 및 앤트뉴스</strong>를 자유롭게 열람하실 수 있습니다.</p>
            <p style="margin-top:6px;">시민권 사전 등록 및 초청 코드 문의: <a href="mailto:kyanos.gov@gmail.com?subject=[키아노스 시민권 신청]" target="_blank" rel="noopener noreferrer">사전 등록 문의 ↗</a></p>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      // 미완성/보안 구역 차폐 쉴드 모달
      const shield = document.createElement('div');
      shield.id = 'kyanos-shield-modal';
      shield.className = 'kyanos-shield-modal';
      shield.innerHTML = `
        <div style="font-size:2rem; margin-bottom:0.5rem;">🛡️</div>
        <h4 id="kyanosShieldTitle">K-SEF 인가 구역 알림</h4>
        <p id="kyanosShieldMsg">해당 구역은 현재 키아노스 국가 인프라 편제 및 정밀 고도화 공사가 진행 중인 <strong>보안 인가 전용 구역</strong>입니다.</p>
        <div style="display:flex; justify-content:center; gap:10px;">
          <button type="button" class="kyanos-shield-modal-close" id="kyanosShieldCloseBtn">확인</button>
          <button type="button" class="kyanos-shield-modal-close" id="kyanosShieldLoginBtn" style="border-color:#f59e0b; color:#fde68a;">로그인 관문 열기</button>
        </div>
      `;
      document.body.appendChild(shield);
    },

    bindEvents: function () {
      const overlay = document.getElementById('kyanos-gate-modal-overlay');
      const closeBtn = document.getElementById('kyanosGateCloseBtn');
      const form = document.getElementById('kyanosGateForm');
      const secretInput = document.getElementById('kyanosAuthSecret');
      const secretToggle = document.getElementById('kyanosSecretToggle');
      const guestEnterBtn = document.getElementById('kyanosGuestEnterBtn');
      const modalLogoutBtn = document.getElementById('kyanosModalLogoutBtn');
      const shieldModal = document.getElementById('kyanos-shield-modal');
      const shieldCloseBtn = document.getElementById('kyanosShieldCloseBtn');
      const shieldLoginBtn = document.getElementById('kyanosShieldLoginBtn');

      if (closeBtn) {
        closeBtn.addEventListener('click', () => this.closeModal());
      }
      if (overlay) {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) this.closeModal();
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (overlay && overlay.classList.contains('active')) this.closeModal();
          if (shieldModal && shieldModal.classList.contains('active')) shieldModal.classList.remove('active');
        }
      });

      if (secretToggle && secretInput) {
        secretToggle.addEventListener('click', () => {
          const isHidden = secretInput.type === 'password';
          secretInput.type = isHidden ? 'text' : 'password';
          secretToggle.textContent = isHidden ? '🙈' : '👁️';
        });
      }

      if (guestEnterBtn) {
        guestEnterBtn.addEventListener('click', () => {
          const idInput = document.getElementById('kyanosAuthIdentity');
          const persistCheck = document.getElementById('kyanosAuthPersist');
          const guestName = this.enterAsGuest(idInput ? idInput.value : '', persistCheck ? persistCheck.checked : false);
          const statusEl = document.getElementById('kyanosGateStatus');
          if (statusEl) {
            statusEl.className = 'kyanos-gate-status success';
            statusEl.innerText = `[${guestName}] 일반 열람 패스포트가 발급되었습니다.`;
          }
          setTimeout(() => this.closeModal(), 700);
        });
      }

      if (modalLogoutBtn) {
        modalLogoutBtn.addEventListener('click', () => {
          this.logout();
          this.renderModalView();
        });
      }

      if (shieldCloseBtn && shieldModal) {
        shieldCloseBtn.addEventListener('click', () => shieldModal.classList.remove('active'));
      }
      if (shieldLoginBtn && shieldModal) {
        shieldLoginBtn.addEventListener('click', () => {
          shieldModal.classList.remove('active');
          this.openModal();
        });
      }

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          this.processAuth();
        });
      }
    },

    renderModalView: function () {
      const form = document.getElementById('kyanosGateForm');
      const sessionView = document.getElementById('kyanosPassportSessionView');
      const subtitle = document.getElementById('kyanosGateSubtitle');
      const emblem = document.getElementById('kyanosGateEmblem');
      const statusEl = document.getElementById('kyanosGateStatus');
      const badges = document.querySelectorAll('#kyanosTierBadges .kyanos-tier-pill');

      const activeTierId = this.isAuthenticated ? this.currentTier.id : 4;
      badges.forEach((pill) => {
        pill.classList.toggle('active', Number(pill.dataset.tier) === activeTierId);
      });

      if (this.isAuthenticated && form && sessionView) {
        form.style.display = 'none';
        sessionView.style.display = 'flex';
        if (emblem) emblem.textContent = this.currentTier.id === 1 ? '👑' : (this.currentTier.id <= 3 ? '🛡️' : '🌐');
        if (subtitle) subtitle.textContent = '발급된 디지털 패스포트 세션 정보';

        const userEl = document.getElementById('kyanosSessionUser');
        const tierEl = document.getElementById('kyanosSessionTier');
        const scopeEl = document.getElementById('kyanosSessionScope');
        const expiryEl = document.getElementById('kyanosSessionExpiry');

        if (userEl) userEl.textContent = this.currentUser;
        if (tierEl) tierEl.textContent = `${this.currentTier.name} (Tier-${this.currentTier.id})`;
        if (scopeEl) scopeEl.textContent = this.currentTier.scope;
        if (expiryEl) {
          expiryEl.textContent = this.sessionExpiresAt
            ? new Date(this.sessionExpiresAt).toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
            : '브라우저 세션 종료 시';
        }
      } else if (form && sessionView) {
        form.style.display = 'flex';
        sessionView.style.display = 'none';
        if (emblem) emblem.textContent = '👑';
        if (subtitle) subtitle.textContent = '키아노스 통합 로그인 및 4계층 주권자 인증';
        if (statusEl) {
          statusEl.className = 'kyanos-gate-status';
          statusEl.innerText = '';
        }
      }
    },

    openModal: function () {
      const overlay = document.getElementById('kyanos-gate-modal-overlay');
      this.renderModalView();
      if (overlay) {
        overlay.classList.add('active');
        if (!this.isAuthenticated) {
          const input = document.getElementById('kyanosAuthIdentity');
          if (input) setTimeout(() => input.focus(), 150);
        }
      }
    },

    closeModal: function () {
      const overlay = document.getElementById('kyanos-gate-modal-overlay');
      if (overlay) overlay.classList.remove('active');
    },

    enterAsGuest: function (name, persist) {
      const guestName = (name || '').trim() || '키아노스 방문객';
      this.saveSession(TIERS.TIER_4, guestName, !!persist);
      return guestName;
    },

    verifyCredentials: async function (id, secret) {
      if (!id || !secret) return null;
      const normalizedId = id.toLowerCase();
      const digest = await sha256Hex(secret);

      // Tier-1: 국가최고원수 (식별자 + 패스코드 해시 모두 일치 필수)
      if (SOVEREIGN_IDS.includes(normalizedId) && HASHES.TIER_1.includes(digest)) {
        return { tier: TIERS.TIER_1, user: '파이튼' };
      }

      // Tier-2: 내각총괄 (식별자 + 패스코드 해시 모두 일치 필수)
      if (CABINET_IDS.includes(normalizedId) && HASHES.TIER_2.includes(digest)) {
        const displayName = normalizedId === 'meti' ? '메티' : (normalizedId === 'vivian' ? '비비안' : (normalizedId === 'harin' ? '하린' : id));
        return { tier: TIERS.TIER_2, user: displayName };
      }

      // Tier-3: 부처실무
      if (HASHES.TIER_3.includes(digest) || (secret.startsWith('dept-') && secret.length >= 8)) {
        return { tier: TIERS.TIER_3, user: id };
      }

      // Tier-4: 일반시민
      if (HASHES.TIER_4.includes(digest)) {
        return { tier: TIERS.TIER_4, user: id };
      }

      return null;
    },

    processAuth: async function () {
      const identityInput = document.getElementById('kyanosAuthIdentity');
      const secretInput = document.getElementById('kyanosAuthSecret');
      const persistCheck = document.getElementById('kyanosAuthPersist');
      const submitBtn = document.getElementById('kyanosGateSubmitBtn');
      const statusEl = document.getElementById('kyanosGateStatus');

      const id = (identityInput.value || '').trim();
      const secret = (secretInput.value || '').trim();
      const persist = persistCheck ? persistCheck.checked : false;

      if (!id || !secret) {
        statusEl.className = 'kyanos-gate-status error';
        statusEl.innerText = '식별자와 보안 패스코드를 모두 입력하십시오.';
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      statusEl.className = 'kyanos-gate-status';
      statusEl.innerText = 'SHA-256 보안 시퀀스 검증 중...';

      try {
        const result = await this.verifyCredentials(id, secret);
        await new Promise((r) => setTimeout(r, 250));

        if (result) {
          this.saveSession(result.tier, result.user, persist);
          secretInput.value = '';
          statusEl.className = 'kyanos-gate-status success';
          if (result.tier.id === 1) {
            statusEl.innerText = '환영합니다, 파이튼 님. 최고 존엄 세션이 활성화되었습니다.';
          } else {
            statusEl.innerText = `[${result.user}] ${result.tier.name} 세션이 인가되었습니다.`;
          }
          setTimeout(() => {
            this.closeModal();
            if (window.KSEFActiveDefense && window.KSEFActiveDefense.showSecurityToast) {
              window.KSEFActiveDefense.showSecurityToast(`👑 ${result.user} (${result.tier.name}) 인증 완료`);
            }
          }, 750);
        } else {
          statusEl.className = 'kyanos-gate-status error';
          statusEl.innerText = '식별자 또는 보안 패스코드가 일치하지 않습니다.';
          secretInput.focus();
          secretInput.select();
        }
      } catch (err) {
        console.error('[KyanosAuth] 인증 처리 오류:', err);
        statusEl.className = 'kyanos-gate-status error';
        statusEl.innerText = '인증 검증 중 시스템 오류가 발생했습니다.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    },

    updateUIState: function () {
      let triggerBtn = document.getElementById('kyanosTopAuthTrigger') || document.querySelector('.kyanos-auth-trigger-btn');
      if (!triggerBtn) {
        const headerNav = document.querySelector('header nav .nav-links') || document.querySelector('.top-nav');
        if (headerNav) {
          const li = document.createElement('li');
          li.id = 'kyanos-auth-nav-item';
          li.style.display = 'inline-flex';
          li.style.alignItems = 'center';
          li.innerHTML = `<button type="button" id="kyanosTopAuthTrigger" class="kyanos-auth-trigger-btn">👑 로그인</button>`;
          headerNav.appendChild(li);
          triggerBtn = document.getElementById('kyanosTopAuthTrigger');
        }
      }

      if (triggerBtn) {
        if (this.isAuthenticated) {
          const icon = this.currentTier.id === 1 ? '👑' : (this.currentTier.id <= 3 ? '🛡️' : '🌐');
          triggerBtn.innerHTML = `<span>${icon} ${this.currentUser} (${this.currentTier.name})</span>`;
          triggerBtn.title = "클릭 시 디지털 패스포트 확인 및 로그아웃";
          triggerBtn.classList.add('authenticated');
          triggerBtn.onclick = () => this.openModal();
        } else {
          triggerBtn.innerHTML = `<span>👑 로그인</span>`;
          triggerBtn.title = "키아노스 로그인 열기";
          triggerBtn.classList.remove('authenticated');
          triggerBtn.onclick = () => this.openModal();
        }
      }
    },

    attachRouteGuard: function () {
      document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href') || '';
        const title = link.getAttribute('title') || '';
        const text = link.innerText || '';

        const isRestrictedTarget = (
          href.includes('schedule_manager.html') ||
          href.includes('gov_society.html') ||
          href.includes('gov_welfare.html') ||
          href.includes('gov_international.html') ||
          text.includes('준비중') ||
          title.includes('공사') ||
          href.includes('#under-construction')
        );

        if (isRestrictedTarget) {
          if (this.isAuthenticated && this.currentTier.id <= 2) {
            return;
          }

          e.preventDefault();
          e.stopPropagation();

          const shieldModal = document.getElementById('kyanos-shield-modal');
          const shieldTitle = document.getElementById('kyanosShieldTitle');
          const shieldMsg = document.getElementById('kyanosShieldMsg');

          if (shieldTitle) shieldTitle.innerText = "🛡️ K-SEF 보안 인가 구역 (Restricted)";
          if (shieldMsg) {
            shieldMsg.innerHTML = this.isAuthenticated
              ? `현재 <strong>${this.currentTier.name} (Tier-${this.currentTier.id})</strong> 등급입니다.<br><br>해당 구역은 <strong>내각총괄(Tier-2) 이상</strong> 보안 인가가 필요합니다.`
              : `해당 구역은 현재 키아노스 내부 인프라 편제 및 정밀 고도화 공사가 진행 중인 <strong>보안 인가 전용 구역</strong>입니다.<br><br>인가된 세션 키를 소지하신 경우 [로그인 관문 열기]를 통해 진입하십시오.`;
          }
          if (shieldModal) shieldModal.classList.add('active');
        }
      }, true);
    }
  };

  window.KyanosAuth = KyanosAuth;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => KyanosAuth.init());
  } else {
    KyanosAuth.init();
  }
})();
