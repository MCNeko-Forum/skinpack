# Pembuat Skin Pack Minecraft Bedrock

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | **Bahasa Indonesia** | [Deutsch](README_DE.md)

**Demo online**: <https://www.mcneko.com/tools/skinpack/>

Alat pembuat skin pack Minecraft Bedrock Edition murni frontend: pratinjau skin di browser, kelola daftar skin, dan ekspor skin pack `.mcpack` siap impor ke game dengan sekali klik — tanpa perlu memasang program apa pun.

## Fitur

- **Pratinjau skin 3D** — Rendering real-time berbasis skinview3d, mendukung lapisan dalam dan luar, seret untuk memutar, gulir untuk zoom, dilengkapi animasi berjalan.
- **Manajemen banyak skin** — Tambahkan beberapa berkas PNG sekaligus; area tampilan atas menampilkan satu skin dalam satu waktu, beralih dengan panah kiri/kanan.
- **Impor nama pemain** — Masukkan nama pemain Java Edition untuk mengunduh skin secara online dan menambahkannya ke pack; nama skin otomatis terisi dengan nama pemain.
- **Deteksi otomatis model ramping** — Deteksi lebar lengan (ramping / klasik) saat menambahkan skin; hasilnya dapat dikoreksi secara manual.
- **Pengaturan per skin** — Sesuaikan nama tampilan dan jenis model untuk setiap skin.
- **Ekspor sekali klik** — Menghasilkan `.mcpack` berisi `manifest.json`, `skins.json`, PNG skin, berkas bahasa Tionghoa/Inggris, dan gambar sampul tetap `static/pack_icon.png`, siap diimpor ke game.

## Cara penggunaan

1. Buka halaman di browser (perlu lingkungan https atau localhost).
2. Klik "Impor skin" dan pilih satu atau beberapa PNG skin 64x64 / 128x128.
3. Masukkan nama skin pack di bawah (juga menjadi nama berkas ekspor).
4. Klik "Ekspor .mcpack" lalu impor berkas yang diunduh ke Minecraft Bedrock Edition.

## Pengembangan lokal

```powershell
node serve.mjs   # Menjalankan https://localhost:5177 (HTTP http://localhost:5176 dialihkan berdasarkan nama host; memerlukan sertifikat SSL lokal)
node test-zip.mjs # Menjalankan uji mandiri generator zip
```

## Teknologi

- [MDUI 2](https://www.mdui.org/) — pustaka komponen Material Design 3
- [skinview3d](https://github.com/bs-community/skinview3d) — rendering 3D skin Minecraft
- Generator zip bawaan tanpa dependensi (`static/js/zip.js`), tanpa langkah build, tanpa dependensi npm

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](../LICENSE).
