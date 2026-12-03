# Rudy a ztracené krystaly – zveřejněná verze (GitHub Pages)

Tento repozitář (**mbursik/rudy**) obsahuje jen to, co web zveřejňuje: hru (`src/`), původní
pixelovou verzi (`versions/retro-pixel/`), úvodní stránku (`README.md`), licenci a workflow
pro Pages. Komunikace s uživatelem česky.

- **Web je zmrazený (rozhodnutí uživatele 2026-12-03):** nové verze se nevydávají, repozitář
  je na GitHubu archivovaný (jen pro čtení). Nic sem nepsat, necommitovat, nepushovat.
- **Nic tu přímo neupravovat.** Všechny zdroje (hra, aplikace pro Android, desktop, testy,
  nástroje) jsou ve vývojovém repozitáři **mbursik/rudy_dev** (lokálně
  `c:\DATA\GitHub\mbursik\rudy_dev`). Sem se dřív soubory kopírovaly skriptem `tools/publish-web.js`
  v rudy_dev (teď vypnutý): ten hru i retro verzi nejdřív sestaví (`tools/build-web.js` – skripty
  spojené do jednoho zhuštěného `js/rudy.min.js`, bez komentářů) a pak zrcadlí sem spolu se
  soubory z `rudy_dev/web/`. Čitelné zdroje se záměrně nezveřejňují.
- Licence: všechna práva vyhrazena (do 2026-12-03 MIT). Stará historie s čitelnými zdroji
  byla 2026-12-03 odstraněna (nová historie začíná jedním commitem); celá je v rudy_dev.
- Web: úvodní stránka https://mbursik.github.io/rudy/, hra …/rudy/src/, retro verze
  …/rudy/versions/retro-pixel/. Pages: Settings → Pages → Source: *Deploy from a branch*
  (master, root) – každý push web aktualizuje (~1 min).
- Push dělá uživatel (git tu nemá přihlášení). Commit jen na vyzvání; konec zprávy:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
