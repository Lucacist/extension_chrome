# 🎨 Thème Chrome Glassmorphism Purple

Thème Chrome violet/rose moderne qui s'accorde parfaitement avec l'extension Google Glassmorphism.

## 🎯 Ce thème modifie

- **Barre d'outils** : Violet/bleu (#667eea)
- **Onglets** : Texte blanc sur fond violet
- **Barre d'adresse** : Couleur violette
- **Boutons** : Teinte violette

## 📥 Installation

1. Ouvrez Chrome et allez sur `chrome://extensions`
2. Activez le **Mode développeur** (en haut à droite)
3. Cliquez sur **Charger l'extension non empaquetée**
4. Sélectionnez le dossier `chrome_theme`
5. Le thème est maintenant actif ! ✅

## 🔄 Désinstaller le thème

Pour revenir au thème par défaut :
1. Allez sur `chrome://extensions`
2. Trouvez "Glassmorphism Purple Theme"
3. Cliquez sur **Supprimer**

Ou utilisez les paramètres Chrome :
1. Allez dans `chrome://settings/appearance`
2. Cliquez sur "Rétablir le thème par défaut"

## 🎨 Personnaliser les couleurs

Éditez le fichier `manifest.json` et modifiez les valeurs RGB dans la section `colors` :

```json
"frame": [102, 126, 234],  // Couleur de la barre supérieure (RGB)
"toolbar": [102, 126, 234], // Couleur de la barre d'outils
```

### Exemples de couleurs

**Violet actuel :**
- `[102, 126, 234]` = #667eea

**Rose :**
- `[240, 147, 251]` = #f093fb

**Violet foncé :**
- `[118, 75, 162]` = #764ba2

**Bleu :**
- `[66, 133, 244]` = #4285f4

## ⚠️ Note importante

Ce thème est **séparé** de l'extension principale car :
- Les extensions Manifest V3 ne peuvent plus inclure de thèmes
- Les thèmes doivent être des extensions dédiées
- Vous devez installer les deux extensions séparément

## 📦 Extensions à installer

1. **Extension principale** (dossier `extension_chrome`)
   - Page Nouvel Onglet personnalisée
   - Style Google.com

2. **Ce thème** (dossier `chrome_theme`)
   - Couleurs de la barre d'outils Chrome
   - Couleurs des onglets

---

**Ensemble, ils créent une expérience complète et cohérente ! 🎨✨**
