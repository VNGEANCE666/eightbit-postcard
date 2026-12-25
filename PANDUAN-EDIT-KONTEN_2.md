# Panduan Edit Konten v2 — Kartu Ulang Tahun Siti Farida Lv.23

Project ini sekarang berupa **satu kartu ucapan 8-bit interaktif**, bukan game.  
Sumber konten tunggal ada di `src/data/card.ts:101`. Semua teks di bawah bisa diganti bebas untuk Farida.

Setelah edit, jalankan `npm run build`. Untuk cek lokal: `npm run dev`.

## Alur singkat

1. Cover / segel: tekan `BUKA KARTU`.
2. Di dalam kartu ada 4 tab: `SURAT`, `GALERI`, `CATATAN ISENG`, `KUPON`.
3. Toggle `BGM`, `SFX`, dan `CRT` tersedia di cover maupun di header kartu.
4. Klaim kupon tersimpan otomatis di localStorage browser.

## 1. Identitas: `CARD` — `src/data/card.ts:102-103`

| Field | Nilai saat ini | Dipakai untuk |
| --- | --- | --- |
| `recipient` | `SITI FARIDA` | Badge identitas di cover & header kartu |
| `level` | `LV. 23` | Badge level di cover & header kartu |

Typo note: "Badar" should be "Badge". Need fix later. I typoed. Let's correct now before writing? We haven't written yet? I'm composing. Need ensure final content correct.

Continue.

## 2. Toggle: `CARD.controls` — `src/data/card.ts:104-111`

| Field | Nilai saat ini | Muncul saat |
| --- | --- | --- |
| `bgmOn` | `BGM ON` | Chiptune menyala |
| `bgmOff` | `BGM OFF` | Chiptune mati |
| `sfxOn` | `SFX ON` | Efek suara interaksi menyala |
| `sfxOff` | `SFX OFF` | Efek suara interaksi mati |
| `crtOn` | `CRT ON` | Scanline CRT menyala |
| `crtOff` | `CRT OFF` | Scanline CRT mati |

Default: BGM **mati**, SFX **menyala**, CRT **mati**. Mematikan SFX tidak mematikan BGM.

## 3. Cover / segel: `CARD.cover` — `src/data/card.ts:112-122`

| Field | Nilai saat ini |
| --- | --- |
| `eyebrow` | `UNTUK PLAYER 2 // LEVEL 23` |
| `title` | `SELAMAT ULANG TAHUN, FARIDA!` |
| `subtitle` | `Ada satu kartu kecil berisi surat, empat kenangan, tiga catatan iseng, dan tiga voucher yang tinggal kamu klaim.` |
| `avatarSrc` | `/sprites/avatar-farida.svg` |
| `avatarAlt` | `Avatar pixel Siti Farida` |
| `sealButton` | `BUKA KARTU` |
| `hint` | `Tekan segelnya dulu ya, baru lanjut ke dalam.` |
| `stamp` | `SEALED WITH 8-BIT LOVE` |

Ganti `avatarSrc` jika pakai foto/sprite lain. `hint` dan `stamp` bebas jadi kalimat sendiri.

## 4. Header dalam kartu: `CARD.cardHeader` — `src/data/card.ts:123-127`

| Field | Nilai saat ini |
| --- | --- |
| `title` | `HAPPY 23RD, FARIDA!` |
| `subtitle` | `Kartu ini buat damai bukan karena aku salah, tapi males aja denger kamu marah-marah.` |
| `tabHint` | `PILIH HALAMAN` |

`tabHint` dipakai sebagai label aksesibilitas tablist.

## 5. Tab Surat: `CARD.letter` — `src/data/card.ts:128-143`

| Field | Nilai saat ini |
| --- | --- |
| `tabLabel` | `SURAT` |
| `badge` | `BIRTHDAY LETTER // LV.23` |
| `date` | `21 DESEMBER 2026` |
| `title` | `Untuk Pacarku yang baru naik level` |
| `replayButton` | `ULANG TYPEWRITER` |

Isi `body` — `src/data/card.ts:133`:

