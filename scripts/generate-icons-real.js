const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

/**
 * Gera ícones PNG para PWA
 */
function generateIcon(size, filename) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background gradient azul
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#0070f3');
  gradient.addColorStop(1, '#0051cc');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Adicionar borda arredondada (iOS style)
  const cornerRadius = size * 0.22; // 22% = raio padrão iOS
  ctx.beginPath();
  ctx.moveTo(cornerRadius, 0);
  ctx.lineTo(size - cornerRadius, 0);
  ctx.quadraticCurveTo(size, 0, size, cornerRadius);
  ctx.lineTo(size, size - cornerRadius);
  ctx.quadraticCurveTo(size, size, size - cornerRadius, size);
  ctx.lineTo(cornerRadius, size);
  ctx.quadraticCurveTo(0, size, 0, size - cornerRadius);
  ctx.lineTo(0, cornerRadius);
  ctx.quadraticCurveTo(0, 0, cornerRadius, 0);
  ctx.closePath();
  ctx.clip();

  // Redesenhar gradient depois do clip
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Texto "PWA"
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.35}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PWA', size / 2, size * 0.42);

  // Texto "POC"
  ctx.font = `${size * 0.12}px Arial, sans-serif`;
  ctx.fillText('POC', size / 2, size * 0.65);

  // Adicionar um "shine" sutil (efeito iOS)
  const shineGradient = ctx.createLinearGradient(0, 0, 0, size / 2);
  shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
  shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = shineGradient;
  ctx.fillRect(0, 0, size, size / 2);

  // Salvar arquivo
  const buffer = canvas.toBuffer('image/png');
  const outputPath = path.join(__dirname, '..', 'public', filename);
  fs.writeFileSync(outputPath, buffer);
  console.log(`✅ Gerado: ${filename} (${size}x${size})`);
}

// Gerar todos os tamanhos necessários
console.log('🎨 Gerando ícones PWA...\n');

generateIcon(192, 'icon-192x192.png');
generateIcon(512, 'icon-512x512.png');
generateIcon(1024, 'icon-1024x1024.png'); // Para App Store
generateIcon(180, 'apple-touch-icon.png'); // Apple touch icon
generateIcon(32, 'favicon-32x32.png'); // Favicon

console.log('\n🎉 Todos os ícones foram gerados com sucesso!');
console.log('\n📁 Localizados em: public/');
console.log('\n📱 Ícones criados:');
console.log('   - icon-192x192.png (PWA)');
console.log('   - icon-512x512.png (PWA)');
console.log('   - icon-1024x1024.png (App Store)');
console.log('   - apple-touch-icon.png (iOS)');
console.log('   - favicon-32x32.png (Browser)');
