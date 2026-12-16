// მოდული 1: კომპანიების ლოგოების უწყვეტი მორბენალი სტრიქონი
// მომავალში რეალური ლოგოების ფაილების ჩასასმელად შეგიძლიათ imgUrl ველში მიუთითოთ სურათის გზა (მაგ. './assets/logos/artpharma.png')

const CLIENT_LOGOS = [
  { name: 'Artpharma', code: 'AP', color: '#0284c7', imgUrl: '' },
  { name: 'Radisson Blu', code: 'RD', color: '#1e3a8a', imgUrl: '' },
  { name: 'TBC Bank', code: 'TBC', color: '#0ea5e9', imgUrl: '' },
  { name: 'PSP Pharmacy', code: 'PSP', color: '#1d4ed8', imgUrl: '' },
  { name: 'Tegeta Motors', code: 'TG', color: '#0f172a', imgUrl: '' },
  { name: "Domino's Pizza", code: 'DP', color: '#dc2626', imgUrl: '' },
  { name: 'Lopota', code: 'LP', color: '#0d9488', imgUrl: '' },
  { name: 'Hualing Group', code: 'HL', color: '#b45309', imgUrl: '' },
  { name: 'Ambassadori', code: 'AM', color: '#334155', imgUrl: '' },
  { name: 'New Gudauri Rooms', code: 'NG', color: '#4f46e5', imgUrl: '' },
  { name: 'GeoGlass', code: 'GG', color: '#0369a1', imgUrl: '' },
  { name: 'RED-CO', code: 'RC', color: '#b91c1c', imgUrl: '' },
  { name: 'ცესკო', code: 'CEC', color: '#15803d', imgUrl: '' },
  { name: '112', code: '112', color: '#ea580c', imgUrl: '' },
  { name: 'თბილისის მერია', code: 'TBS', color: '#2563eb', imgUrl: '' },
  { name: 'ელვისი', code: 'EL', color: '#db2777', imgUrl: '' },
  { name: 'Europroduct', code: 'EP', color: '#16a34a', imgUrl: '' },
  { name: 'ნიკორა', code: 'NK', color: '#ca8a04', imgUrl: '' },
  { name: 'SPAR', code: 'SP', color: '#059669', imgUrl: '' },
  { name: 'Wendy’s / ვენდისი', code: 'WN', color: '#e11d48', imgUrl: '' },
  { name: 'კალათბურთის ფედერაცია', code: 'GBF', color: '#ea580c', imgUrl: '' },
  { name: 'ოლიმპიური კომიტეტი', code: 'NOC', color: '#0284c7', imgUrl: '' },
  { name: 'სანდომი', code: 'SD', color: '#be123c', imgUrl: '' },
  { name: 'დომუსი', code: 'DM', color: '#1e293b', imgUrl: '' },
  { name: 'მედ 11', code: 'M11', color: '#0891b2', imgUrl: '' },
  { name: 'სუპერმაქსი', code: 'SM', color: '#65a30d', imgUrl: '' },
  { name: 'ზოდი', code: 'ZD', color: '#7c3aed', imgUrl: '' },
  { name: 'Campa', code: 'CM', color: '#047857', imgUrl: '' },
  { name: 'ბარამბო', code: 'BR', color: '#991b1b', imgUrl: '' },
  { name: 'TSU', code: 'TSU', color: '#1d4ed8', imgUrl: '' },
  { name: 'eu2020.de', code: 'EU', color: '#2563eb', imgUrl: '' },
  { name: 'თიმბო', code: 'TB', color: '#ca8a04', imgUrl: '' },
  { name: 'ავერსი', code: 'AV', color: '#0d9488', imgUrl: '' },
  { name: 'Grand Electronics', code: 'GE', color: '#111827', imgUrl: '' },
  { name: 'WasteMagic', code: 'WM', color: '#16a34a', imgUrl: '' }
];

function renderLogoItem(item) {
  const visual = item.imgUrl
    ? `<img src="${item.imgUrl}" alt="${item.name}" style="height:24px;width:auto;object-fit:contain;" />`
    : `<span class="marquee-logo-badge" style="background:${item.color}">${item.code}</span>`;

  return `
    <div class="marquee-logo">
      ${visual}
      <span>${item.name}</span>
    </div>
  `;
}

export function mountLogoMarquee(containerId = 'marquee-module') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const itemsHtml = CLIENT_LOGOS.map(renderLogoItem).join('');

  container.innerHTML = `
    <div class="marquee-wrapper">
      <div class="marquee-track">
        <div class="marquee-group">${itemsHtml}</div>
        <div class="marquee-group" aria-hidden="true">${itemsHtml}</div>
      </div>
    </div>
  `;
}