```text
ndok,

Selamat ulang tahun ke-23. Aku masih ingat wajahmu yang selalu kesal ketika aku tanya mau kado apa, mungkin do'a kado paling mahal yang bisa aku kasih ke kamu.

Di umur 23 ini, semoga kamu makin berani bilang apa yang kamu mau, makin mudah dimaafkan kalau Mode Ngambek muncul, dan selalu punya orang yang siap nemenin kalau kamu pengen berkeluh kesah.

Terima kasih sudah jadi bagian yang hangat di banyak hari biasa. Semoga level 23 ini bawa rezeki, kesehatan, dan lebih banyak alasan untuk senyum.
```

Isi `signature` — `src/data/card.ts:141`:

```text
penuh cinta, dari abank ganteng brewok berumur matang
Rifqi Fairuzzabady (si gantenk kalem)
```

Catatan: `body` dan `signature` memakai newline asli; `src/components/LetterTab.tsx:54` memberi `whitespace-pre-line` pada signature agar baris kedua turun ke bawah. Kecepatan typewriter 45 ms/karakter di `src/components/LetterTab.tsx:18` (ubah angka ini untuk lebih lambat/cepat). Tombol `ULANG TYPEWRITER` mengulang animasi dari awal. Jika `prefers-reduced-motion` aktif, teks langsung tampil penuh.

## 6. Tab Galeri: `CARD.gallery` — `src/data/card.ts:144-186`

| Field | Nilai saat ini |
| --- | --- |
| `tabLabel` | `GALERI` |
| `title` | `EMPAT KENANGAN` |
| `subtitle` | `Empat adegan kecil yang masih sering muncul di ingatan.` |

Daftar `memories` — `src/data/card.ts:148`:

| `id` | `tag` | `title` | `imageSrc` | `imageAlt` | `caption` |
| --- | --- | --- | --- | --- | --- |
| `awal-ketemu` | `SAVE POINT #01` | Awal yang polos | `/sprites/stage-ketemu.svg` | Ilustrasi piksel pertemuan pertama di tangga masjid sekolah | Pertama kali namaku dijual oleh teman kelasku untuk dikenalkan kepada wanita cantik yang baru turun dari tangga masjid. |
| `hujan-di-warung` | `INDOMIE QUEST` | nunggu pesenan mie | `/sprites/stage-seblak.svg` | Ilustrasi warung tempat jualan mie dan snack | Obrolan yang berlanjut ketika secara tidak sengaja kita menunggu pesanan mie di warung ibu. |
| `pulang-bareng` | `PDKT masa PKL` | menjemput pulang setelah melaksanakan PKL | `/sprites/stage-ngambek.svg` | Ilustrasi piksel bonceng berdua diatas motor | Sore yang indah bisa membawa bidadari cantik nan wangi pulang dari sekolah |
| `level-18` | `THAT DAY` | Level 18 | `/sprites/stage-favorit.svg` | Ilustrasi piksel kue ulang tahun level 18 | Ulang tahun pertamamu yang aku rayakan. |

Field opsional per memory (jika ada): `instagramUrl` (URL post) dan `instagramLabel` (teks tombol).

`id` harus unik. `imageSrc` boleh diganti ke JPG/PNG/WebP asli asal path di `public/` diperbarui.

## 7. Tab Catatan Iseng: `CARD.notes` — `src/data/card.ts:187-212`

| Field | Nilai saat ini |
| --- | --- |
| `tabLabel` | `CATATAN ISENG` |
| `title` | `TIGA CATATAN ISENG` |
| `subtitle` | `Balik chip-nya satu per satu. Isinya receh, tapi jujur.` |
| `hint` | `Klik chip untuk membuka catatan.` |

Daftar `chips` — `src/data/card.ts:192`:

