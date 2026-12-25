export type TabId = 'surat' | 'galeri' | 'catatan' | 'kupon'

export interface ControlCopy {
  bgmOn: string
  bgmOff: string
  sfxOn: string
  sfxOff: string
  crtOn: string
  crtOff: string
}

export interface CoverCopy {
  eyebrow: string
  title: string
  subtitle: string
  avatarSrc: string
  avatarAlt: string
  sealButton: string
  hint: string
  stamp: string
}

export interface CardHeaderCopy {
  title: string
  subtitle: string
  tabHint: string
}

export interface LetterCopy {
  tabLabel: string
  badge: string
  date: string
  title: string
  body: string
  replayButton: string
  signature: string
}

export interface Memory {
  id: string
  imageSrc: string
  imageAlt: string
  tag: string
  title: string
  caption: string
  instagramUrl?: string
  instagramLabel?: string
}

export interface GalleryCopy {
  tabLabel: string
  title: string
  subtitle: string
  memories: Memory[]
}

export interface IsengNote {
  id: string
  chipLabel: string
  speaker: string
  text: string
}

export interface NotesCopy {
  tabLabel: string
  title: string
  subtitle: string
  hint: string
  chips: IsengNote[]
}

export interface Voucher {
  id: string
  code: string
  title: string
  description: string
  terms: string
}

export interface CouponsCopy {
  tabLabel: string
  title: string
  subtitle: string
  claimButton: string
  claimedButton: string
  savedHint: string
  vouchers: Voucher[]
}

export interface CardContent {
  recipient: string
  level: string
  controls: ControlCopy
  cover: CoverCopy
  cardHeader: CardHeaderCopy
  letter: LetterCopy
  gallery: GalleryCopy
  notes: NotesCopy
  coupons: CouponsCopy
  footer: string
}

