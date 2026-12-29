# The Nordic HUB – nettside

Nettsiden er laget med [Astro](https://astro.build). Tekst og bilder redigeres i [Sanity](https://www.sanity.io).

- `src/` – nettsiden. Farger og skrift ligger øverst i `src/styles/global.css`.
- `studio/` – redigeringsverktøyet, Sanity Studio.
- `.github/workflows/deploy.yml` – publiserer til GitHub Pages.

## Kjøre lokalt

Kopier `.env.example` til `.env` og `studio/.env.example` til `studio/.env`.

```sh
npm install && npm run dev                  # nettsiden
cd studio && npm install && npm run dev     # redigering
```

Test uten Sanity-prosjekt: `CONTENT_FILE=test/content.json npm run build`

## Publisering

1. Velg «GitHub Actions» som kilde under Settings → Pages.
2. Legg inn variabelen `SANITY_PROJECT_ID` under Settings → Secrets and variables → Actions → Variables.
3. Tillat nettsidens adresse under API → CORS origins i Sanity, med «Allow credentials». Redigeringsverktøyet ligger på `/studio/`.
4. Lag en webhook i Sanity som sender `POST` til `https://api.github.com/repos/<eier>/<repo>/dispatches`
   med innholdet `{"event_type": "sanity-publish"}`. Da oppdateres nettsiden når noen trykker «Publish».