| `id` | `chipLabel` | `speaker` | `text` |
| --- | --- | --- | --- |
| `note-1` | `NOTE #1` | `PLAYER 1` | Kamu bilang gak mau ribet kalau lagi maen keluar, tapi kalau sudah ada pilihan jajan bisa mikir 30 menit nunggunya. saya menghormati konsistensi ini. |
| `note-2` | `NOTE #2` | `SISTEM` | Penghargaan terbuka: 23 tahun bertahan dengan sabar, lucu, dan tetap gamau dibilang pemarah meski kerjaannya marah-marah. |
| `note-3` | `NOTE #3` | `RAHASIA` | Apapun tantangan tahun ini, kamu gak jalan sendirian. Selamat ulang tahun, Sayang. |

Chip bisa dibuka-tutup berulang kali. Status chip **tidak** disimpan permanen.

## 8. Tab Kupon: `CARD.coupons` — `src/data/card.ts:213-246`

| Field | Nilai saat ini |
| --- | --- |
| `tabLabel` | `KUPON` |
| `title` | `TIGA KUPON SAKTI` |
| `subtitle` | `Klaim salah satu—atau semuanya. Statusnya tersimpan di browser ini.` |
| `claimButton` | `KLAIM KUPON` |
| `claimedButton` | `SUDAH DIKLAIM` |
| `savedHint` | `Tandanya tersimpan otomatis, jadi bisa dibuka lagi nanti.` |

Daftar `vouchers` — `src/data/card.ts:220`:

| `id` | `code` | `title` | `description` | `terms` |
| --- | --- | --- | --- | --- |
| `makan-malam` | `KUPON #01` | TRAKTIRAN MAKAN MALAM | Makan di tempat yang kamu pilih. Tidak ada protes walau harganya bikin dompet sedikit menangis. | Berlaku 1x, kapan saja. |
| `jatah-cukur-brewok` | `KUPON #02` | LISENSI CUKUR BREWOK | Hak veto resmi buat nyuruh aku cukur brewok dan kumis sampai licin—meski risikonya wajahku jadi kelihatan lima tahun lebih muda. | Berlaku 1x; dilarang protes kalau hasilnya bikin pangling. |
| `pass-maaf` | `KUPON #03` | PASS MAAF | Satu kartu pengampunan resmi kalau aku yang salah. Bisa dipakai tanpa syarat. | Berlaku 24 jam setelah diklaim. |

`id` kupon dipakai sebagai penanda tersimpan. **Jangan ubah `id` kupon lama** kalau ingin klaim lama tetap terbaca; kalau terpaksa ganti, klaim lama akan dianggap baru.

## 9. Footer — `src/data/card.ts:247`

| Field | Nilai saat ini |
| --- | --- |
| `footer` | `DIBUAT UNTUK SITI FARIDA // LV.23 // 8-BIT LOVE` |

## 10. Urutan tab: `CARD_TABS` — `src/data/card.ts:250-255`

| Urutan | `id` | Label diambil dari |
| --- | --- | --- |
| 1 | `surat` | `CARD.letter.tabLabel` |
| 2 | `galeri` | `CARD.gallery.tabLabel` |
| 3 | `catatan` | `CARD.notes.tabLabel` |
| 4 | `kupon` | `CARD.coupons.tabLabel` |

Label tab tidak perlu diedit di dua tempat. Ubah `tabLabel` di objek terkait, label tab otomatis ikut.

## 11. Metadata & preview WhatsApp: `index.html`

| Baris | Tag | Nilai saat ini |
| --- | --- | --- |
| 7 | `<title>` | `Selamat Ulang Tahun, Farida! — Kartu 8-Bit Lv.23` |
| 8-11 | `meta description` | `Sebuah kartu ucapan 8-bit untuk Siti Farida: surat, galeri kenangan, catatan iseng, dan kupon yang bisa diklaim.` |
| 12 | `meta robots` | `noindex, nofollow` — tetap dipertahankan |
| 13 | `meta theme-color` | `#12101A` |
| 16-19 | Google Fonts | `Press Start 2P`, `Silkscreen`, `VT323` |
| 20 | `og:type` | `website` |
| 21 | `og:title` | `Selamat Ulang Tahun, Farida! — Kartu 8-Bit Lv.23` |
| 22-25 | `og:description` | `Kartu ulang tahun 8-bit untuk Siti Farida Lv.23. Ada surat, empat kenangan, tiga catatan iseng, dan tiga kupon.` |
| 26 | `og:url` | `https://farida-lv23.vercel.app/` — ganti setelah deploy |
| 27 | `og:image` | `https://farida-lv23.vercel.app/og-banner.png` — ganti setelah deploy |
| 28-29 | `og:image:width/height` | `1200` / `630` |
| 30-33 | `og:image:alt` | `Kartu ucapan 8-bit Selamat Ulang Tahun Siti Farida Level 23` |
| 34 | `twitter:card` | `summary_large_image` |

