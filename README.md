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
2. Tillat nettsidens adresse under API → CORS origins i Sanity, med «Allow credentials». Redigeringsverktøyet ligger på `/studio/`.

Nettsiden henter nytt innhold fra Sanity hver halvtime. For å oppdatere med en gang: Actions → «Publiser nettsiden» → «Run workflow».
GitHub slår av den faste oppdateringen hvis koden ikke er endret på 60 dager. Den slås på igjen på samme sted.

En webhook i Sanity kan gjøre dette automatisk ved hver publisering. Den må sende `POST` til
`https://api.github.com/repos/arne-design/HUB-Hjemmeside/dispatches` med innholdet `{"event_type": "sanity-publish"}`
og et GitHub-token med skrivetilgang til «Contents».
