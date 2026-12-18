# Minecraft 統合版スキンパック作成ツール

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | **日本語** | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

**オンラインデモ**：<https://www.mcneko.com/tools/skinpack/>

純フロントエンドの Minecraft 統合版スキンパック作成ツール：ブラウザ上でスキンをプレビューし、スキン一覧を管理し、ゲームにそのままインポートできる `.mcpack` スキンパックをワンクリックでエクスポートできます。インストールは不要です。

## 機能

- **3D スキンプレビュー** — skinview3d によるリアルタイム描画。インナー／アウターの二層スキンに対応し、ドラッグで回転、スクロールでズーム、歩行アニメーション付き。
- **複数スキンの管理** — 複数の PNG を一度に選択して追加可能。上部の表示エリアには 1 枚ずつ表示され、左右の矢印で切り替え。
- **ユーザー名インポート** — Java 版のユーザー名を入力すると、オンラインでスキンをダウンロードしてパックに追加。スキン名にはユーザー名が自動入力されます。
- **スリムモデルの自動判別** — スキン追加時に腕の幅（スリム／クラシック）を自動判別。判別結果は手動で修正可能。
- **スキンごとの設定** — 各スキンの表示名とモデルタイプを個別にカスタマイズ可能。
- **ワンクリックエクスポート** — `manifest.json`、`skins.json`、スキン PNG、中国語／英語の言語ファイル、固定のカバー画像 `static/pack_icon.png` を含む `.mcpack` を生成。ゲームにインポートするだけですぐ使えます。

## 使い方

1. ブラウザでページを開きます（https または localhost 環境が必要）。
2. 「スキンを追加」をクリックし、64x64 / 128x128 のスキン PNG を 1 枚以上選択します。
3. 下の入力欄にスキンパック名（エクスポートされるファイル名）を入力します。
4. 「.mcpack をエクスポート」をクリックし、ダウンロードしたファイルを Minecraft 統合版にインポートします。

## ローカル開発

```powershell
node serve.mjs   # https://localhost:5177 を起動（HTTP http://localhost:5176 はホスト名に応じてリダイレクト。ローカル SSL 証明書が必要）
node test-zip.mjs # zip 生成器のセルフテストを実行
```

## 技術スタック

- [MDUI 2](https://www.mdui.org/) — Material Design 3 コンポーネントライブラリ
- [skinview3d](https://github.com/bs-community/skinview3d) — Minecraft スキンの 3D 描画
- 依存ゼロの zip 生成器を内蔵（`static/js/zip.js`）。ビルド手順や npm 依存は不要

## ライセンス

本プロジェクトは [MIT License](../LICENSE) で公開されています。
