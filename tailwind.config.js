# 🌎 La Ruta de los Campeones

Jeu éducatif React pour réviser l'espagnol (Amérique Latine).

---

## 🚀 3 façons de le mettre sur le téléphone de ton fils

### ⭐ Option 1 — Déploiement Vercel (RECOMMANDÉ, gratuit, 5 min)

C'est la méthode la plus propre. Tu obtiens une URL du genre `https://ruta-latina.vercel.app` que ton fils peut ouvrir et **installer comme une vraie app** sur son téléphone.

**Étapes :**

1. **Crée un compte GitHub** (gratuit) si tu n'en as pas déjà → https://github.com/signup
2. **Crée un compte Vercel** en te connectant avec GitHub → https://vercel.com/signup
3. **Crée un nouveau repo GitHub** → "New repository" → nomme-le `ruta-latina` → laisse-le public → "Create"
4. **Upload les fichiers du dossier `ruta-latina`** dans ton nouveau repo (bouton "uploading an existing file" sur la page du repo, glisse tous les fichiers)
5. **Sur Vercel** → "Add New Project" → sélectionne le repo `ruta-latina` → "Deploy"
6. Attends 1-2 minutes → tu as ton URL ! 🎉

**Sur le téléphone de ton fils :**

- **iPhone** : ouvre l'URL dans Safari → bouton "Partager" → "Sur l'écran d'accueil" → l'icône apparaît, ça ressemble à une vraie app
- **Android** : ouvre dans Chrome → menu (⋮) → "Installer l'application" ou "Ajouter à l'écran d'accueil"

La progression (niveau, pièces, pays libérés) est sauvegardée automatiquement dans le navigateur du téléphone.

---

### Option 2 — Netlify Drop (encore plus simple, pas besoin de GitHub)

1. Sur ton ordinateur, ouvre un terminal dans ce dossier et tape :
   ```bash
   npm install
   npm run build
   ```
2. Ça crée un dossier `dist/`
3. Va sur https://app.netlify.com/drop
4. Glisse-dépose le dossier `dist/` sur la page
5. Tu obtiens une URL du genre `https://random-name-123.netlify.app`
6. Ton fils ouvre cette URL sur son tél et l'installe (voir Option 1 ci-dessus)

---

### Option 3 — Sur ton propre serveur / hébergement

Si tu as un hébergement (WordPress, OVH, Hostinger, etc.) :

```bash
npm install
npm run build
```

Puis upload le contenu du dossier `dist/` dans un sous-dossier de ton site, par exemple `webgraphicdesign.fr/ruta/`. Ton fils ouvre cette URL.

**Important :** modifie `vite.config.js` avant le build :
```js
base: '/ruta/',  // remplace './' par le chemin où tu l'uploades
```

---

## 🧪 Tester en local avant de déployer

Si tu veux voir le jeu tourner sur ton ordi d'abord :

```bash
npm install
npm run dev
```

Puis ouvre `http://localhost:5173` dans ton navigateur. Tu peux même ouvrir cette URL depuis ton téléphone si il est sur le même wifi, en remplaçant `localhost` par l'IP de ton ordi (`192.168.1.xx:5173`).

---

## 📱 Une fois installé sur le tél

- L'app tourne en plein écran, comme une vraie app native
- Pas besoin de connexion internet après la 1ère ouverture (tout est en local)
- La progression est sauvée dans le navigateur du téléphone
- ⚠️ Si ton fils vide le cache / désinstalle, la progression est perdue

---

## 🛠️ Structure du projet

```
ruta-latina/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.cjs    ← config Tailwind
├── postcss.config.cjs     ← config PostCSS
├── public/
│   ├── manifest.json      ← infos PWA
│   ├── icon-192.png       ← icône app
│   └── icon-512.png
└── src/
    ├── main.jsx           ← point d'entrée
    ├── index.css          ← Tailwind
    └── App.jsx            ← tout le jeu (2000 lignes)
```

---

## 🎮 Comment on joue

1. Ton fils tape son prénom
2. Une carte d'Amérique Latine s'ouvre avec 7 pays à libérer
3. Sur chaque pays : 3 défis (Capitale / Cuisine / Habitants)
4. Il gagne XP, pièces, gemmes, succès
5. Les pays se débloquent progressivement
6. Boutique pour dépenser les pièces (cœurs bonus, potions de temps...)

Bonne aventure ! 🦜
