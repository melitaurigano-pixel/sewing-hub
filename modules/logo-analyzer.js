// მოდული 2: საერთო ფერების პალიტრა + ლოგოს ატვირთვა და ფერების ავტომატური ანალიზი

export const GARMENT_COLORS = [
  { id: 'white', name: 'თეთრი', hex: '#ffffff', stroke: '#94a3b8' },
  { id: 'black', name: 'შავი', hex: '#111827', stroke: '#374151' },
  { id: 'red', name: 'წითელი', hex: '#dc2626', stroke: '#991b1b' },
  { id: 'electric-blue', name: 'ელექტრიკი ლურჯი', hex: '#2563eb', stroke: '#1d4ed8' },
  { id: 'navy', name: 'მუქი ლურჯი', hex: '#1e3a8a', stroke: '#172554' },
  { id: 'yellow', name: 'ყვითელი', hex: '#eab308', stroke: '#a16207' },
  { id: 'green', name: 'მწვანე', hex: '#16a34a', stroke: '#15803d' },
  { id: 'dark-gray', name: 'მუქი ნაცრისფერი', hex: '#475569', stroke: '#334155' },
  { id: 'light-gray', name: 'ღია ნაცრისფერი', hex: '#cbd5e1', stroke: '#94a3b8' },
  { id: 'lime', name: 'სალათისფერი', hex: '#84cc16', stroke: '#4d7c0f' },
  { id: 'pink', name: 'ვარდისფერი', hex: '#f472b6', stroke: '#be185d' }
];

/**
 * აანალიზებს ატვირთულ სურათს (Canvas-ის საშუალებით) და ითვლის დომინანტური ფერების რაოდენობას.
 * აბრუნებს: { dataUrl, colorCount, tierLabel, unitPrice, isMultiColor }
 */
export function analyzeLogoFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('გთხოვთ ატვირთოთ სურათის ფორმატი (PNG, JPG, SVG, WEBP).'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const img = new Image();

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const sampleSize = 64;
          canvas.width = sampleSize;
          canvas.height = sampleSize;
          ctx.drawImage(img, 0, 0, sampleSize, sampleSize);

          const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);
          const colorBuckets = new Map();

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];

            // გამჭვირვალე პიქსელების გამოტოვება
            if (a < 128) continue;

            // ფერების დაჯგუფება ახლო ტონალობების მიხედვით (კვანტიზაცია)
            const qr = Math.round(r / 48) * 48;
            const qg = Math.round(g / 48) * 48;
            const qb = Math.round(b / 48) * 48;
            const key = `${qr},${qg},${qb}`;

            colorBuckets.set(key, (colorBuckets.get(key) || 0) + 1);
          }

          // ვფილტრავთ უმნიშვნელო პიქსელურ ხმაურს (მინიმუმ 1.5% წილი)
          const totalOpaque = Array.from(colorBuckets.values()).reduce((sum, c) => sum + c, 0) || 1;
          let significantColors = 0;

          colorBuckets.forEach((count) => {
            if (count / totalOpaque >= 0.015) {
              significantColors += 1;
            }
          });

          const colorCount = Math.max(1, significantColors);
          const isMultiColor = colorCount >= 3;

          resolve({
            dataUrl,
            colorCount,
            isMultiColor,
            unitPrice: isMultiColor ? 10 : 3,
            tierLabel: isMultiColor
              ? `3 და მეტი ფერიანი ლოგო (${colorCount} ფერი) — 10 ₾-დან`
              : `1–2 ფერიანი ქარგვა/პრინტი (${colorCount} ფერი) — 3 ₾-დან`
          });
        } catch (err) {
          // თუ სურათის წაკითხვა ვერ მოხერხდა, სტანდარტულად ვაბრუნებთ 1-2 ფერიან ტარიფს
          resolve({
            dataUrl,
            colorCount: 1,
            isMultiColor: false,
            unitPrice: 3,
            tierLabel: '1–2 ფერიანი ქარგვა/პრინტი — 3 ₾-დან'
          });
        }
      };

      img.onerror = () => reject(new Error('სურათის ჩატვირთვა ვერ მოხერხდა.'));
      img.src = dataUrl;
    };

    reader.onerror = () => reject(new Error('ფაილის წაკითხვა ვერ მოხერხდა.'));
    reader.readAsDataURL(file);
  });
}
