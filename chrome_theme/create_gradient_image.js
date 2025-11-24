// Script Node.js pour créer l'image de dégradé directement
const fs = require('fs');

// Créer un canvas virtuel
const { createCanvas } = require('canvas');

const width = 3840;
const height = 200;
const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');

// Fond noir
ctx.fillStyle = '#000000';
ctx.fillRect(0, 0, width, height);

// Fonction pour créer un gradient radial
function drawRadialGradient(x, y, radius, r, g, b, opacity) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity})`);
    gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${opacity * 0.5})`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

// Gradient bleu en haut à gauche
drawRadialGradient(width * 0.2, -height * 0.5, width * 0.4, 59, 130, 246, 0.15);

// Gradient violet en bas à droite
drawRadialGradient(width * 0.8, height * 1.5, width * 0.4, 147, 51, 234, 0.15);

// Gradient rose au centre
drawRadialGradient(width * 0.5, height * 0.5, width * 0.5, 236, 72, 153, 0.08);

// Sauvegarder
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('theme_frame.png', buffer);
console.log('✅ Image créée : theme_frame.png');
