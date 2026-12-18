# Minecraft Bedrock Skin Pack Creator

**English** | [简体中文](readme/README_ZH_HANS.md) | [梗体中文](readme/README_ZH_MEME.md) | [繁體中文](readme/README_ZH_HANT.md) | [粵語](readme/README_YUE.md) | [日本語](readme/README_JA.md) | [한국어](readme/README_KO.md) | [Русский](readme/README_RU.md) | [Bahasa Indonesia](readme/README_ID.md) | [Deutsch](readme/README_DE.md)

**Online demo**: <https://www.mcneko.com/tools/skinpack/>

A pure frontend Minecraft Bedrock Edition skin pack creation tool: preview skins in your browser, manage the skin list, and export a `.mcpack` skin pack ready to import into the game with one click — no installation required.

## Features

- **3D skin preview** — Real-time rendering powered by skinview3d, supports inner and outer layers, drag to rotate, scroll to zoom, with walking animation.
- **Multi-skin management** — Add multiple PNG files at once; the top display area shows one skin at a time, switch with the left/right arrows.
- **Username import** — Enter a Java Edition username to download the skin online and add it to the pack; the skin name is filled with the username automatically.
- **Automatic slim model detection** — Detects arm width (slim / classic) when adding a skin; the result can be corrected manually.
- **Per-skin settings** — Customize the display name and model type for each skin.
- **One-click export** — Generates a `.mcpack` containing `manifest.json`, `skins.json`, skin PNGs, Chinese/English language files, and the fixed `static/pack_icon.png` cover image, ready to import into the game.

## Usage

1. Open the page in a browser (requires https or localhost).
2. Click "Add Skin" and select one or more 64x64 / 128x128 skin PNGs.
3. Enter the skin pack name below (also the exported file name).
4. Click "Export .mcpack" and import the downloaded file into Minecraft Bedrock Edition.

## Local Development

```powershell
node serve.mjs   # Starts https://localhost:5177 (HTTP http://localhost:5176 redirects by hostname; requires a local SSL certificate)
node test-zip.mjs # Runs the zip generator self-test
```

## Tech Stack

- [MDUI 2](https://www.mdui.org/) — Material Design 3 component library
- [skinview3d](https://github.com/bs-community/skinview3d) — Minecraft skin 3D rendering
- Built-in zero-dependency zip generator (`static/js/zip.js`), no build step, no npm dependencies

## License

This project is licensed under the [MIT License](./LICENSE).
