// მოდული 4: ჰუდის ინტერაქტიული დაფა (ქსოვილი + ტექნიკური ესკიზი + კონფიგურაცია + ლოგო + ნიმუში)

import { GARMENT_COLORS, analyzeLogoFile } from './logo-analyzer.js';

const HOODIE_FABRICS = [
  {
    id: 'three-thread',
    name: 'სამძაფიანი ფუტერი',
    desc: 'მკვრივი 320–350 გ/მ², ინარჩუნებს ფორმას',
    priceDelta: 6,
    badge: 'პრემიუმ სიმკვრივე'
  },
  {
    id: 'fleece-lined',
    name: 'ბამბაზიის შიდა ფენით',
    desc: 'რბილი დათბუნებული შიდა მხარე (ნაჩოსი)',
    priceDelta: 8,
    badge: 'თბილი შიდა ფენა'
  },
  {
    id: 'supreme-standard',
    name: 'სუპრემე სტანდარტული',
    desc: 'მსუბუქი, სუნთქვადი 240–260 გ/მ²',
    priceDelta: 0,
    badge: 'საბაზისო ფასი'
  }
];

export function mountHoodieBoard(containerId = 'hoodie-board-module', options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const state = {
    fabricId: 'three-thread', // 'three-thread' | 'fleece-lined' | 'supreme-standard'
    colorId: 'black',
    sleeve: 'long', // 'long' | 'short'
    cuff: 'ribbed', // 'ribbed' | 'plain'
    pocket: 'kangaroo', // 'kangaroo' | 'sides' | 'none'
    zipper: 'none', // 'none' | 'full-zip' | 'half-zip'
    logo: null,
    uploadError: ''
  };

  function getColorObj() {
    return GARMENT_COLORS.find((c) => c.id === state.colorId) || GARMENT_COLORS[1];
  }

  function getFabricObj() {
    return HOODIE_FABRICS.find((f) => f.id === state.fabricId) || HOODIE_FABRICS[0];
  }

  function getSleeveDelta() {
    return state.sleeve === 'short' ? -3 : 0;
  }

  function syncStateToApp() {
    const color = getColorObj();
    const fabric = getFabricObj();
    if (typeof options.onChange === 'function') {
      options.onChange({
        productType: 'hoodie',
        fabricName: fabric.name,
        fabricDelta: fabric.priceDelta,
        colorName: color.name,
        sleeve: state.sleeve,
        sleeveDelta: getSleeveDelta(),
        cuff: state.cuff,
        pocket: state.pocket,
        zipper: state.zipper,
        logo: state.logo
      });
    }
  }

  function renderSketchSvg(color, fabric) {
    const isLong = state.sleeve === 'long';
    const hasRibCuff = state.cuff === 'ribbed';
    const detailStroke = color.id === 'black' ? '#94a3b8' : '#1e293b';

    const leftSleevePath = isLong
      ? 'M 105 96 L 58 220 L 86 229 L 126 128 Z'
      : 'M 105 96 L 64 148 L 89 162 L 126 124 Z';

    const rightSleevePath = isLong
      ? 'M 255 96 L 302 220 L 274 229 L 234 128 Z'
      : 'M 255 96 L 296 148 L 271 162 L 234 124 Z';

    const leftCuffHtml = hasRibCuff
      ? isLong
        ? `<line x1="60" y1="215" x2="87" y2="224" stroke="${detailStroke}" stroke-width="5" />`
        : `<line x1="65" y1="145" x2="90" y2="159" stroke="${detailStroke}" stroke-width="4" />`
      : '';

    const rightCuffHtml = hasRibCuff
      ? isLong
        ? `<line x1="300" y1="215" x2="273" y2="224" stroke="${detailStroke}" stroke-width="5" />`
        : `<line x1="295" y1="145" x2="270" y2="159" stroke="${detailStroke}" stroke-width="4" />`
      : '';

    // ელვა შესაკრავის ვარიანტები
    let zipperHtml = '';
    if (state.zipper === 'full-zip') {
      zipperHtml = `
        <line x1="180" y1="92" x2="180" y2="250" stroke="${detailStroke}" stroke-width="2.4" />
        <line x1="177" y1="94" x2="177" y2="248" stroke="${detailStroke}" stroke-width="0.9" stroke-dasharray="2 2" />
        <line x1="183" y1="94" x2="183" y2="248" stroke="${detailStroke}" stroke-width="0.9" stroke-dasharray="2 2" />
        <rect x="176.5" y="116" width="7" height="10" rx="2" fill="#e2e8f0" stroke="${detailStroke}" stroke-width="1.4" />
      `;
    } else if (state.zipper === 'half-zip') {
      zipperHtml = `
        <line x1="180" y1="92" x2="180" y2="148" stroke="${detailStroke}" stroke-width="2.4" />
        <rect x="176.5" y="142" width="7" height="10" rx="2" fill="#e2e8f0" stroke="${detailStroke}" stroke-width="1.4" />
      `;
    }

    // ჯიბეების ვარიანტები
    let pocketHtml = '';
    if (state.pocket === 'kangaroo') {
      pocketHtml =
        state.zipper === 'full-zip'
          ? `
            <path d="M 138 188 L 175 188 L 175 236 L 130 236 L 130 206 Z" fill="none" stroke="${detailStroke}" stroke-width="1.6" />
            <path d="M 222 188 L 185 188 L 185 236 L 230 236 L 230 206 Z" fill="none" stroke="${detailStroke}" stroke-width="1.6" />
          `
          : `
            <path d="M 142 186 L 218 186 L 228 206 L 228 236 L 132 236 L 132 206 Z" fill="none" stroke="${detailStroke}" stroke-width="1.6" />
          `;
    } else if (state.pocket === 'sides') {
      pocketHtml = `
        <path d="M 122 184 L 142 204 L 122 226" fill="none" stroke="${detailStroke}" stroke-width="1.7" />
        <path d="M 238 184 L 218 204 L 238 226" fill="none" stroke="${detailStroke}" stroke-width="1.7" />
      `;
    }

    // ქსოვილის შიდა ფენის ვიზუალური მინიშნება კაპიუშონის შიგნით
    const hoodInnerFill =
      fabric.id === 'fleece-lined'
        ? '#f1f5f9'
        : fabric.id === 'three-thread'
        ? '#cbd5e1'
        : color.hex;

    const logoPreviewHtml = state.logo
      ? `<image href="${state.logo.dataUrl}" x="196" y="132" width="32" height="24" preserveAspectRatio="xMidYMid meet" />`
      : '';

    return `
      <svg viewBox="0 0 640 285" role="img" aria-label="ჰუდის ტექნიკური ესკიზი წინა და უკანა ხედით">
        <!-- მომავალში რეალური ფოტოების ჩასანაცვლებლად შეგიძლიათ გამოიყენოთ <image> ელემენტები -->
        <text x="180" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">წინა ხედი (FRONT)</text>
        <text x="485" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">უკანა ხედი (BACK)</text>

        <!-- FRONT VIEW -->
        <g id="hoodie-front">
          <path d="${leftSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <path d="${rightSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          ${leftCuffHtml}
          ${rightCuffHtml}
          <path d="M 126 82 L 152 76 L 208 76 L 234 82 L 238 250 L 122 250 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <!-- კაპიუშონი -->
          <path d="M 148 78 Q 146 36 180 34 Q 214 36 212 78 Q 180 96 148 78 Z" fill="${hoodInnerFill}" stroke="${detailStroke}" stroke-width="1.8" />
          <path d="M 148 78 Q 180 98 212 78" fill="none" stroke="${detailStroke}" stroke-width="2" />
          <!-- თასმები -->
          <line x1="168" y1="88" x2="168" y2="118" stroke="${detailStroke}" stroke-width="1.6" />
          <line x1="192" y1="88" x2="192" y2="118" stroke="${detailStroke}" stroke-width="1.6" />
          ${zipperHtml}
          ${pocketHtml}
          ${logoPreviewHtml}
          <!-- ქვედა რეზინი / მანჟეტი -->
          <line x1="122" y1="238" x2="238" y2="238" stroke="${detailStroke}" stroke-width="1.5" />
        </g>

        <!-- BACK VIEW -->
        <g id="hoodie-back" transform="translate(305, 0)">
          <path d="${leftSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <path d="${rightSleevePath}" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          ${leftCuffHtml}
          ${rightCuffHtml}
          <path d="M 126 82 L 152 76 L 208 76 L 234 82 L 238 250 L 122 250 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="2" stroke-linejoin="round" />
          <!-- უკანა კაპიუშონი -->
          <path d="M 144 80 Q 140 32 180 30 Q 220 32 216 80 Q 180 106 144 80 Z" fill="${color.hex}" stroke="${detailStroke}" stroke-width="1.9" />
          <line x1="180" y1="30" x2="180" y2="95" stroke="${detailStroke}" stroke-width="1.2" stroke-dasharray="3 2" />
          <line x1="122" y1="238" x2="238" y2="238" stroke="${detailStroke}" stroke-width="1.5" />
        </g>
      </svg>
    `;
  }

  function render() {
    const color = getColorObj();
    const fabric = getFabricObj();

    container.innerHTML = `
      <div class="section-head">
        <span class="section-tag">მოდული 02 • ჰუდები და სპორტული ზედები</span>
        <h2>ჰუდის ინტერაქტიული დაფა</h2>
        <p>აირჩიეთ ქსოვილის ტიპი (სამძაფიანი, ბამბაზიის შიდა ფენით, სუპრემე), მკლავი, მანჟეტები, ჯიბეები, ელვა და ლოგო.</p>
      </div>

      <div class="board-grid">
        <!-- ესკიზის დაფა -->
        <div class="card">
          <div class="sketch-stage">
            <div class="sketch-meta">
              <span><strong>ქსოვილი:</strong> ${fabric.name}</span>
              <span><strong>ფერი:</strong> ${color.name}</span>
              <span><strong>ჯიბე:</strong> ${
                state.pocket === 'kangaroo'
                  ? 'წინა ჯიბით'
                  : state.pocket === 'sides'
                  ? 'გვერდითა ჯიბეებით'
                  : 'უჯიბო'
              }</span>
            </div>
            <div class="sketch-svg-wrap">
              ${renderSketchSvg(color, fabric)}
            </div>
          </div>

          <div style="margin-top: 16px;">
            <button type="button" class="btn btn-sample" id="hoodie-sample-btn">
              მოითხოვე ნიმუში — 30 ₾ (ჰუდი • ${fabric.name} • ${color.name})
            </button>
          </div>
        </div>

        <!-- მართვის პანელი -->
        <div class="card">
          <div class="control-group">
            <div class="control-label">
              <span>1. ქსოვილის ტიპი</span>
              <span class="hint">${fabric.badge}</span>
            </div>
            <div class="pill-grid">
              ${HOODIE_FABRICS.map(
                (f) => `
                  <button
                    type="button"
                    class="pill-btn ${f.id === state.fabricId ? 'active' : ''}"
                    data-hoodie-fabric="${f.id}"
                  >
                    ${f.name}
                    <small>${f.desc}</small>
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="control-group">
            <div class="control-label">
              <span>2. ქსოვილის ფერი</span>
              <span class="hint">${color.name}</span>
            </div>
            <div class="color-grid">
              ${GARMENT_COLORS.map(
                (c) => `
                  <button
                    type="button"
                    class="color-swatch ${c.id === state.colorId ? 'active' : ''}"
                    data-hoodie-color="${c.id}"
                    title="${c.name}"
                    aria-label="${c.name}"
                    style="background:${c.hex};"
                  ></button>
                `
              ).join('')}
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>3. მკლავის სიგრძე</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.sleeve === 'long' ? 'active' : ''}" data-hoodie-sleeve="long">
                გრძელი მკლავი
                <small>სტანდარტული ჰუდი</small>
              </button>
              <button type="button" class="pill-btn ${state.sleeve === 'short' ? 'active' : ''}" data-hoodie-sleeve="short">
                მოკლე მკლავი
                <small>-3 ₾ ერთეულზე</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>4. მანჟეტები</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.cuff === 'ribbed' ? 'active' : ''}" data-hoodie-cuff="ribbed">
                მანჟეტებზე
                <small>რიბანა რეზინით</small>
              </button>
              <button type="button" class="pill-btn ${state.cuff === 'plain' ? 'active' : ''}" data-hoodie-cuff="plain">
                უმანჟეტოდ
                <small>თავისუფალი ბოლო</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>5. ჯიბეების კონსტრუქცია</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.pocket === 'kangaroo' ? 'active' : ''}" data-hoodie-pocket="kangaroo">
                წინა ჯიბით
                <small>კენგურუ ჯიბე</small>
              </button>
              <button type="button" class="pill-btn ${state.pocket === 'sides' ? 'active' : ''}" data-hoodie-pocket="sides">
                გვერდითა ჯიბეებით
                <small>ნაკერში ჩასმული</small>
              </button>
              <button type="button" class="pill-btn ${state.pocket === 'none' ? 'active' : ''}" data-hoodie-pocket="none">
                ჯიბის გარეშე
                <small>მინიმალისტური</small>
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label"><span>6. ელვა შესაკრავი</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.zipper === 'none' ? 'active' : ''}" data-hoodie-zipper="none">
                ელვის გარეშე
                <small>კლასიკური გადასაცმელი</small>
              </button>
              <button type="button" class="pill-btn ${state.zipper === 'full-zip' ? 'active' : ''}" data-hoodie-zipper="full-zip">
                მთლიანი ელვით
                <small>წინა მხარეს ბოლომდე</small>
              </button>
              <button type="button" class="pill-btn ${state.zipper === 'half-zip' ? 'active' : ''}" data-hoodie-zipper="half-zip">
                ნახევარელვით
                <small>მკერდს ზემოთ კისერთან</small>
              </button>
            </div>
          </div>

          <div class="control-group" style="margin-bottom: 0;">
            <div class="control-label">
              <span>7. ლოგოს ატვირთვა და ბრენდირება</span>
              <span class="hint">${state.logo ? 'ლოგო ატვირთულია' : 'ფასი ჩნდება ატვირთვისას'}</span>
            </div>
            <div class="upload-box">
              <div class="upload-row">
                <input type="file" id="hoodie-logo-input" accept="image/*" />
                ${
                  state.logo
                    ? `<button type="button" class="btn btn-outline btn-sm" id="hoodie-clear-logo">წაშლა</button>`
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
    container.querySelectorAll('[data-hoodie-fabric]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fabricId = btn.dataset.hoodieFabric;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-hoodie-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.colorId = btn.dataset.hoodieColor;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-hoodie-sleeve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sleeve = btn.dataset.hoodieSleeve;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-hoodie-cuff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cuff = btn.dataset.hoodieCuff;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-hoodie-pocket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pocket = btn.dataset.hoodiePocket;
        syncStateToApp();
        render();
      });
    });

    container.querySelectorAll('[data-hoodie-zipper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.zipper = btn.dataset.hoodieZipper;
        syncStateToApp();
        render();
      });
    });

    const fileInput = container.querySelector('#hoodie-logo-input');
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

    const clearBtn = container.querySelector('#hoodie-clear-logo');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.logo = null;
        state.uploadError = '';
        syncStateToApp();
        render();
      });
    }

    const sampleBtn = container.querySelector('#hoodie-sample-btn');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        const color = getColorObj();
        const fabric = getFabricObj();
        if (typeof options.onRequestSample === 'function') {
          options.onRequestSample({
            productType: 'hoodie',
            label: `ნიმუში — ჰუდი (${fabric.name}, ${color.name})`,
            price: 30
          });
        }
      });
    }
  }

  syncStateToApp();
  render();
}
