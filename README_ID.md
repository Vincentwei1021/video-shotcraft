<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo-mark-reverse.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/brand/logo-mark.svg">
  <img alt="logo video-shotcraft" src="./assets/brand/logo-mark.svg" width="96" height="96">
</picture>

# video-shotcraft

<a href="#support"><img src="https://img.shields.io/badge/%E2%98%95%20Support%20author-16803C?style=for-the-badge" alt="☕ Dukung pembuatnya" height="32"></a>

[English](README.md) | [中文](README_CN.md) | [繁體中文](README_TW.md) | [日本語](README_JA.md) | [Русский](README_RU.md) | [Türkçe](README_TR.md) | [العربية](README_AR.md) | **Bahasa Indonesia**

[![Galeri](https://img.shields.io/badge/Gallery-live%20previews-d3923c)](https://vincentwei1021.github.io/video-shotcraft/) <a href="#wechat-community"><img src="https://img.shields.io/badge/WeChat%20community-07C160?style=flat&amp;logo=wechat&amp;logoColor=white" alt="Komunitas WeChat" height="20"></a>
[![Showcase](https://img.shields.io/badge/Showcase-community%20videos-7c3aed)](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

[![Bintang GitHub](https://img.shields.io/github/stars/Vincentwei1021/video-shotcraft)](https://github.com/Vincentwei1021/video-shotcraft/stargazers)
[![Lisensi](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-d97757)](SKILL.md)
[![Codex](https://img.shields.io/badge/Codex-skill-10a37f)](SKILL.md)
[![AtomGit Star](https://atomgit.com/VincentWei/video-shotcraft/star/badge.svg)](https://atomgit.com/VincentWei/video-shotcraft)

<a href="https://trendshift.io/repositories/88911?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-88911" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/88911" alt="Vincentwei1021%2Fvideo-shotcraft | Trendshift" width="250" height="55"/></a>

<img src="./assets/readme/cover.webp" width="100%" alt="Enam shot Galeri, kiri ke kanan, atas ke bawah: graze-face-tour, logo-shrink-wordmark-lockup, panel-grid-moves, product-card-progressive-assemble, space-camera-moves · exploded-view, spotlight-hero-card">

[**▶ Lihat semua 150 shot di Galeri**](https://vincentwei1021.github.io/video-shotcraft/) · [**🎬 Tonton Showcase**](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

</div>

## Cara kerjanya

Bilang ke Claude Code atau Codex "buatkan promo untuk produkku". Agennya menangkap halaman aslimu,
memilih shot dari pustaka resep gerak yang sudah disetel, menyusun storyboard filmnya, menganimasikannya dengan
[Remotion](https://www.remotion.dev/), memotongnya mengikuti ketukan, menambahkan sound design, memeriksa setiap frame, lalu menyerahkan
MP4 jadi yang masih bisa kamu edit.

Ini bukan generator video. Setiap frame digambar oleh kode dari tangkapan layar dan teksmu sendiri, jadi hasilnya
tajam, sesuai merek, dan sepenuhnya bisa diedit.

**Alur kerjanya**

![Loop alur kerja delapan detik: produk → tangkap halaman asli → storyboard dengan kartu resep shot → animasikan di Remotion → sinkron ketukan dan sound design → render dan QA frame → MP4, Motion Workbench, dan draf JianYing](assets/readme/workflow.gif)

## Yang baru

> [!IMPORTANT]
> ### 🎬 2026-10 · Pembaruan pustaka shot
> Semua 216 demo dipoles dan ditinjau. Versi terbaiknya kini membentuk
> **124 kartu / 150 shot**, dengan pratinjau Galeri baru dan branding video-shotcraft.

- **2026-09 · [Motion Workbench](#motion-workbench).** Lanjutkan mengedit film yang sudah diserahkan di editor browser bergaya CapCut.
- **2026-08 · [video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft)**, saudara
  video narasi: naskah + voiceover masuk, setiap ketukan gerak terkunci ke suara
  ([78 pratinjau narasi](https://vincentwei1021.github.io/video-talkcraft/)).
- **2026-08 · Ekspor JianYing (CapCut CN).** Film final menjadi draf JianYing yang bisa diedit: klip per shot,
  trek caption asli, trek SFX/BGM terpisah. Terverifikasi di JianYing Pro 11.2 untuk macOS
  ([panduan](references/jianying-export.md)).

## ❤️ Sponsor

<table>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_id"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/sponsors/hiapi-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/sponsors/hiapi-logo-light.svg">
    <img src="./assets/readme/sponsors/hiapi-logo-light.svg" width="180" alt="logo HiAPI">
  </picture></a><br>
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_id"><b>HiAPI</b></a>
</td>
<td>
  <p><b>HiAPI | Gambar, B-roll, Voiceover, Musik &amp; SFX untuk Promomu, Semua dalam Satu API Key</b></p>
  <p>video-shotcraft menangani shot dan geraknya. HiAPI menyediakan apa pun yang masih kurang dari promomu. Hubungkan <b>hosted MCP</b> HiAPI (<code>https://mcp.hiapi.sh/mcp</code>) ke Claude Code atau Codex dan buat aset sambil jalan, tanpa akun terpisah untuk alat gambar, video, dan audio.</p>
  <p>🖼️ <b>Gambar &amp; latar</b>: Seedream 5.5 (mulai &#36;0.0156/gambar), Nano Banana 3 (mulai &#36;0.0286/gambar), GPT Image 2.6<br>
  🎬 <b>B-roll</b>: Seedance 2.0-mini (mulai &#36;0.0177/detik), Kling 4.5 (mulai &#36;0.0631/detik), Veo 3.1<br>
  🎙️ <b>Voiceover &amp; SFX</b>: ElevenLabs (efek suara &#36;0.0029/detik)<br>
  🎵 <b>Musik</b>: MiniMax Music 3 (sekitar &#36;0.16 per menit)</p>
  <p>150+ model dalam satu saldo. Bayar sesuai pakai, tanpa biaya bulanan, dan <b>tugas yang gagal dikembalikan otomatis</b>.</p>
  <p>🎁 <b>Eksklusif video-shotcraft</b>: daftar lewat <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_id">tautan ini</a> untuk <b>200 kredit gratis</b>, plus <b>tambahan 5% pada top-up pertamamu</b> (bagian tambahan dibatasi &#36;5), di atas bonus standar HiAPI hingga 12%.</p>
  <p><a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_id">Coba HiAPI →</a></p>
</td>
</tr>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://aws.amazon.com/"><img src="./assets/readme/sponsors/aws.svg" width="200" alt="logo AWS"></a><br>
  <a href="https://aws.amazon.com/"><b>AWS</b></a>
</td>
<td>
  <p>Amazon Web Services (AWS) menyediakan layanan cloud computing yang andal dan skalabel, termasuk komputasi, penyimpanan, dan AI.</p>
  <p><a href="https://aws.amazon.com/">Jelajahi AWS →</a></p>
</td>
</tr>
</table>

## Instalasi

Dibuat dan disetel untuk Claude Code dan Codex. Cara paling sederhana adalah memberikan tautannya ke agenmu:

```text
Install this skill for me: https://github.com/Vincentwei1021/video-shotcraft
```

Atau dengan CLI [skills](https://skills.sh/):

```bash
npx skills add Vincentwei1021/video-shotcraft
```

Atau manual:

```bash
git clone https://github.com/Vincentwei1021/video-shotcraft.git
cd video-shotcraft
ln -s "$(pwd)" ~/.claude/skills/video-shotcraft   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/video-shotcraft    # Codex
```

Di Tiongkok daratan, clone dari mirror AtomGit jika GitHub lambat:
`git clone https://atomgit.com/VincentWei/video-shotcraft.git`.

## Penggunaan

Cukup jelaskan filmnya. Tidak perlu perintah khusus.

| Bilang | Yang terjadi |
|---|---|
| `Use video-shotcraft to make a promo for my product.` | Agen memperkenalkan template Ink Press dan menanyakan apakah mau memakainya, lalu menangkap halamanmu dan membangun filmnya |
| `Make a launch film for this repo with the Ink Press template.` | Jalur tercepat: tangkapan layar, teks, dan logomu dimasukkan ke template yang sudah tervalidasi |
| `Use the deck-deal-flyin and row-embed shot cards to present this feature.` | Kamu memilih shot berdasarkan nama (salin namanya langsung dari Galeri) |
| `Design a product close-up inspired by spotlight-hero-card.` | Satu shot, disesuaikan dengan produkmu |

## Pustaka shot

124 kartu resep dalam 10 kategori, total 150 shot. Cari, saring, dan salin nama kartu di
[Galeri](https://vincentwei1021.github.io/video-shotcraft/).

<table>
<tr>
<td align="center" width="50%"><b>Opening & Brand</b> · 11 shot<br><img src="./assets/readme/examples/opening.webp" width="100%" alt="text-as-mask: dasbor terlihat melalui huruf raksasa"><br><sub>text-as-mask: produk terlihat melalui judul</sub></td>
<td align="center" width="50%"><b>Camera</b> · 13 shot<br><img src="./assets/readme/examples/camera.webp" width="100%" alt="exploded-view: halaman miring dalam 3D dan bagian-bagiannya beterbangan"><br><sub>exploded-view: halaman miring dan terurai</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Transitions</b> · 19 shot<br><img src="./assets/readme/examples/transition.webp" width="100%" alt="card-flock-tumble: kartu-kartu berguling membentuk kata raksasa"><br><sub>card-flock-tumble: kawanan kartu menjadi headline</sub></td>
<td align="center" width="50%"><b>Typography</b> · 25 shot<br><img src="./assets/readme/examples/typography.webp" width="100%" alt="flying-words: kata-kata fitur terbang melalui terowongan"><br><sub>flying-words: terowongan kata berakhir menjadi motto</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>UI Entrance</b> · 22 shot<br><img src="./assets/readme/examples/ui-entrance.webp" width="100%" alt="card-stack: kipas kartu resep dibagikan"><br><sub>card-stack: kipas kartu dibagikan ke tempatnya</sub></td>
<td align="center" width="50%"><b>Interaction</b> · 13 shot<br><img src="./assets/readme/examples/interaction.webp" width="100%" alt="palette-theme-ripple: perubahan tema beriak ke seluruh aplikasi"><br><sub>palette-theme-ripple: tema baru beriak ke seluruh UI</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Data</b> · 9 shot<br><img src="./assets/readme/examples/data.webp" width="100%" alt="axis-rescale-shock: grafik melonjak dan sumbunya menyesuaikan skala"><br><sub>axis-rescale-shock: lonjakan mematahkan sumbu</sub></td>
<td align="center" width="50%"><b>Light & Emphasis</b> · 23 shot<br><img src="./assets/readme/examples/effects.webp" width="100%" alt="spotlight-sweep: sorotan lampu mengungkap judul"><br><sub>spotlight-sweep: lampu panggung menemukan judul</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Rhythm</b> · 8 shot<br><img src="./assets/readme/examples/rhythm.webp" width="100%" alt="paparazzi-flash: tiga kilatan memotong antar-crop"><br><sub>paparazzi-flash: tiga kilatan, tiga crop, satu angka</sub></td>
<td align="center" width="50%"><b>Outro</b> · 7 shot<br><img src="./assets/readme/examples/outro.webp" width="100%" alt="input-morph-assemble: kotak input menjadi logo"><br><sub>input-morph-assemble: kotak chat membangun logo</sub></td>
</tr>
</table>

Setiap kartu berada di `references/shots/<category>/<card>.md`, dengan implementasi Remotion-nya di
`demos/<category>/<card>/` (lihat [demos/README.md](demos/README.md) untuk cara menghubungkannya ke proyekmu).

## Motion Workbench

Setelah penyerahan, skill membuka editor bergaya CapCut di browser-mu
(`node workbench/scripts/open.mjs <project>`). Filmnya terbagi menjadi trek shot, transisi, caption, dan SFX
persis seperti dibuat. Pilih shot apa pun untuk mengedit teks, ukuran font, dan warnanya, memindahkan, memotong, atau mengatur speed-ramp klip,
menyeret salah satu dari 150 shot pustaka, lalu ekspor dengan Remotion. Pratinjau dan render identik per frame.

![Motion Workbench](workbench/docs/overview.png)

[Panduan Workbench, setiap panel dengan tangkapan layar](workbench/GUIDE.md) (Bahasa Mandarin) ·
[Kontrak integrasi](references/workbench.md)

## Yang kamu dapatkan

| Keluaran | Detail |
|---|---|
| Film final | `MP4`, 1920×1080, 30 fps, h264, dengan musik dan sound design |
| Proyek Remotion | Kode sumber lengkap film-mu: setiap shot adalah komponen React yang bisa diubah kamu atau agen |
| Motion Workbench | Terbuka setelah penyerahan: trek, inspector, retime, ganti shot, ekspor ([detail](#motion-workbench)) |
| Draf JianYing | Opsional: proyek JianYing (CapCut CN) yang bisa diedit dengan klip per shot, caption, dan trek audio |
| Publikasi sosial | Opsional, saat kamu minta: publikasikan film jadi via Upload-Post ke TikTok, Instagram, YouTube, LinkedIn, X, dan lainnya. Konfirmasi caption dan platform, lalu dry-run sebelum posting ([panduan](references/publish-upload-post.md)) |

Juga di dalam paket: komponen Remotion yang bisa dipakai ulang (kamera halaman 2.5D, caption, flash cut, digit roll), alat pencarian/unduh SFX Freesound dan
5 trek BGM, skrip penangkapan halaman, dan metode produksinya sendiri (penangkapan, arahan visual, storyboard,
sound design, sinkron ketukan, QA final) di [references/](references/pipeline.md).

## Showcase

**Bagikan film-mu.** Membuat sesuatu dengan video-shotcraft?
[Kirimkan](https://github.com/Vincentwei1021/video-shotcraft/issues/new?template=showcase.yml) dengan
formulir issue Showcase. Setelah ditinjau, film itu muncul di
[halaman Showcase](https://vincentwei1021.github.io/video-shotcraft/showcase.html).

## Kebutuhan

| Kebutuhan | Untuk |
|---|---|
| Node.js dan npm | Rendering Remotion, template, dan workbench |
| ffmpeg / ffprobe | Pemeriksaan frame dan QA final |
| [uv](https://docs.astral.sh/uv/) | Hanya untuk analisis ketukan BGM (menjalankan skrip Python sekali pakai) |
| puppeteer | Hanya untuk penangkapan halaman; skrip penangkapan menginstalnya saat dibutuhkan |

Remotion mengunduh headless Chrome-nya sendiri pada render pertama. Teruji di macOS; Linux bekerja dengan catatan di bawah.

<details>
<summary><b>Catatan Linux headless / CI</b></summary>

Rendering di mesin Linux headless (teruji: 2 core, Node 22) menabrak tiga tembok:

1. **Batas concurrency.** `remotion still/render` gagal dengan "Maximum for --concurrency is 2" di mesin
   core rendah. Berikan `--concurrency=1`.
2. **Penghapusan headless lama.** Chrome/Chromium terbaru menghapus mode headless lama, jadi mengarahkan Remotion ke
   Chromium sistem gagal diluncurkan. Gunakan binary chrome-headless-shell, bukan Chrome penuh.
3. **CDN terblokir.** Jika remotion.media tidak terjangkau (umum di Tiongkok daratan), unduhan headless-shell otomatis
   gagal. Berikan `--browser-executable=<path-ke-chrome-headless-shell-lokal>`.

Dengan tiga flag ini, render frame dari template bawaan bekerja.

</details>

<details>
<summary><b>Struktur repositori</b></summary>

```text
video-shotcraft/
├── SKILL.md                 # Titik masuk agen dan aturan produksi inti
├── references/
│   ├── pipeline.md          # Alur kerja produksi ujung ke ujung
│   ├── shots/               # 124 kartu resep shot dalam 10 kategori fungsional
│   ├── sequences/           # Struktur video penuh dan pola urutan yang bisa dipakai ulang
│   ├── aesthetic-rules.md   # Kriteria QA visual
│   ├── music-beat-sync.md   # Analisis BGM dan metodologi sinkron ketukan
│   ├── sound-design.md      # Panduan dan contoh sound design
│   ├── sfx-sourcing.md      # Pencarian, unduhan, analisis, dan kredit Freesound
│   ├── jianying-export.md   # Panduan ekspor proyek JianYing (CapCut CN)
│   ├── publish-upload-post.md # Publikasi sosial opsional (API Upload-Post)
│   └── workbench.md         # Motion workbench: kontrak manifest + aturan editabilitas
├── demos/                   # Implementasi referensi Remotion (kategori yang sama)
├── gallery/                 # Galeri pratinjau gerak statis
├── template/                # Template video lengkap yang bisa dijalankan
├── jianying-export/         # Penginstal draf JianYing (teruji mac / belum teruji win)
├── publish/                 # Penerbit sosial opsional (Python stdlib saja) + tes offline
├── workbench/               # Motion workbench pasca-penyerahan (Vite + Remotion Player)
└── assets/
    ├── lib/                 # Komponen Remotion yang bisa dipakai ulang
    ├── scripts/             # Penangkapan halaman + CLI Freesound dan tes offline
    └── audio/
        └── bgm/             # 5 pilihan BGM; SFX diunduh per proyek
```

Untuk alur kerja lengkap lihat [SKILL.md](SKILL.md), [pipeline produksi](references/pipeline.md), dan
[kriteria QA visual](references/aesthetic-rules.md).

</details>

## Audio dan aset

SFX berasal langsung dari [Freesound](https://freesound.org), diunduh ke proyek setiap video.
Pustaka SFX bersama telah dihapus. [Panduan sourcing](references/sfx-sourcing.md) membahas pencarian,
penyaringan CC0 / CC BY, unduhan pratinjau MP3, pengukuran, dan manifest sumber/kredit. CLI Python
menggunakan pustaka standar; unduhan dan analisis membutuhkan FFmpeg. Tidak perlu API key.
[Sound design](references/sound-design.md) membahas timing dan mixing. Template mempertahankan audio historis tetapnya untuk pemutaran dan pemeriksaan regresi; video produk baru mengambil SFX-nya dari Freesound.
Pilihan BGM tetap di `assets/audio/bgm/`.

Tangkapan layar produk yang dibundel dengan template adalah aset demonstrasi. Ganti dengan tangkapan layar
produkmu sebelum menerbitkan, dan periksa apakah ada data produk, pelanggan, atau pribadi yang perlu dianonimkan.

## Lisensi

- Kode dan dokumentasi: [Apache-2.0](LICENSE).
- Audio Freesound: setiap file di bawah lisensi tercatatnya; simpan manifest proyek dan terbitkan kredit CC BY yang diwajibkan.
- BGM: lihat [ATTRIBUTION.md](assets/audio/ATTRIBUTION.md). Audio historis template: lihat [kredit template](template/public/audio/ATTRIBUTION.md).
- [Remotion](https://www.remotion.dev/) memiliki
  [lisensinya sendiri](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md): gratis untuk individu dan tim
  kecil, perusahaan mungkin membutuhkan lisensi berbayar.

## Ucapan terima kasih

Banyak resep disuling dengan mempelajari bahasa gerak film produk resmi yang luar biasa, termasuk
promo dari **ClickUp, Perplexity, Slack, Notion, Figma, Framer, Bear, Raycast, Pitch, Miro, Superhuman, dan
Loom**. Kartu-kartunya mendokumentasikan teknik (timing, easing, koreografi) yang diimplementasikan ulang dari nol; tidak ada rekaman,
karya seni, atau aset merek dari film-film ini yang disertakan. Semua merek dagang milik pemiliknya, dan tidak ada
perusahaan ini yang berafiliasi dengan atau mendukung proyek ini.

Alur kerja sourcing Freesound terinspirasi oleh **[vibe-motion/sound](https://github.com/vibe-motion/sound)**.
Terima kasih kepada para pembuatnya karena membagikan pendekatan memilih suara berdasarkan deskripsi sumber, durasi,
jumlah unduhan, jumlah rating, dan lisensi. CLI pencarian/unduhan Video Shotcraft diimplementasikan secara independen.

Terima kasih juga kepada **[Remotion](https://www.remotion.dev/)**, yang menggerakkan setiap demo dan template di sini;
**[Freesound](https://freesound.org)** dan para kontributornya untuk SFX proyek;
**[Mixkit](https://mixkit.co/)** untuk BGM dan audio historis template; komunitas game-feel
dan animasi yang prinsip terbitnya memberi masukan untuk beberapa kartu; dan **Claude Code**, yang dengannya pustaka ini
dibangun, diiterasi, dan di-QA menggunakan alur kerja yang sama dengan yang diajarkan skill ini.

<a id="support"></a>

## ☕ Dukung proyek ini

Jika proyek ini membantumu, silakan belikan saya kopi dan dukung pengembangan serta pemeliharaannya yang berkelanjutan.

<a href="https://ko-fi.com/vincentwei"><img src="https://storage.ko-fi.com/cdn/kofi2.png?v=6" alt="Belikan kopi di Ko-fi" height="40"></a>

Tip sekali bayar di Ko-fi dengan kartu atau PayPal. Di Tiongkok daratan? Gunakan WeChat di bawah:

<img src="assets/wechat-sponsor.jpg" alt="Kode QR sponsor WeChat" width="280">

Pindai dengan WeChat; jumlah berapa pun dihargai. Di ponsel, simpan gambarnya dan pilih dari albummu di fitur Pindai WeChat.

Sponsor sepenuhnya opsional. Bintang, masukan, dan berbagi sama disambutnya. Sponsor tidak mengubah ketentuan lisensi proyek ini.

## Ikuti saya

<p>
  <a href="https://x.com/VincentWei93"><img alt="Ikuti Vincent di X" src="https://img.shields.io/badge/X-Follow_Me-000000?style=for-the-badge&logo=x&logoColor=white"></a>
  <a href="https://www.douyin.com/user/MS4wLjABAAAAK1pkjBxilk2Oi_9h_vFyD-lTAu9CTlvhmOtkosDvvxg"><img alt="Ikuti Vincent di Douyin" src="https://img.shields.io/badge/Douyin-Follow_Me-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>
  <a href="https://xhslink.cn/m/At9iP2d5C1V"><img alt="Ikuti Vincent di Red Note" src="https://img.shields.io/badge/Red_Note-Follow_Me-FF2442?style=for-the-badge&logo=xiaohongshu&logoColor=white"></a>
</p>

## Riwayat bintang

<a href="https://www.star-history.com/?repos=Vincentwei1021%2Fvideo-shotcraft&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&theme=dark&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <img alt="Grafik Riwayat Bintang" src="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
  </picture>
</a>

<a id="wechat-community"></a>

## 💬 Komunitas WeChat

Untuk bergabung dengan komunitas AI Vincent, pindai kode QR di bawah dengan WeChat dan tambahkan "宇宙常数" sebagai kontak. Akun ini kemudian akan mengundangmu ke grup untuk mengobrol tentang aplikasi AI, coding, dan pembuatan video.

<a href="assets/wechat-group.png?v=contact-eb806142-v2"><img src="assets/wechat-group.png?v=contact-eb806142-v2" alt="Kode QR WeChat untuk menambahkan 宇宙常数 sebagai kontak" width="400"></a>

Kode QR ini menambahkan kontak; tidak langsung bergabung ke grup. Di ponsel, simpan gambarnya, lalu buka fitur Pindai WeChat dan pilih dari albummu.

Jika kamu kesulitan menambahkan kontak atau bergabung ke grup, [hubungi Vincent di X](https://x.com/VincentWei93).
