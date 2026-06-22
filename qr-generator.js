const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const argMap = process.argv.slice(2).reduce((map, arg) => {
  const [key, value] = arg.split('=');
  if (key && value) map[key.replace(/^--/, '')] = value;
  return map;
}, {});

const baseUrl = argMap.baseUrl || process.env.BASE_URL || 'http://localhost:8080/index.html';
const outputFile = argMap.output || process.env.OUTPUT || 'menu-qr.png';
const outDir = path.join(__dirname, 'qrcodes');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

(async () => {
  const outPath = path.join(outDir, outputFile);
  try {
    await QRCode.toFile(outPath, baseUrl, { width: 400 });
    console.log('Written', outPath, '->', baseUrl);
    console.log('Single universal QR generated. Use the same QR for every table.');
  } catch (err) {
    console.error('Failed to generate QR code', err);
  }
})();
