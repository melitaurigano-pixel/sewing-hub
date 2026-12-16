// მოდული 5: ზომების მატრიცა (XS-XL: 30 ₾, 2XL-4XL: 42 ₾), კალკულატორი და შეკვეთის ფორმა

const SIZE_TIERS = [
  { size: 'XS', price: 30, group: 'XS–XL (30 ₾)' },
  { size: 'S', price: 30, group: 'XS–XL (30 ₾)' },
  { size: 'M', price: 30, group: 'XS–XL (30 ₾)' },
  { size: 'L', price: 30, group: 'XS–XL (30 ₾)' },
  { size: 'XL', price: 30, group: 'XS–XL (30 ₾)' },
  { size: '2XL', price: 42, group: '2XL–4XL (42 ₾)' },
  { size: '3XL', price: 42, group: '2XL–4XL (42 ₾)' },
  { size: '4XL', price: 42, group: '2XL–4XL (42 ₾)' }
];

export function mountCalculatorOrder(containerId = 'calculator-order-module') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const state = {
    activeProduct: 'polo', // 'polo' | 'hoodie'
    quantities: {
      XS: 0,
      S: 0,
      M: 5,
      L: 5,
      XL: 0,
      '2XL': 0,
      '3XL': 0,
      '4XL': 0
    },
    sampleMode: false,
    sampleLabel: '',
    poloConfig: null,
    hoodieConfig: null,
    submittedMessage: ''
  };

  function getCurrentConfig() {
    return state.activeProduct === 'hoodie' ? state.hoodieConfig : state.poloConfig;
  }

  function calculateTotals() {
    if (state.sampleMode) {
      return {
        totalUnits: 1,
        baseSubtotal: 30,
        optionsSubtotal: 0,
        brandingSubtotal: 0,
        grandTotal: 30,
        logoInfo: null
      };
    }

    const cfg = getCurrentConfig();
    let totalUnits = 0;
    let baseSubtotal = 0;

    SIZE_TIERS.forEach((item) => {
      const qty = Math.max(0, Number(state.quantities[item.size] || 0));
      totalUnits += qty;
      baseSubtotal += qty * item.price;
    });

    const sleeveDelta = cfg?.sleeveDelta || 0;
    const fabricDelta = cfg?.fabricDelta || 0;
    const optionsSubtotal = totalUnits * (sleeveDelta + fabricDelta);

    const logo = cfg?.logo || null;
    const brandingSubtotal = logo && totalUnits > 0 ? totalUnits * logo.unitPrice : 0;

    return {
      totalUnits,
      baseSubtotal,
      optionsSubtotal,
      brandingSubtotal,
      grandTotal: baseSubtotal + optionsSubtotal + brandingSubtotal,
      logoInfo: logo
    };
  }

  function render() {
    const totals = calculateTotals();
    const cfg = getCurrentConfig();

    container.innerHTML = `
      <div class="section-head">
        <span class="section-tag">მოდული 03 • ზომები, კალკულატორი და შეკვეთა</span>
        <h2>ზომების მატრიცა და ფასის კალკულატორი</h2>
        <p>ჩაწერეთ სასურველი რაოდენობა თითოეულ ზომაზე: XS–XL — 30 ₾, 2XL–4XL — 42 ₾.</p>
      </div>

      <div class="calc-grid">
        <!-- მარცხენა მხარე: ზომების ჩაწერის მატრიცა -->
        <div class="card">
          <div class="control-group">
            <div class="control-label"><span>აირჩიეთ პროდუქტი კალკულაციისთვის</span></div>
            <div class="pill-grid">
              <button type="button" class="pill-btn ${state.activeProduct === 'polo' ? 'active' : ''}" data-calc-product="polo">
                პოლო მაისური
                <small>${state.poloConfig ? `${state.poloConfig.colorName} • ${state.poloConfig.sleeve === 'long' ? 'გრძელი (+4 ₾)' : 'მოკლე'}` : 'კონფიგურაცია'}</small>
              </button>
              <button type="button" class="pill-btn ${state.activeProduct === 'hoodie' ? 'active' : ''}" data-calc-product="hoodie">
                ჰუდი
                <small>${state.hoodieConfig ? `${state.hoodieConfig.fabricName} • ${state.hoodieConfig.colorName}` : 'კონფიგურაცია'}</small>
              </button>
            </div>
          </div>

          <div class="size-table-wrap">
            <table class="size-table">
              <thead>
                <tr>
                  <th>ზომა</th>
                  <th>კატეგორია</th>
                  <th>ერთეულის ფასი</th>
                  <th>რაოდენობა</th>
                  <th>ჯამი</th>
                </tr>
              </thead>
              <tbody>
                ${SIZE_TIERS.map((item) => {
                  const qty = state.sampleMode ? 0 : Math.max(0, Number(state.quantities[item.size] || 0));
                  return `
                    <tr>
                      <td><strong>${item.size}</strong></td>
                      <td>${item.group}</td>
                      <td>${item.price} ₾</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          class="size-input"
                          data-size-input="${item.size}"
                          value="${qty}"
                          ${state.sampleMode ? 'disabled' : ''}
                        />
                      </td>
                      <td><strong>${qty * item.price} ₾</strong></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div style="margin-top: 16px; display: flex; gap: 10px; flex-wrap: wrap;">
            <button type="button" class="btn btn-sample" id="calc-sample-btn" style="flex: 1;">
              მოითხოვე ნიმუში — 30 ₾
            </button>
            ${
              state.sampleMode
                ? `<button type="button" class="btn btn-outline" id="exit-sample-btn">ზომების რეჟიმზე დაბრუნება</button>`
                : ''
            }
          </div>
        </div>

        <!-- მარჯვენა მხარე: დათვლა და შეკვეთის ფორმა -->
        <div class="card">
          <h3 style="margin-top: 0; margin-bottom: 12px;">ღირებულების შეჯამება</h3>

          ${
            state.sampleMode
              ? `<div class="branding-result" style="margin-bottom: 12px;">არჩეულია ნიმუში: ${state.sampleLabel || '30 ₾'}</div>`
              : ''
          }

          <div class="summary-line">
            <span>სულ რაოდენობა:</span>
            <strong>${totals.totalUnits} ერთეული</strong>
          </div>
          <div class="summary-line">
            <span>ზომების საბაზისო ღირებულება (XS–XL 30 ₾ / 2XL–4XL 42 ₾):</span>
            <strong>${totals.baseSubtotal} ₾</strong>
          </div>
          <div class="summary-line">
            <span>მკლავის / ქსოვილის კონფიგურაცია:</span>
            <strong>${totals.optionsSubtotal} ₾</strong>
          </div>

          ${
            totals.logoInfo
              ? `
                <div class="summary-line">
                  <span>ბრენდირება (${totals.logoInfo.colorCount} ფერი — ${totals.logoInfo.unitPrice} ₾/ერთ.):</span>
                  <strong>${totals.brandingSubtotal} ₾</strong>
                </div>
              `
              : ''
          }

          <div class="summary-total">
            <span>ჯამური ფასი:</span>
            <span>${totals.grandTotal} ₾</span>
          </div>

          <form id="order-submit-form" style="margin-top: 18px;">
            <div class="form-field">
              <label for="client-name">სახელი / კომპანია *</label>
              <input type="text" id="client-name" required placeholder="მაგ. შპს კომბინიზონა" />
            </div>
            <div class="form-field">
              <label for="client-phone">ტელეფონი ან ელ-ფოსტა *</label>
              <input type="text" id="client-phone" required placeholder="მაგ. 5XX XX XX XX" />
            </div>
            <div class="form-field">
              <label for="client-note">დამატებითი შენიშვნა / ზომების ან ლოგოს დეტალები</label>
              <textarea id="client-note" rows="2" placeholder="სასურველი ვადები, მიწოდება ან სხვა დეტალები..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">
              მოთხოვნის გაგზავნა (${totals.grandTotal} ₾)
            </button>
          </form>

          ${
            state.submittedMessage
              ? `<div class="branding-result" style="background:#ecfdf5;color:#065f46;margin-top:14px;">${state.submittedMessage}</div>`
              : ''
          }
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-calc-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeProduct = btn.dataset.calcProduct;
        state.sampleMode = false;
        render();
      });
    });

    container.querySelectorAll('[data-size-input]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const sizeKey = e.target.dataset.sizeInput;
        state.quantities[sizeKey] = Math.max(0, parseInt(e.target.value, 10) || 0);
        render();
      });
    });

    const sampleBtn = container.querySelector('#calc-sample-btn');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        const cfg = getCurrentConfig();
        state.sampleMode = true;
        state.sampleLabel = `${state.activeProduct === 'hoodie' ? 'ჰუდი' : 'პოლო'} (${cfg?.colorName || 'სტანდარტული'}) — 30 ₾`;
        render();
      });
    }

    const exitSampleBtn = container.querySelector('#exit-sample-btn');
    if (exitSampleBtn) {
      exitSampleBtn.addEventListener('click', () => {
        state.sampleMode = false;
        render();
      });
    }

    const form = container.querySelector('#order-submit-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameVal = container.querySelector('#client-name')?.value.trim();
        const totals = calculateTotals();
        state.submittedMessage = `მადლობა, ${nameVal}! თქვენი მოთხოვნა (${state.sampleMode ? 'ნიმუში — 30 ₾' : `${totals.totalUnits} ერთ., ჯამი ${totals.grandTotal} ₾`}) მიღებულია.`;
        render();
      });
    }
  }

  render();

  // გარე მოდულებთან კავშირის მეთოდები
  return {
    updatePoloConfig(cfg) {
      state.poloConfig = cfg;
      if (state.activeProduct === 'polo') render();
    },
    updateHoodieConfig(cfg) {
      state.hoodieConfig = cfg;
      if (state.activeProduct === 'hoodie') render();
    },
    triggerSampleOrder(sampleData) {
      state.activeProduct = sampleData.productType === 'hoodie' ? 'hoodie' : 'polo';
      state.sampleMode = true;
      state.sampleLabel = sampleData.label;
      state.submittedMessage = '';
      render();
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
}
