/**
 * BeautyOfBeaches — Downloadable Beach Information Guides (PDF & DOC)
 * Generates complete client-side PDF (via jsPDF) and DOC-compatible Word guides
 * including beach name, country, zone, descriptions, activities, tips, and embedded image.
 */

import { ZONES } from './destinations.js';
import { showToast } from './navigation.js';

/**
 * Loads an image with CORS into an HTML5 Canvas and returns a JPEG data URL.
 * Returns null gracefully if image cannot be exported due to offline/CORS restrictions.
 */
async function loadImageAsDataUrl(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timeout = setTimeout(() => resolve(null), 5000);

    img.onload = () => {
      clearTimeout(timeout);
      try {
        const maxW = 900;
        const scale = Math.min(1, maxW / (img.naturalWidth || maxW));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round((img.naturalWidth || 800) * scale);
        canvas.height = Math.round((img.naturalHeight || 500) * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.85),
          width: canvas.width,
          height: canvas.height
        });
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => {
      clearTimeout(timeout);
      resolve(null);
    };

    img.src = imageUrl;
  });
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadBeachAsPDF(beach) {
  const jsPDFCtor = window.jspdf && window.jspdf.jsPDF;
  if (!jsPDFCtor) {
    showToast('PDF library could not be loaded. Please check your network or try DOC export.');
    return false;
  }

  const zoneName = ZONES[beach.zone]?.name || beach.zone;
  const doc = new jsPDFCtor({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxTextWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed = 40) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  // Header Banner
  doc.setFillColor(9, 38, 56);
  doc.rect(0, 0, pageWidth, 84, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('BEAUTYOFBEACHES  |  DESTINATION TRAVEL DOSSIER', margin, 30);
  doc.setFontSize(20);
  doc.text(beach.name, margin, 56);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(`${beach.country} (${beach.region})  •  ${zoneName}  •  ${beach.category}`, margin, 73);

  y = 104;

  // Embedded Image if available
  const imgData = await loadImageAsDataUrl(beach.image);
  if (imgData && imgData.dataUrl) {
    const imgWidth = maxTextWidth;
    const imgHeight = Math.min(220, (imgData.height / imgData.width) * imgWidth);
    doc.addImage(imgData.dataUrl, 'JPEG', margin, y, imgWidth, imgHeight);
    y += imgHeight + 20;
  }

  const addSection = (heading, bodyLines) => {
    ensureSpace(55);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 139, 150);
    doc.text(heading.toUpperCase(), margin, y);
    y += 16;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(25, 38, 48);

    const lines = Array.isArray(bodyLines) ? bodyLines : doc.splitTextToSize(bodyLines, maxTextWidth);
    lines.forEach((line) => {
      ensureSpace(18);
      doc.text(line, margin, y);
      y += 15;
    });
    y += 10;
  };

  addSection('Overview & Introduction', beach.introduction);
  addSection('Location & Surroundings', `${beach.locationDetails} (Coordinates: ${beach.coordinates})`);
  addSection('Natural Beauty & Highlights', beach.naturalBeauty);
  addSection('Best Visiting Time', `${beach.bestTime}. ${beach.recommendations}`);
  addSection(
    'Popular Activities & Nearby Attractions',
    [
      ...doc.splitTextToSize(`Activities: ${beach.activities.join(', ')}.`, maxTextWidth),
      ...doc.splitTextToSize(`Nearby Landmarks: ${beach.nearbyAttractions.join(', ')}.`, maxTextWidth)
    ]
  );

  const tipLines = beach.travelTips.flatMap((tip, idx) =>
    doc.splitTextToSize(`${idx + 1}. ${tip}`, maxTextWidth)
  );
  addSection('Essential Travel Tips', tipLines);

  // Footer
  doc.setFontSize(8.5);
  doc.setTextColor(110, 125, 135);
  doc.text('Prepared by BeautyOfBeaches — Discover the World’s Most Beautiful Shores.', margin, pageHeight - 24);

  const safeSlug = beach.id.replace(/[^a-z0-9-_]/gi, '-');
  doc.save(`BeautyOfBeaches-${safeSlug}-Guide.pdf`);
  showToast(`Downloaded PDF guide for ${beach.name}.`);
  return true;
}

export async function downloadBeachAsDOC(beach) {
  const zoneName = ZONES[beach.zone]?.name || beach.zone;
  const imgData = await loadImageAsDataUrl(beach.image);
  const imageMarkup =
    imgData && imgData.dataUrl
      ? `<p style="margin:14px 0;"><img src="${imgData.dataUrl}" alt="${beach.imageAlt}" width="560" style="max-width:100%;height:auto;border-radius:6px;" /></p>`
      : `<p><em>Reference Image URL: ${beach.image}</em></p>`;

  const htmlDoc = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>${beach.name} — BeautyOfBeaches Travel Guide</title>
      <style>
        body { font-family: Calibri, Arial, sans-serif; color: #14222c; line-height: 1.55; margin: 32px; }
        h1 { color: #092638; font-size: 24pt; margin-bottom: 4px; }
        .meta { color: #0f8b96; font-size: 11pt; font-weight: bold; margin-bottom: 16px; }
        h2 { color: #0e3a53; font-size: 13pt; border-bottom: 1px solid #d5e0e6; padding-bottom: 4px; margin-top: 20px; }
        ul { margin-top: 6px; }
        .footer { margin-top: 28px; font-size: 9pt; color: #697c88; border-top: 1px solid #d5e0e6; padding-top: 8px; }
      </style>
    </head>
    <body>
      <h1>${beach.name}</h1>
      <div class="meta">${beach.country} (${beach.region}) &bull; ${zoneName} &bull; Category: ${beach.category}</div>
      ${imageMarkup}
      <h2>Introduction</h2>
      <p>${beach.introduction}</p>
      <h2>Location &amp; Surrounding Area</h2>
      <p>${beach.locationDetails} (Coordinates: ${beach.coordinates})</p>
      <h2>Natural Beauty &amp; Attractions</h2>
      <p>${beach.naturalBeauty}</p>
      <h2>Best Visiting Season</h2>
      <p><strong>Recommended Window:</strong> ${beach.bestTime}</p>
      <p>${beach.recommendations}</p>
      <h2>Activities &amp; Nearby Landmarks</h2>
      <p><strong>Activities:</strong> ${beach.activities.join(', ')}</p>
      <p><strong>Nearby Attractions:</strong> ${beach.nearbyAttractions.join(', ')}</p>
      <h2>Travel Tips</h2>
      <ul>
        ${beach.travelTips.map((t) => `<li>${t}</li>`).join('')}
      </ul>
      <div class="footer">
        Generated by BeautyOfBeaches &mdash; Discover the World's Most Beautiful Shores.
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', htmlDoc], { type: 'application/msword;charset=utf-8' });
  const safeSlug = beach.id.replace(/[^a-z0-9-_]/gi, '-');
  triggerBlobDownload(blob, `BeautyOfBeaches-${safeSlug}-Guide.doc`);
  showToast(`Downloaded DOC guide for ${beach.name}.`);
  return true;
}
