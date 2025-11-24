#!/usr/bin/env python3
"""
Génère une image de fond avec le dégradé iOS 18 pour le thème Chrome
"""

from PIL import Image, ImageDraw
import math

# Dimensions de l'image (large pour couvrir tous les écrans)
width = 3840
height = 200

# Créer une nouvelle image
img = Image.new('RGB', (width, height), color=(0, 0, 0))
draw = ImageDraw.Draw(img, 'RGBA')

# Fonction pour dessiner un gradient radial
def draw_radial_gradient(draw, center_x, center_y, max_radius, color, opacity):
    for radius in range(max_radius, 0, -5):
        alpha = int(opacity * 255 * (radius / max_radius))
        current_color = (*color, alpha)
        draw.ellipse(
            [center_x - radius, center_y - radius, 
             center_x + radius, center_y + radius],
            fill=current_color
        )

# Dessiner les gradients radiaux (comme dans le CSS)
# Gradient bleu en haut à gauche
draw_radial_gradient(draw, width * 0.2, -height * 0.5, int(width * 0.4), (59, 130, 246), 0.15)

# Gradient violet en bas à droite
draw_radial_gradient(draw, width * 0.8, height * 1.5, int(width * 0.4), (147, 51, 234), 0.15)

# Gradient rose au centre
draw_radial_gradient(draw, width * 0.5, height * 0.5, int(width * 0.5), (236, 72, 153), 0.08)

# Sauvegarder l'image
img.save('/home/luca/travail_cesi/extension_chrome/chrome_theme/theme_frame.png')
print("✅ Image de fond générée : theme_frame.png")
