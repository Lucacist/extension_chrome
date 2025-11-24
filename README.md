# 🎨 Extension Google Glassmorphism

Extension Chrome moderne avec effet de verre dépoli (glassmorphism) style Apple.

## ✨ Fonctionnalités

### 1. **Page Nouvel Onglet personnalisée**
- Fond dégradé violet/rose moderne
- Effet glassmorphism (verre dépoli)
- Logo Google coloré avec animations
- Barre de recherche avec effet de verre
- Particules flottantes en arrière-plan

### 2. **Style Google.com**
- Même dégradé que la page Nouvel Onglet
- Résultats de recherche avec effet verre
- Barre de recherche glassmorphism
- Animations au survol
- Tout le contenu adapté au thème clair

### 3. **Popup d'information**
- Affiche le statut de l'extension
- Liste des fonctionnalités actives

## 📁 Structure des fichiers

```
extension_chrome/
├── manifest.json       # Configuration de l'extension
├── newtab.html        # Page Nouvel Onglet (avec styles intégrés)
├── style.css          # Styles injectés sur Google.com
├── popup.html         # Popup de l'extension
└── README.md          # Ce fichier
```

## 🚀 Installation

1. Ouvrez Chrome et allez sur `chrome://extensions`
2. Activez le **Mode développeur** (en haut à droite)
3. Cliquez sur **Charger l'extension non empaquetée**
4. Sélectionnez le dossier `extension_chrome`
5. L'extension est maintenant active ! ✅

## 🔄 Actualiser l'extension

Après avoir modifié les fichiers :
1. Allez sur `chrome://extensions`
2. Trouvez "Ma Page Google Personnalisée"
3. Cliquez sur le bouton **Actualiser** (⟳)

## 🎨 Installer le thème Chrome (IMPORTANT !)

Pour avoir la **barre d'outils Chrome** (en haut) aux couleurs violet/rose, vous devez installer le **thème Chrome** séparé.

### Installation du thème Chrome

1. Allez sur `chrome://extensions`
2. Activez le **Mode développeur**
3. Cliquez sur **Charger l'extension non empaquetée**
4. Sélectionnez le dossier **`chrome_theme`** (à l'intérieur du dossier extension_chrome)
5. La barre Chrome devient violette ! 🎨

**Note :** Les extensions Manifest V3 ne peuvent plus inclure de thèmes directement, c'est pourquoi il y a deux extensions à installer :
- **Extension principale** : Page Nouvel Onglet + Style Google.com
- **Thème Chrome** : Couleurs de la barre d'outils

### Alternative : Utiliser les paramètres Chrome
Si vous ne voulez pas installer le thème :
1. Allez dans `chrome://settings/appearance`
2. Dans "Thème", choisissez **Sombre**

## 🎨 Personnalisation

### Changer les couleurs du dégradé

**Dans `newtab.html` (ligne 15) :**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
```

**Dans `style.css` (ligne 10) :**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) !important;
```

Remplacez les codes couleur par vos préférences :
- `#667eea` : Bleu/violet (début)
- `#764ba2` : Violet (milieu)
- `#f093fb` : Rose (fin)

### Exemples de dégradés alternatifs

**Bleu océan :**
```css
background: linear-gradient(135deg, #667eea 0%, #00d2ff 100%);
```

**Coucher de soleil :**
```css
background: linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #ee5a6f 100%);
```

**Vert nature :**
```css
background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
```

**Noir élégant :**
```css
background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
```

## 📝 Ce qui est modifié

### Sur la page Nouvel Onglet :
- ✅ Fond avec dégradé
- ✅ Conteneur glassmorphism
- ✅ Logo Google animé
- ✅ Barre de recherche avec effet verre
- ✅ Particules flottantes

### Sur Google.com :
- ✅ Fond avec dégradé (identique au nouvel onglet)
- ✅ Barre de recherche glassmorphism
- ✅ Résultats avec effet verre
- ✅ Boutons avec effet verre
- ✅ Navigation avec effet verre
- ✅ Suggestions avec effet verre
- ✅ Animations au survol

## 🐛 Dépannage

### L'extension n'apparaît pas
- Vérifiez que le mode développeur est activé
- Assurez-vous de sélectionner le bon dossier

### Les changements ne s'appliquent pas
- Actualisez l'extension sur `chrome://extensions`
- Rechargez la page Google.com (Ctrl+R ou Cmd+R)
- Ouvrez un nouveau nouvel onglet

### L'effet de flou ne fonctionne pas
- L'effet `backdrop-filter` nécessite Chrome 76+
- Assurez-vous d'avoir une version récente de Chrome

## 📄 Licence

Projet personnel - Libre d'utilisation et de modification

---

**Créé avec ❤️ pour un design moderne et élégant**
