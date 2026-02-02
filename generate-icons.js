const fs = require('fs');
const path = require('path');

// Generate a simple purple gradient icon as SVG
const generateIconSVG = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8B5CF6"/>
      <stop offset="100%" style="stop-color:#EC4899"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#grad)"/>
  <text x="50%" y="55%" font-family="Arial, sans-serif" font-size="${size * 0.5}" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">✓</text>
</svg>`;

// Write icons
fs.writeFileSync(path.join(__dirname, 'public', 'icon-192.svg'), generateIconSVG(192));
fs.writeFileSync(path.join(__dirname, 'public', 'icon-512.svg'), generateIconSVG(512));

console.log('✅ Icon SVGs generated! For production, convert to PNG.');
console.log('Note: Browsers will use SVG, but for best PWA support, provide PNG icons.');
