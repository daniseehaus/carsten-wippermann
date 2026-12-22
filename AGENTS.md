# carsten-wippermann.de

## Zweck

Website von Carsten Wippermann, Objektemacher aus Melle.

## Stack

Astro, statische Seite, GitHub Pages.

## Befehle

| Zweck | Befehl |
|---|---|
| Einrichten | `npm install` |
| Starten | `npm run dev` |
| Bauen | `npm run build` |
| Vorschau | `npm run preview` |
| Bilder importieren | `npm run bilder` |

## Deploy

GitHub Action `.github/workflows/deploy.yml` veröffentlicht nach dem Push auf GitHub Pages.

## Struktur

Siehe `README.md`.

## Projektregeln

Noch keine.

## Entscheidungen

Datum und Entscheidung, je eine Zeile. Neueste oben.

- 2026-12-22: Die Galerie zeigt eine Kachel je Werk, weitere Ansichten nur in der Großansicht. Bilder mit gleichem Titel gelten als ein Werk (siehe `README.md`, Dateinamen). Kein Kontaktformular: „Werk anfragen“ öffnet eine Mail mit dem Titel im Betreff.
- 2026-12-22: Strukturierte Daten für Suchmaschinen enthalten nur Angaben, die auf der Seite stehen.
- 2026-10-18: `carsten-wippermann.com` liegt bei IONOS und leitet mit Pfad-Anhang auf `www.carsten-wippermann.de` weiter. Die .com bleibt ein Jahr, danach kündigen (Preis steigt von 1 € auf 2 € im Monat). Wix-Abos sind gekündigt.
