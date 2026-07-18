# Juego Playa +18

Proyecto independiente (no forma parte del portafolio).

Juego de fiesta: ruleta, ¿quién es más probable?, yo nunca y verdad o shot.

- **Modo mesa:** un solo celular  
- **Varios celulares:** host + código (Firebase) — cualquier red  

## Demo

https://adrianmanu.github.io/juego-playa/

## Setup

```bash
cd "D:\juego playa"
npm install
# .env ya puede existir; si no: copia .env.example → .env con tu Firebase
npm run dev
```

## Subir a GitHub + Pages

```bash
gh auth login
gh repo create juego-playa --public --source=. --remote=origin --push
npm run deploy
```

En el repo → Settings → Pages → Source: rama `gh-pages`.
