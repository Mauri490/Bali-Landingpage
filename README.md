# SERAYA — Bali Luxury Journey Landingpage

Eigenständige, responsive HTML/CSS/JS-Landingpage für eine kuratierte
Luxus-Privatreise nach Bali (2.000–3.500 € p. P.). Keine Build-Tools, kein
Framework — einfach `index.html` im Browser öffnen oder über einen
beliebigen statischen Webserver ausliefern.

## Vor dem Livegang unbedingt ersetzen

- **WhatsApp-Nummer**: `js/main.js` → `WHATSAPP_NUMBER`. Aktuell ein
  Platzhalter (`REPLACE_WITH_WHATSAPP_NUMBER`), damit der Button nicht
  versehentlich eine echte fremde Nummer anschreibt. Format: Ländercode +
  Nummer, nur Ziffern, kein `+`, keine Leerzeichen (z. B. `491511234567`).
- **Gastgeber, Testimonials, Kontakt, Impressum**: alle mit `[Platzhalter]`
  markierten Textstellen in `index.html` (Bereiche „Gastgeber“, „Stimmen“,
  Footer).
- **Bildmaterial**: Der Hero-Bereich nutzt aktuell eine gestaltete
  SVG-Illustration (Reisterrassen-Silhouette) statt echter Fotografie. Für
  den Livegang empfiehlt sich hochwertige Reisefotografie als
  Hintergrundbild bzw. in den Programm-/Trust-Sektionen.

## Struktur

```
index.html        Seiteninhalt/Struktur (6 Abschnitte)
css/styles.css     Design-Tokens + mobile-first Styles
js/main.js         Mobile-Nav, WhatsApp-Link-Aufbau, Scroll-Reveal
```

## Design-Grundlage

Farb-, Typografie- und Stilentscheidungen basieren auf den installierten
Claude-Skills `ui-ux-pro-max`, `design-system` und `brand`
(`.claude/skills/`): warme, ruhige „Quiet Luxury“-Palette (Creme,
Waldgrün, gedämpftes Antikgold), Schriftpaarung Playfair Display
(Headlines) + Inter (Fließtext).