export const CARD: CardContent = {
  recipient: 'SITI FARIDA',
  level: 'LV. 23',
  controls: {
    bgmOn: 'BGM ON',
    bgmOff: 'BGM OFF',
    sfxOn: 'SFX ON',
    sfxOff: 'SFX OFF',
    crtOn: 'CRT ON',
    crtOff: 'CRT OFF',
  },
  cover: {
    eyebrow: 'UNTUK PLAYER 2 // LEVEL 23',
    title: 'SELAMAT ULANG TAHUN, FARIDA!',
    subtitle:
      'Ada satu kartu kecil berisi surat, empat kenangan, tiga catatan iseng, dan tiga voucher yang tinggal kamu klaim.',
    avatarSrc: '/sprites/farida.jpeg',
    avatarAlt: 'Foto Siti Farida',
    sealButton: 'BUKA KARTU',
    hint: 'Tekan segelnya dulu ya, baru lanjut ke dalam.',
    stamp: 'SEALED WITH 8-BIT LOVE',
  },
  cardHeader: {
    title: 'HAPPY 23RD, FARIDA!',
    subtitle: 'Kartu ini buat damai bukan karena aku salah, tapi males aja denger kamu marah-marah.',
    tabHint: 'PILIH HALAMAN',
  },
  letter: {
    tabLabel: 'SURAT',
    badge: 'BIRTHDAY LETTER // LV.23',
    date: '21 DESEMBER 2026',
    title: 'Untuk Pacarku yang baru naik level',
    body: `ndok,

Selamat ulang tahun ke-23. Aku masih ingat wajahmu yang selalu kesal ketika aku tanya mau kado apa, mungkin do'a kado paling mahal yang bisa aku kasih ke kamu.

Di umur 23 ini, semoga kamu makin berani bilang apa yang kamu mau, makin mudah dimaafkan kalau Mode Ngambek muncul, dan selalu punya orang yang siap nemenin kalau kamu pengen berkeluh kesah.

Terima kasih sudah jadi bagian yang hangat di banyak hari biasa. Semoga level 23 ini bawa rezeki, kesehatan, dan lebih banyak alasan untuk senyum.`,
    replayButton: 'ULANG TYPEWRITER',
    signature: `penuh cinta, dari abank ganteng brewok berumur matang
Rifqi Fairuzzabady (si gantenk kalem)`,
  },
  gallery: {
    tabLabel: 'GALERI',
    title: 'EMPAT KENANGAN',
    subtitle: 'Empat adegan kecil yang masih sering muncul di ingatan.',
    memories: [
      {
        id: 'awal-ketemu',
        imageSrc: '/sprites/stage-ketemu.svg',
        imageAlt: 'Ilustrasi piksel pertemuan pertama di tangga masjid sekolah',
        tag: 'SAVE POINT #01',
        title: 'Awal yang polos',
        caption:
          'Pertama kali namaku dijual oleh teman kelasku untuk dikenalkan kepada wanita cantik yang baru turun dari tangga masjid.',
        instagramUrl: 'https://www.instagram.com/p/CXTcfrYPE7b/',
        instagramLabel: 'BUKA POST #1',
      },
      {
        id: 'hujan-di-warung',
        imageSrc: '/sprites/stage-seblak.svg',
        imageAlt: 'Ilustrasi warung tempat jualan mie dan snack',
        tag: 'INDOMIE QUEST',
        title: 'nunggu pesenan mie',
        caption:
          'Obrolan yang berlanjut ketika secara tidak sengaja kita menunggu pesanan mie di warung ibu.',
        instagramUrl: 'https://www.instagram.com/p/CW8DIRcPoVl/',
        instagramLabel: 'BUKA POST #2',
      },
      {
        id: 'pulang-bareng',
        imageSrc: '/sprites/stage-ngambek.svg',
        imageAlt: 'Ilustrasi piksel bonceng berdua diatas motor',
        tag: 'PDKT masa PKL',
        title: 'menjemput pulang setelah melaksanakan PKL',
        caption:
          'Sore yang indah bisa membawa bidadari cantik nan wangi pulang dari sekolah',
        instagramUrl: 'https://www.instagram.com/p/Cbfor1fhx5v/',
        instagramLabel: 'BUKA POST #3',
      },
      {
        id: 'level-18',
        imageSrc: '/sprites/stage-favorit.svg',
        imageAlt: 'Ilustrasi piksel kue ulang tahun level 18',
        tag: 'THAT DAY',
        title: 'Level 18',
        caption:
          'Ulang tahun pertamamu yang aku rayakan.',
        instagramUrl: 'https://www.instagram.com/p/CYOLpw2vWaQ/',
        instagramLabel: 'BUKA POST #4',
      },
    ],
  },
  notes: {
    tabLabel: 'CATATAN ISENG',
    title: 'TIGA CATATAN ISENG',
    subtitle: 'Balik chip-nya satu per satu. Isinya receh, tapi jujur.',
    hint: 'Klik chip untuk membuka catatan.',
    chips: [
      {
        id: 'note-1',
        chipLabel: 'NOTE #1',
        speaker: 'PLAYER 1',
        text: 'Kamu bilang gak mau ribet kalau lagi maen keluar, tapi kalau sudah ada pilihan jajan bisa mikir 30 menit nunggunya. saya menghormati konsistensi ini.',
      },
      {
        id: 'note-2',
        chipLabel: 'NOTE #2',
        speaker: 'SISTEM',
        text: 'Penghargaan terbuka: 23 tahun bertahan dengan sabar, lucu, dan tetap gamau dibilang pemarah meski kerjaannya marah-marah.',
      },
      {
        id: 'note-3',
        chipLabel: 'NOTE #3',
        speaker: 'RAHASIA',
        text: 'Apapun tantangan tahun ini, kamu gak jalan sendirian. Selamat ulang tahun, Sayang.',
      },
    ],
  },
  coupons: {
    tabLabel: 'KUPON',
    title: 'TIGA KUPON SAKTI',
    subtitle: 'Klaim salah satu—atau semuanya. Statusnya tersimpan di browser ini.',
    claimButton: 'KLAIM KUPON',
    claimedButton: 'SUDAH DIKLAIM',
    savedHint: 'Tandanya tersimpan otomatis, jadi bisa dibuka lagi nanti.',
    vouchers: [
      {
        id: 'makan-malam',
        code: 'KUPON #01',
        title: 'TRAKTIRAN MAKAN MALAM',
        description:
          'Makan di tempat yang kamu pilih. Tidak ada protes walau harganya bikin dompet sedikit menangis.',
        terms: 'Berlaku 1x, kapan saja.',
      },
      {
        id: 'jatah-cukur-brewok',
        code: 'KUPON #02',
        title: 'LISENSI CUKUR BREWOK',
        description:
          'Hak veto resmi buat nyuruh aku cukur brewok dan kumis sampai licin—meski risikonya wajahku jadi kelihatan lima tahun lebih muda.',
        terms: 'Berlaku 1x; dilarang protes kalau hasilnya bikin pangling.',
      },
      {
        id: 'pass-maaf',
        code: 'KUPON #03',
        title: 'PASS MAAF',
        description:
          'Satu kartu pengampunan resmi kalau aku yang salah. Bisa dipakai tanpa syarat.',
        terms: 'Berlaku 24 jam setelah diklaim.',
      },
    ],
  },
  footer: 'DIBUAT UNTUK SITI FARIDA // LV.23 // 8-BIT LOVE',
}

export const CARD_TABS: Array<{ id: TabId; label: string }> = [
  { id: 'surat', label: CARD.letter.tabLabel },
  { id: 'galeri', label: CARD.gallery.tabLabel },
  { id: 'catatan', label: CARD.notes.tabLabel },
  { id: 'kupon', label: CARD.coupons.tabLabel },
]
