# Minecraft Bedrock Skin-Paket-Ersteller

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | **Deutsch**

**Online-Demo**: <https://www.mcneko.com/tools/skinpack/>

Ein reines Frontend-Tool zum Erstellen von Skin-Paketen für Minecraft Bedrock Edition: Sieh dir Skins im Browser an, verwalte die Skin-Liste und exportiere mit einem Klick ein `.mcpack`-Skin-Paket, das direkt ins Spiel importiert werden kann – ohne Installation.

## Funktionen

- **3D-Skin-Vorschau** — Echtzeit-Rendering mit skinview3d, unterstützt innere und äußere Schichten, Ziehen zum Drehen, Scrollen zum Zoomen, mit Gehanimation.
- **Mehrere Skins verwalten** — Mehrere PNG-Dateien auf einmal hinzufügen; der obere Anzeigebereich zeigt jeweils einen Skin, wechseln mit den Pfeiltasten links/rechts.
- **Import per Spielername** — Java-Edition-Spielernamen eingeben, um den Skin online herunterzuladen und zum Paket hinzuzufügen; der Skin-Name wird automatisch mit dem Spielernamen gefüllt.
- **Automatische Erkennung schlanker Modelle** — Erkennt beim Hinzufügen eines Skins die Armbreite (schlank / klassisch); das Ergebnis kann manuell korrigiert werden.
- **Einstellungen pro Skin** — Anzeigename und Modelltyp für jeden Skin anpassen.
- **Export mit einem Klick** — Erzeugt ein `.mcpack` mit `manifest.json`, `skins.json`, Skin-PNGs, chinesischen/englischen Sprachdateien und dem festen Titelbild `static/pack_icon.png`, bereit für den Import ins Spiel.

## Verwendung

1. Öffne die Seite in einem Browser (https- oder localhost-Umgebung erforderlich).
2. Klicke auf „Skin importieren“ und wähle eine oder mehrere Skin-PNGs (64x64 / 128x128) aus.
3. Gib unten den Namen des Skin-Pakets ein (auch der Dateiname des Exports).
4. Klicke auf „.mcpack exportieren“ und importiere die heruntergeladene Datei in Minecraft Bedrock Edition.

## Lokale Entwicklung

```powershell
node serve.mjs   # Startet https://localhost:5177 (HTTP http://localhost:5176 leitet anhand des Hostnamens um; lokales SSL-Zertifikat erforderlich)
node test-zip.mjs # Führt den Selbsttest des zip-Generators aus
```

## Technologie-Stack

- [MDUI 2](https://www.mdui.org/) — Material Design 3-Komponentenbibliothek
- [skinview3d](https://github.com/bs-community/skinview3d) — 3D-Rendering von Minecraft-Skins
- Integrierter zip-Generator ohne Abhängigkeiten (`static/js/zip.js`), kein Build-Schritt, keine npm-Abhängigkeiten

## Lizenz

Dieses Projekt steht unter der [MIT License](../LICENSE).
