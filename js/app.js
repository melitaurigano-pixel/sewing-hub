// მთავარი გამაერთიანებელი ფაილი (App Entry Point)

import { mountLogoMarquee } from '../modules/logo-marquee.js';
import { mountPoloBoard } from '../modules/polo-board.js';
import { mountHoodieBoard } from '../modules/hoodie-board.js';
import { mountCalculatorOrder } from '../modules/calculator-order.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. ლოგოების მორბენალი სტრიქონი
  mountLogoMarquee('marquee-module');

  // 2. კალკულატორისა და შეკვეთის მოდული
  const orderApi = mountCalculatorOrder('calculator-order-module');

  // 3. პოლოს ინტერაქტიული დაფა
  mountPoloBoard('polo-board-module', {
    onChange(poloCfg) {
      orderApi?.updatePoloConfig(poloCfg);
    },
    onRequestSample(sampleData) {
      orderApi?.triggerSampleOrder(sampleData);
    }
  });

  // 4. ჰუდის ინტერაქტიული დაფა
  mountHoodieBoard('hoodie-board-module', {
    onChange(hoodieCfg) {
      orderApi?.updateHoodieConfig(hoodieCfg);
    },
    onRequestSample(sampleData) {
      orderApi?.triggerSampleOrder(sampleData);
    }
  });
});