## 12. Aset yang masih dipakai

| Path | Dipakai di |
| --- | --- |
| `public/sprites/farida.jpeg` | Cover, lewat `CARD.cover.avatarSrc` |
| `public/sprites/stage-ketemu.svg` | Galeri memory `awal-ketemu` |
| `public/sprites/stage-seblak.svg` | Galeri memory `perang-seblak` |
| `public/sprites/stage-ngambek.svg` | Galeri memory `mode-ngambek` |
| `public/sprites/stage-favorit.svg` | Galeri memory `level-23` |
| `public/audio/bgm.mp3` | BGM loop saat toggle `BGM ON` (salinan `bgm.mpeg`, isi MP3) |
| `public/favicon.svg` | Ikon tab browser |
| `public/og-banner.png` | Preview WhatsApp 1200x630 |

Sprite lama `avatar-farida.svg` tersimpan tapi tidak dipakai; `public/sprites/chest.svg` dan `public/icons.svg` sudah dihapus.

## 13. Audio & CRT

| File | Fungsi |
| --- | --- |
| `src/utils/chiptune.ts:1` | BGM loop dari `/audio/bgm.mp3` (fallback synth chiptune) + SFX Web Audio API |
| `src/App.tsx:8-26` | State `bgmOn`, `sfxOn`, `crtOn`, disinkronkan lewat `useEffect` ke synth |
| `src/index.css:30` | Overlay scanline CRT |
| `src/index.css:44-48` | Animasi `card-enter` dan `note-flip` dengan `steps()` |

Saat `BGM ON`, `chiptune.toggleBgm(true)` memutar `/audio/bgm.mp3` berulang via `HTMLAudioElement`. Jika file gagal dimuat atau `play()` ditolak browser, fallback otomatis ke melody chiptune bawaan—tidak pernah melempar error. SFX tetap memakai Web Audio API dan dibungkus `setSfxEnabled()`; saat `SFX OFF`, efek interaksi senyap tetapi BGM tetap bisa dinyalakan.

## 14. localStorage

| Key | Isi | Status |
| --- | --- | --- |
| `farida-lv23:claimed` | Array `id` kupon yang sudah diklaim | Masih dipakai — `src/App.tsx:12` |

Key lama berikut sudah **tidak dipakai lagi** dan bisa dihapus manual dari DevTools bila ingin bersih:

- `farida-lv23:coins`
- `farida-lv23:ngambek`
- `farida-lv23:chest-open`
- `farida-lv23:secrets`

Cara reset kupon: hapus `farida-lv23:claimed` di DevTools → Application → Local Storage, lalu refresh.

## 15. Peta komponen

| File | Peran |
| --- | --- |
| `src/components/CardCover.tsx` | Cover, segel `BUKA KARTU`, avatar, toggle |
| `src/components/BirthdayCard.tsx` | Header kartu, tablist, panel tab, footer |
| `src/components/CardControls.tsx` | Tombol BGM/SFX/CRT |
| `src/components/LetterTab.tsx` | Typewriter surat + tombol replay |
| `src/components/GalleryTab.tsx` | 4 memory card dari sprite |
| `src/components/NotesTab.tsx` | 3 chip yang bisa dibalik |
| `src/components/CouponsTab.tsx` | 3 kupon + status klaim |

File lama `HudHeader`, `HeroStart`, `StatsPanel`, `QuestMap`, `CoinMinigame`, `TreasureChest`, `PixelMeter`, `SectionHeading`, dan `src/data/quests.ts` sudah dihapus.
