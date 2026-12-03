# Rudy a ztracené krystaly

## ▶ [Spustit hru v prohlížeči](https://mbursik.github.io/rudy/src/)

Hraje se klávesnicí (šipky, mezerník, Shift), gamepadem nebo na mobilu dotykem.
Hra je v šesti jazycích – při prvním spuštění si hráč jazyk vybere, změnit ho jde v menu
(položka **Jazyk**). Odkazy rovnou v jazyce:
[English](https://mbursik.github.io/rudy/src/?lang=en) ·
[Français](https://mbursik.github.io/rudy/src/?lang=fr) ·
[Italiano](https://mbursik.github.io/rudy/src/?lang=it) ·
[Deutsch](https://mbursik.github.io/rudy/src/?lang=de) ·
[Español](https://mbursik.github.io/rudy/src/?lang=es) ·
[Čeština](https://mbursik.github.io/rudy/src/?lang=cs)

Hru jde z prohlížeče i **nainstalovat jako aplikaci** – pak běží ve vlastním okně a i bez
internetu (návod níže v části *Instalace z prohlížeče*).

Původní pixelová verze: [▶ spustit retro verzi](https://mbursik.github.io/rudy/versions/retro-pixel/)

---

Plošinovka v HTML5 Canvas. Liška Rudy putuje pěti světy, skáče nepřátelům na hlavu,
sbírá krystaly a nakonec se utká s Králem brouků. Hraje se v prohlížeči na počítači,
tabletu i mobilu.

Grafika je vektorová a kreslí se v plném rozlišení displeje (ostrá i na 4K a HiDPI
obrazovkách): barevné přechody, lesky, záře, měkké stíny, vícevrstvé paralaxní pozadí,
pružení postav při skoku a dopadu, částicové efekty a kruhové přechody mezi obrazovkami.
Grafika i hudba se generují kódem, takže hra nepotřebuje žádné externí soubory.

Hra jde spustit i bez internetu přímo ze staženého repozitáře: stačí otevřít
`src/index.html` (původní pixelovou verzi `versions/retro-pixel/index.html`).

## Instalace z prohlížeče

Hra je instalovatelná webová aplikace (PWA). Po instalaci má vlastní ikonu a okno
bez lišty prohlížeče (na mobilu přes celou obrazovku) a dá se hrát i **bez internetu**.
Když je internet k dispozici, aplikace se při spuštění sama aktualizuje na nejnovější verzi.

| Prohlížeč | Jak nainstalovat |
|---|---|
| Chrome, Edge (Windows, macOS, Linux) | položka **Nainstalovat hru** v hlavním menu hry, nebo ikona instalace v adresním řádku |
| Chrome na Androidu | **Nainstalovat hru** v menu hry, nebo ⋮ → *Přidat na plochu* → *Instalovat* |
| Safari na iPhonu a iPadu | **Sdílet** → *Přidat na plochu* (hra to v menu sama poradí) |

Nainstalovaná hra jde odinstalovat jako jiné aplikace, nebo v Chrome/Edge přes ⋮ v okně hry.

## Ovládání

| Akce | Klávesnice | Gamepad | Dotyk (mobil, tablet) |
|---|---|---|---|
| Pohyb | ← → nebo A D | D-pad / páčka | šipky vlevo dole (prstem jde klouzat) |
| Skok (držet = výš) | Mezerník, ↑, W, Z | A | zelené tlačítko **Skok** |
| Běh / ohnivá střela | Shift, X | X, B | oranžové tlačítko **Běh**, s plamínkem **Oheň** |
| Pauza | Esc, P, Enter | Start | ⏸ vpravo nahoře |
| Zvuk zap/vyp | M (nebo položka Zvuk v pauze) | – | položka **Zvuk** v pauze |
| Celá obrazovka | F, F11 | – | – |

Dotyková tlačítka se zobrazí po prvním dotyku, jen během hry, a jejich velikost se řídí
displejem (na tabletu jsou větší). Palec jde z Běhu „přehoupnout“ na Skok bez zvednutí
a funguje víc prstů najednou. Obrazovka **Ovládání** se řídí tím, čím hrajete: dotykem
ukáže obrázky tlačítek, klávesnicí tabulku kláves.

**Automatická kvalita:** když zařízení nestíhá kreslit plynule (~60 snímků/s), hra sama sníží
rozlišení vykreslování, dokud není plynulá, a zapamatuje si to.

**Diagnostika plynulosti a odezvy:** 5× rychle ťuknout (kliknout) na nápis RUDY v hlavním menu
(nebo otevřít hru s `?debug` v adrese). Nahoře se ukáže počet snímků za sekundu, rozlišení
a u každého dotyku jeho zpoždění. Vypíná se stejně.

## Jazyky

Angličtina, francouzština, italština, němčina, španělština a čeština. Při prvním spuštění
hra ukáže výběr jazyka (předvybraný je jazyk zařízení), volba se uloží a změnit ji jde
v hlavním menu. Adresa s `?lang=en` (`fr`, `it`, `de`, `es`, `cs`) jazyk rovnou nastaví.

## Co ve hře je

- **5 světů:** Zelená louka, Šeptající les, Křišťálové jeskyně, Nad oblaky, Ohnivý hrad (s bossem)
- **Nepřátelé:** sliz, brouk (po skoku krunýř, který jde kopnout), ježek (nedá se na něj
  skočit), netopýr, skákající žába, lávové koule a boss Král brouků
- **Vylepšení:** jahoda (větší Rudy, rozbíjí cihly, vydrží zásah), plamínek (ohnivé střely),
  hvězda (dočasná nezranitelnost), srdíčko v tajném bloku (život navíc)
- Bloky s otazníkem, cihly s krystaly, kontrolní body, trampolíny, jednosměrné, pohyblivé
  a padající plošiny, bodáky a láva
- Kombo skóre za skoky na více nepřátel, bonus za zbývající čas, 100 krystalů = život navíc
- Postup (odemčené světy, nejlepší skóre) se ukládá v prohlížeči

## Licence

© 2026 Miloš Buršík, všechna práva vyhrazena. Hru je dovoleno hrát a nainstalovat si ji
pro osobní potřebu; kopírovat, upravovat a šířit ji ani její části není dovoleno – viz
[LICENSE](LICENSE).
