# Tema 7 — La Guerra Civil Espanyola 🏛️

App educativa interactiva per estudiar el **Tema 7 de Ciències Socials** (4t ESO).  
Generada a partir dels apunts de **Nora Flores Cabezas** · Prof. Oriol Camprubí.

---

## ✨ Funcionalitats

- **50 preguntes** que cobreixen tot el tema (Restauració, República, Guerra Civil, suports internacionals...)
- Opcions especials: *"Això no entra al temari"* (descarta la pregunta) i *"Vull més informació"* (obre Viquipèdia)
- Feedback immediat amb explicació en cada resposta
- Barra de progrés animada i puntuació en temps real
- Pantalla de resultats amb missatge d'ànim i revisió de fallades
- Millor puntuació guardada en `localStorage`
- Disseny responsive (mòbil + tauleta + escriptori)

---

## 🚀 Instal·lació i ús local

### Prerequisit: Node.js

Cal tenir Node.js (v18 o superior) instal·lat. [Descarrega'l aquí](https://nodejs.org).

```bash
# 1. Entra al directori del projecte
cd guerra-civil-app

# 2. Instal·la les dependències
npm install

# 3. Arrenca el servidor de desenvolupament
npm run dev
```

Obre el navegador a **http://localhost:5173** 🎉

---

## 🏗️ Build de producció

```bash
npm run build
```

Genera la carpeta `dist/` amb tots els fitxers optimitzats per a producció.

Per previsualitzar el build localment:
```bash
npm run preview
```

---

## 🌐 Deploy a GitHub Pages

### Primera vegada: configuració del repositori

1. Crea un repositori a GitHub (ex: `guerra-civil-app`)
2. Inicialitza git i puja el codi:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/EL-TEU-USUARI/guerra-civil-app.git
git push -u origin main
```

### Desplegar

```bash
npm run deploy
```

Això fa automàticament:
1. `npm run build` → genera `dist/`
2. `gh-pages -d dist` → puja `dist/` a la branca `gh-pages`

L'app quedarà disponible a:
**https://EL-TEU-USUARI.github.io/guerra-civil-app/**

> ⚠️ La primera vegada pot trigar uns minuts a aparèixer.  
> A GitHub > Settings > Pages, comprova que la source sigui la branca `gh-pages`.

---

## ✏️ Com editar les preguntes

Totes les preguntes estan al fitxer **`public/preguntes.json`**. Pots editar-lo amb qualsevol editor de text (VS Code, Bloc de Notes, etc.) sense haver de recompilar.

### Estructura d'una pregunta

```json
{
  "id": 51,
  "pregunta": "Text de la nova pregunta?",
  "imatge": "https://upload.wikimedia.org/wikipedia/commons/.../imatge.jpg",
  "imatge_alt": "Descripció breu de la imatge per accessibilitat",
  "opcions_reals": [
    { "text": "Resposta correcta", "correcta": true },
    { "text": "Resposta incorrecta 1", "correcta": false },
    { "text": "Resposta incorrecta 2", "correcta": false }
  ],
  "explicacio": "Explicació detallada que es mostra com a feedback...",
  "enllac_info": "https://ca.wikipedia.org/wiki/Pagina_de_wikipedia"
}
```

### Regles importants
- **Sempre** hi ha d'haver exactament **1 opció amb `"correcta": true`**
- Les 3 opcions es barregen automàticament en cada render
- L'`id` ha de ser únic
- Les imatges han de ser URLs públiques (Wikimedia Commons és ideal)
- L'`enllac_info` ha d'apuntar a la Viquipèdia en català (`ca.wikipedia.org`)

### Afegir una pregunta
1. Obre `public/preguntes.json`
2. Afegeix un nou objecte al final de l'array `"preguntes"`, seguint l'estructura
3. Guarda el fitxer — si tens `npm run dev` actiu, els canvis es carreguen automàticament

### Treure una pregunta
1. Esborra l'objecte corresponent de l'array
2. Guarda el fitxer

---

## 📁 Estructura del projecte

```
guerra-civil-app/
├── public/
│   └── preguntes.json          ← Fitxer de dades (editable sense recompilar)
├── src/
│   ├── components/
│   │   ├── AttractScreen.jsx   ← Pantalla d'inici + broma + selecció sessió
│   │   ├── TestScreen.jsx      ← Pantalla del test (capçalera + progrés)
│   │   ├── Question.jsx        ← Pregunta individual amb opcions i feedback
│   │   ├── ResultsScreen.jsx   ← Pantalla de resultats i fallades
│   │   └── ProgressBar.jsx     ← Barra de progrés animada
│   ├── context/
│   │   └── AppContext.jsx      ← Estat global (React Context)
│   ├── hooks/
│   │   └── usePreguntes.js     ← Hook per carregar el JSON
│   ├── utils/
│   │   └── shuffle.js          ← Algoritme Fisher-Yates
│   ├── styles/
│   │   └── global.css          ← Variables CSS i reset global
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js              ← base: './' per a GitHub Pages
└── package.json
```

---

## 🛠️ Tecnologies

| Eina | Versió | Ús |
|------|--------|-----|
| Vite | 5.x | Bundler i dev server |
| React | 18.x | UI |
| CSS Modules | — | Estils encapsulats |
| gh-pages | 6.x | Deploy a GitHub Pages |

---

## 📝 Llicència

Ús educatiu personal. Els continguts es basen en els apunts de l'assignatura.
