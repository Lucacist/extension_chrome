# 📦 Guide d'installation complet

## 🎯 Vue d'ensemble

Ce projet contient **2 extensions Chrome** à installer séparément :

1. **Extension principale** → Personnalise la page Nouvel Onglet et Google.com
2. **Thème Chrome** → Change les couleurs de la barre d'outils Chrome

---

## 📥 Installation étape par étape

### Étape 1 : Installer l'extension principale

1. Ouvrez Chrome
2. Allez sur `chrome://extensions`
3. Activez le **Mode développeur** (bouton en haut à droite)
4. Cliquez sur **Charger l'extension non empaquetée**
5. Naviguez vers le dossier `extension_chrome` et sélectionnez-le
6. ✅ L'extension "Ma Page Google Personnalisée" apparaît dans la liste

**Test :** Ouvrez un nouvel onglet → Vous devriez voir le design glassmorphism violet/rose

---

### Étape 2 : Installer le thème Chrome (optionnel mais recommandé)

1. Restez sur `chrome://extensions`
2. Le mode développeur est déjà activé
3. Cliquez à nouveau sur **Charger l'extension non empaquetée**
4. Cette fois, naviguez vers le dossier `extension_chrome/chrome_theme` et sélectionnez-le
5. ✅ Le thème "Glassmorphism Purple Theme" apparaît dans la liste

**Test :** La barre d'outils Chrome (en haut) devient violette

---

## 🎨 Résultat final

Une fois les deux extensions installées, vous aurez :

- ✅ **Barre d'outils Chrome** : Violet (#667eea)
- ✅ **Page Nouvel Onglet** : Design glassmorphism avec dégradé
- ✅ **Google.com** : Même style avec effet verre sur tous les éléments

---

## 🔧 Dépannage

### L'extension principale ne s'affiche pas
- Vérifiez que vous avez sélectionné le dossier `extension_chrome` (pas `chrome_theme`)
- Assurez-vous que le mode développeur est activé

### Le thème ne s'applique pas
- Vérifiez que vous avez sélectionné le dossier `chrome_theme` (pas `extension_chrome`)
- Redémarrez Chrome si nécessaire

### Les changements ne s'affichent pas
- Cliquez sur le bouton **Actualiser** (⟳) à côté de chaque extension
- Rechargez la page (Ctrl+R ou Cmd+R)
- Ouvrez un nouveau nouvel onglet

### Je veux désinstaller
1. Allez sur `chrome://extensions`
2. Trouvez l'extension à supprimer
3. Cliquez sur **Supprimer**

---

## 📂 Structure du projet

```
extension_chrome/
├── manifest.json           # Configuration extension principale
├── newtab.html            # Page Nouvel Onglet
├── style.css              # Styles pour Google.com
├── popup.html             # Popup de l'extension
├── README.md              # Documentation complète
├── INSTALLATION.md        # Ce fichier
│
└── chrome_theme/          # Thème Chrome (extension séparée)
    ├── manifest.json      # Configuration du thème
    └── README.md          # Documentation du thème
```

---

## 🎉 C'est tout !

Profitez de votre Chrome personnalisé avec un design moderne et élégant ! ✨

Si vous avez des questions, consultez les fichiers README.md dans chaque dossier.
