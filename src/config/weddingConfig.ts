export interface SectionMeta {
  id: string;
  navLabel: string;
}

export interface CeremonyDetail {
  id: 'akad' | 'resepsi';
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  address: string;
}

export const WEDDING_CONFIG = {
  conceptTitle: 'A Quiet Sundanese Celebration',
  heroKicker: 'THE WEDDING INVITATION',
  ownerEmail: 'dimasapriliann@gmail.com',
  couple: {
    groomShort: 'Yugis',
    groomFull: 'Yugis',
    groomParents: 'Putra dari Bapak [Nama Ayah] & Ibu [Nama Ibu]',
    groomOrigin: '[Kota / Kabupaten Asal]',
    brideShort: 'Yunita',
    brideFull: 'Yunita',
    brideParents: 'Putri dari Bapak [Nama Ayah] & Ibu [Nama Ibu]',
    brideOrigin: '[Kota / Kabupaten Asal]',
    displayPair: 'Yugis & Yunita',
  },
  date: {
    displayDate: 'Minggu, 17 Januari 2027',
    cityLabel: 'Jawa Barat',
    isoTarget: '2027-01-17T08:00:00+07:00',
    calendarStartLocal: '20270117T080000',
    calendarEndLocal: '20270117T140000',
    timezone: 'Asia/Jakarta',
  },
  location: {
    venueName: '[Nama Lokasi Acara]',
    address: '[Alamat Lengkap Lokasi Acara]',
    // Exact coordinates provided by the user's Google Maps embed iframe
    lat: -7.005106891503723,
    lng: 106.5886847971395,
    zoom: 16,
  },
  ceremonies: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      subtitle: 'Prosesi Ijab Kabul & Sungkeman',
      dateLabel: 'Minggu, 17 Januari 2027',
      timeLabel: '08.00 – 10.00 WIB',
      venueName: '[Nama Lokasi Acara]',
      address: '[Alamat Lengkap Lokasi Acara]',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      subtitle: 'Ramah Tamah & Doa Restu Keluarga',
      dateLabel: 'Minggu, 17 Januari 2027',
      timeLabel: '11.00 – 14.00 WIB',
      venueName: '[Nama Lokasi Acara]',
      address: '[Alamat Lengkap Lokasi Acara]',
    },
  ] satisfies CeremonyDetail[],
  traditions: [
    {
      index: '01',
      title: 'Ngeuyeuk Seureuh',
      description:
        'Pertemuan khidmat menjelang akad di mana kedua mempelai memohon restu dan nasihat orang tua melalui simbol sirih, pinang, serta benang tenun.',
    },
    {
      index: '02',
      title: 'Sungkeman & Saweran',
      description:
        'Ungkapan bakti kepada kedua orang tua yang dilanjutkan syair pupuh Sunda dan taburan beras kuning sebagai doa keberkahan hidup.',
    },
    {
      index: '03',
      title: 'Huap Lingkung',
      description:
        'Suapan terakhir dari orang tua dan saling menyuapi sebagai tanda kasih sayang yang saling menguatkan sepanjang perjalanan berumah tangga.',
    },
  ],
  etiquetteDefaults: {
    dressCode: 'Busana sopan, rapi, atau bernuansa adat Sunda / warna alam (ivory, sage, earth tone).',
    guestEtiquette:
      'Mohon hadir tepat waktu sesuai sesi acara, menjaga kekhidmatan selama akad berlangsung, dan mengonfirmasi kehadiran melalui formulir RSVP.',
  },
  giftAccounts: [
    {
      id: 'yugis',
      label: 'Mempelai Pria',
      accountHolder: 'Yugis',
      accountNumber: '085655548656',
    },
    {
      id: 'yunita',
      label: 'Mempelai Wanita',
      accountHolder: 'Yunita',
      accountNumber: '085655548656',
    },
  ],
  audio: {
    src: '/assets/audio/backsound.mp3',
    trackTitle: 'Alunan Musik Latar Undangan',
  },
  sections: {
    hero: { id: 'hero', navLabel: 'Beranda' },
    couple: { id: 'mempelai', navLabel: 'Mempelai' },
    schedule: { id: 'acara', navLabel: 'Acara' },
    location: { id: 'lokasi', navLabel: 'Lokasi' },
    story: { id: 'kisah', navLabel: 'Adat' },
    rsvp: { id: 'rsvp', navLabel: 'RSVP & Ucapan' },
    gift: { id: 'tanda-kasih', navLabel: 'Tanda Kasih' },
    closing: { id: 'penutup', navLabel: 'Penutup' },
  } satisfies Record<string, SectionMeta>,
} as const;
