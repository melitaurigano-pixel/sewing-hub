// მოდული 3: პოლოს ინტერაქტიული დაფა (ტექნიკური ესკიზი + კონფიგურაცია + ლოგო + ნიმუში)

import { GARMENT_COLORS, analyzeLogoFile } from './logo-analyzer.js';

export function mountPoloBoard(containerId = 'polo-board-module', options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const state = {
    colorId: 'electric-blue',
    sleeve: 'short', // 'short' | 'long'
    cuff: 'ribbed', // 'ribbed' | 'plain'
    pocket: 'none', // 'none' | 'chest' | 'sides'
    closure: 'buttons', // 'buttons' | 'half-zip'
    logo: null, // { dataUrl, colorCount, tierLabel, unitPrice }
    uploadError: ''
  };

  function getColorObj() {
    return GARMENT_COLORS.find((c) => c.id === state.colorId) || GARMENT_COLORS[3];
  }

  function getSleevePriceDelta() {
    return state.sleeve === 'long' ? 4 : 0;
  }

  function syncStateToApp() {
    const color = getColorObj();
    if (typeof options.onChange === 'function') {
      options.onChange({
        productType: 'polo',
        colorName: color.name,
        sleeve: state.sleeve,
        sleeveDelta: getSleevePriceDelta(),
        cuff: state.cuff,
        pocket: state.pocket,
        closure: state.closure,
        logo: state.logo
      });
    }
  }

  function renderSketchSvg(color) {
    const isLong = state.sleeve === 'long';
    const hasRibCuff = state.cuff === 'ribbed';
    const hasChestPocket = state.pocket === 'chest';
    const hasSidePockets = state.pocket === 'sides';
    const isHalfZip = state.closure === 'half-zip';
    const detailStroke = color.id === 'black' ? '#94a3b8' : '#1e293b';

    const leftSleevePath = isLong
      ? 'M 105 95 L 62 215 L 88 224 L 126 126 Z'
      : 'M 105 95 L 66 142 L 90 156 L 126 122 Z';

    const rightSleevePath = isLong
      ? 'M 255 95 L 298 215 L 272 224 L 234 126 Z'
      : 'M 255 95 L 294 142 L 270 156 L 234 122 Z';

    const leftCuffHtml = hasRibCuff
      ? isLong
        ? `<line x1="63" y1="211" x2="89" y2="220" stroke="${detailStroke}" stroke-width="4" />`
        : `<line x1="67" y1="139" x2="91" y2="153" stroke="${detailStroke}" stroke-width="3.5" />`
      : '';

    const rightCuffHtml = hasRibCuff
      ? isLong
        ? `<line x1="297" y1="211" x2="271" y2="220" stroke="${detailStroke}" stroke-width="4" />`
        : `<line x1="293" y1="139" x2="269" y2="153" stroke="${detailStroke}" stroke-width="3.5" />`
      : '';

    const closureHtml = isHalfZip
      ? `
        <line x1="180" y1="92" x2="180" y2="142" stroke="${detailStroke}" stroke-width="2.2" />
        <rect x="176.5" y="136" width="7" height="10" rx="2" fill="#e2e8f0" stroke="${detailStroke}" stroke-width="1.5" />
      `
      : `
        <line x1="180" y1="92" x2="180" y2="138" stroke="${detailStroke}" stroke-width="1.4" stroke-dasharray="3 2" />
        <circle cx="180" cy="108" r="2.6" fill="#ffffff" stroke="${detailStroke}" stroke-width="1.4" />
        <circle cx="180" cy="123" r="2.6" fill="#ffffff" stroke="${detailStroke}" stroke-width="1.4" />
      `;

    const pocketHtml = `
      ${
        hasChestPocket
          ? `<rect x="196" y="132" width="28" height="32" rx="2" fill="none" stroke="${detailStroke}" stroke-width="1.5" />
             <line x1="196" y1="138" x2="224" y2="138" stroke="${detailStroke}" stroke-width="1.4" />`
          : ''
      }
      ${
        hasSidePockets
          ? `<path d="M 122 188 L 142 206 L 122 224" fill="none" stroke="${detailStroke}" stroke-width="1.5" />
             <path d="M 238 188 L 218 206 L 238 224" fill="none" stroke="${detailStroke}" stroke-width="1.5" />`
          : ''
      }
    `;

    // ლოგო თავსდება მარცხენა მკერდზე (ან მარჯვენაზე, თუ მკერდის ჯიბეა არჩეული)
    const logoX = hasChestPocket ? 142 : 198;
    const logoY = 136;
    const logoPreviewHtml = state.logo
      ? `<image href="${state.logo.dataUrl}" x="${logoX}" y="${logoY}" width="32" height="24" preserveAspectRatio="xMidYMid meet" />`
      : '';

    return `
      <svg viewBox="0 0 640 280" role="img" aria-label="პოლოს ტექნიკური ესკიზი წინა და უკანა ხედით">
        <!-- მომავალში ფოტოების ჩასანაცვლებლად შეგიძლიათ გამოიყენოთ <image> ელემენტები -->
        <text x="180" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">წინა ხედი (FRONT)</text>
        <text x="485" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">უკანა ხედი (BACK)</text>

        <!-- FRONT VIEW -->
        <g id="polo-front">
          <path d="M ${leftSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <path d="M ${rightSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          ${leftCuffHtml}
          ${rightCuffHtml}
          <path d="M 126 80 L 154 74 Q 180 86 206 74 L 234 80 L 238 248 L 122 248 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <!-- საყელო -->
          <path d="M 152 74 L 146 94 L 180 100 L 214 94 L 208 74 Q 180 86 152 74 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="1.8" stroke-linejoin="round" />
          ${closureHtml}
          ${pocketHtml}
          ${logoPreviewHtml}
          <!-- ქვედა ნაკერი -->
          <line x1="122" y1="242" x2="238" y2="242" stroke="${detailStroke}" stroke-width="1.2" stroke-dasharray="4 3" />
        </g>

        <!-- BACK VIEW -->
        <g id="polo-back" transform="translate(305, 0)">
          <path d="M ${leftSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <path d="M ${rightSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          ${leftCuffHtml}
          ${rightCuffHtml}
          <path d="M 126 80 L 154 74 Q 180 82 206 74 L 234 80 L 238 248 L 122 248 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <!-- უკანა საყელო და კისრის ლენტა -->
          <path d="M 152 74 Q 180 86 208 74 L 212 88 Q 180 96 148 88 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="1.6" />
          <line x1="158" y1="88" x2="202" y2="88" stroke="${detailStroke}" stroke-width="1.5" />
          <line x1="122" y1="242" x2="238" y2="242" stroke="${detailStroke}" stroke-width="1.2" stroke-dasharray="4 3" />
        </g>
      </svg>
    `;
  }

  function render() {
    const color = getColorObj();
    const sleeveDelta = getSleevePriceDelta();

    container.innerHTML = `
      <div class="section-head">
        <span class="section-tag">მოდული 01 • პოლო მაისურები</span>
        <h2>პოლოს ინტერაქტიული დაფა</h2>
        <p>შეარჩიეთ ფერი, მკლავის სიგრძე, მანჟეტები, ჯიბეები, შესაკრავი და ატვირთეთ ლოგო.</p>
      </div>

      <div class="board-grid">
        <!-- ესკიზის დაფა -->
        <div class="card">
          <div class="sketch-stage">
            <div class="sketch-meta">
              <span><strong>ფერი:</strong> ${color.name}</span>
              <span><strong>მკლავი:</strong> ${state.sleeve === 'long' ? 'გრძელი (+4 ₾)' : 'მოკლე (სტანდარტი)'}</span>
              <span><strong>შესაკრავი:</strong> ${state.closure === 'half-zip' ? 'ნახევარელვა' : 'ღილები'}</span>
            </div>
            <div class="sketch-svg-wrap">
              ${renderSketchSvg(color)}
            </div>
          </div>

          <div style="margin-top: 16px;">
            <button type="button" class="btn btn-sample" id="polo-sample-btn">
              მოითხოვე ნიმუში — 30 ₾ (პოლო • ${color.name})
            </button>
          </div>
        </div>

        <!-- მართვის პანელი -->
        <div class="card">
          <div class="control-group">
            <div class="control-label">
              <span>1. ქსოვილის ფერი</span>
              <span class="hint">${color.name}</span>
            </div>
            <div class="color-grid">
              ${GARMENT_COLORS.map(
                (c) => `
                  <button
                    type="button"
                    class="color-swatch ${c.id === state.colorId ? 'active' : ''}"
                    data-polo-color="${c.id}"
                    title="${c.name}"
                    aria-label="${c.name}"
                    style="background:${c.hex};"
                  ></button>
                `
              ).join('')}
            </div>
          </div>

          <div class="control-group">
            <div class="control-label">
              <span>2. მკლავის სიგრძე</span>
              <span class="hint">${sleeveDelta > 0 ? `+${sleeveDelta} ₾ ერთეულზე` : 'საბაზისო ფასი'}</span>
            </div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.sleeve === 'short' ? 'active' : ''}" data-polo-sleeve="short">
                მოკლე მკლავი
                <small>საბაზისო ფასი</small>
              </button>
              <button type="button" class="pill-btn ${state.sleeve === 'long' ? 'active' : ''}" data-polo-sleeve="long">
                გრძელი მკლავი
                <small>+4 ₾ ერთეულზე</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>3. მანჟეტები</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.cuff === 'ribbed' ? 'active' : ''}" data-polo-cuff="ribbed">
                მანჟეტებზე
                <small>ელასტიური რეზინი</small>
              </button>
              <button type="button" class="pill-btn ${state.cuff === 'plain' ? 'active' : ''}" data-polo-cuff="plain">
                უმანჟეტოდ
                <small>სწორი დამუშავება</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>4. ჯიბეები</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.pocket === 'none' ? 'active' : ''}" data-polo-pocket="none">
                ჯიბის გარეშე
                <small>სუფთა კონტური</small>
              </button>
              <button type="button" class="pill-btn ${state.pocket === 'chest' ? 'active' : ''}" data-polo-pocket="chest">
                მკერდის ჯიბით
                <small>ფუნქციური ჯიბე</small>
              </button>
              <button type="button" class="pill-btn ${state.pocket === 'sides' ? 'active' : ''}" data-polo-pocket="sides">
                გვერდითა ჯიბეებით
                <small>ორი გვერდითი ჯიბე</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>5. კისრის შესაკრავი</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.closure === 'buttons' ? 'active' : ''}" data-polo-closure="buttons">
                ღილებით
                <small>კლასიკური პლანკა</small>
              </button>
              <button type="button" class="pill-btn ${state.closure === 'half-zip' ? 'active' : ''}" data-polo-closure="half-zip">
                ნახევარელვით
                <small>ელვა კისერთან</small>
              </button>
            </div>
          </div>

          <div class="control-group" style="margin-bottom: 0;">
            <div class="control-label">
              <span>6. ლოგოს ატვირთვა და ბრენდირება</span>
              <span class="hint">${state.logo ? 'ლოგო ატვირთულია' : 'ფასი ჩნდება ატვირთვისას'}</span>
            </div>
            <div class="upload-box">
              <div class="upload-row">
                <input type="file" id="polo-logo-input" accept="image/*" />
                ${
                  state.logo
                    ? `<button type="button" class="btn btn-outline btn-sm" id="polo-clear-logo">წაშლა</button>`
                    : ''
                }
              </div>
              ${state.uploadError ? `<div style="color:#dc2626;font-size:0.84rem;">${state.uploadError}</div>` : ''}
              ${
                state.logo
                  ? `<div class="branding-result">${state.logo.tierLabel}</div>`
                  : ''
              }
            </div>
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-polo-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.colorId = btn.dataset.poloColor;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-polo-sleeve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sleeve = btn.dataset.poloSleeve;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-polo-cuff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cuff = btn.dataset.poloCuff;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-polo-pocket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pocket = btn.dataset.poloPocket;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-polo-closure]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.closure = btn.dataset.poloClosure;
        syncStateToApp();
        render();
      });
    });

    const fileInput = container.querySelector('#polo-logo-input');
    if (fileInput) {
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        state.uploadError = '';
        try {
          const analyzed = await analyzeLogoFile(file);
          state.logo = analyzed;
          syncStateToApp();
          render();
        } catch (err) {
          state.uploadError = err.message;
          render();
        }
      });
    }

    const clearBtn = container.querySelector('#polo-clear-logo');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.logo = null;
        state.uploadError = '';
        syncStateToApp();
        render();
      });
    }

    const sampleBtn = container.querySelector('#polo-sample-btn');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        const color = getColorObj();
        if (typeof options.onRequestSample === 'function') {
          options.onRequestSample({
            productType: 'polo',
            label: `ნიმუში — პოლო (${color.name}, ${state.sleeve === 'long' ? 'გრძელი მკლავი' : 'მოკლე მკლავი'})`,
            price: 30
          });
        }
      });
    }
  }

  syncStateToApp();
  render();
}
