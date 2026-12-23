import velvetCoverBg from '../assets/web/velvet-cover.webp'
import velvetTextureBg from '../assets/web/velvet-texture.webp'
import envelopeClosedImg from '../assets/web/envelope-closed.webp'
import envelopeOpenImg from '../assets/web/envelope-open.webp'
import waxSealImg from '../assets/web/wax-seal.webp'
import floralCascadeImg from '../assets/web/floral-cascade.webp'
import venueIllustrationImg from '../assets/web/venue-illustration.webp'
import ovalGoldFrameImg from '../assets/web/oval-gold-frame.webp'
import laceDoilyImg from '../assets/web/lace-doily.webp'

export const ASSETS = {
  velvetCoverBg,
  velvetTextureBg,
  envelopeClosedImg,
  envelopeOpenImg,
  waxSealImg,
  floralCascadeImg,
  venueIllustrationImg,
  ovalGoldFrameImg,
  laceDoilyImg,
}

export const WEDDING_DATA = {
  brandTag: 'DIGITAL WEDDING INVITATION',
  monogram: 'FS',
  coupleShort: 'Faizal & Salma',
  groom: {
    nickName: 'Faizal',
    fullName: 'Faizal',
    role: 'Putra dari',
    father: 'Bapak H. Pratama Wibowo',
    mother: 'Ibu Hj. Rahmawati',
    instagram: '@faizal',
    initials: 'F',
    photo: null,
  },
  bride: {
    nickName: 'Salma',
    fullName: 'Salma',
    role: 'Putri dari',
    father: 'Bapak H. Salman Al-Farisi',
    mother: 'Ibu Hj. Nur Azizah',
    instagram: '@salma',
    initials: 'S',
    photo: null,
  },
  dateDisplay: '22 Mei 2027',
  dayDisplay: 'Sabtu, 22 Mei 2027',
  monthLabel: 'MEI',
  dayNumber: '22',
  yearLabel: '2027',
  venueShort: 'Masjid Raya Balikpapan',
  targetDateISO: '2027-05-22T09:00:00+08:00',
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Faizal+%26+Salma&dates=20270522T010000Z/20270522T080000Z&details=Pernikahan+Faizal+%26+Salma&location=Masjid+Raya+Balikpapan',
  desktopQuote:
    '“Because love brought us here... we invite you to celebrate the beginning of our forever.”',
  verse: {
    text: 'Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya...',
    source: 'QS. AR-RUM: 21',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date: 'Sabtu, 22 Mei 2027',
      time: '09:00 – 11:00 WITA',
      timeShort: 'Pukul 09:00 – 11:00 WITA',
      venue: 'MASJID RAYA BALIKPAPAN',
      address: 'Jl. Jend. Sudirman No.20, Balikpapan',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Raya+Balikpapan',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Nikah',
      date: 'Sabtu, 22 Mei 2027',
      time: '12:00 – 16:00 WITA',
      timeShort: 'Pukul 12:00 – 16:00 WITA',
      venue: 'GRAND SENYIUR HOTEL BALIKPAPAN',
      address: 'Jl. Jend. Sudirman No.20, Balikpapan',
      mapsUrl: 'https://maps.google.com/?q=Grand+Senyiur+Hotel+Balikpapan',
    },
  ],
  dressCode: {
    subtitle: 'Semi formal, nuansa earth tone',
    recommended: [
      { name: 'Sage', hex: '#9CB388' },
      { name: 'Cream', hex: '#EDE3CB' },
      { name: 'Dusty Pink', hex: '#DBA6A8' },
      { name: 'Mocca', hex: '#A87C56' },
    ],
    avoid: [
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Hitam', hex: '#1B1B1B' },
    ],
  },
  loveStory: [
    {
      title: 'Pertemuan Tak Terduga',
      year: '2021',
      story:
        'Kami pertama bertemu dalam sebuah pertemuan sederhana yang tak pernah terbayangkan sebelumnya. Satu percakapan menjadi awal dari segalanya.',
    },
    {
      title: 'Bertumbuh Bersama',
      year: '2022',
      story:
        'Dari perkenalan yang sederhana, tumbuh kebersamaan yang hangat. Kami belajar saling memahami, mempercayai, dan mendukung satu sama lain.',
    },
    {
      title: 'Ikrar Suci',
      year: '2024',
      story:
        'Kini dengan penuh rasa syukur dan doa dari kedua keluarga, kami mantap melangkah bersama menuju bahtera rumah tangga yang sakinah, mawaddah, warahmah.',
    },
  ],
  gallery: [
    { id: 1, caption: 'Momen Pertama', aspect: 'aspect-[3/4]', photo: null },
    { id: 2, caption: 'Senja Bersama', aspect: 'aspect-[4/5]', photo: null },
    { id: 3, caption: 'Lamaran', aspect: 'aspect-[4/5]', photo: null },
    { id: 4, caption: 'Janji Suci', aspect: 'aspect-[3/4]', photo: null },
    { id: 5, caption: 'Tawa Bahagia', aspect: 'aspect-[3/4]', photo: null },
    { id: 6, caption: 'Menuju Halal', aspect: 'aspect-[4/5]', photo: null },
  ],
  gifts: [
    {
      id: 'bca',
      bank: 'Bank Central Asia (BCA)',
      accountNumber: '1234 5678 90',
      rawNumber: '1234567890',
      holder: 'Faizal',
    },
    {
      id: 'mandiri',
      bank: 'Bank Mandiri',
      accountNumber: '0987 6543 2109',
      rawNumber: '098765432109',
      holder: 'Salma',
    },
  ],
  giftAddress: {
    recipient: 'Faizal & Salma',
    address: 'Jl. Jend. Sudirman No. 20, Balikpapan, Kalimantan Timur',
  },
  initialWishes: [
    {
      id: 'w1',
      name: 'Keluarga Besar H. Suryadi',
      attendance: 'Hadir',
      message:
        "Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fii khair. Selamat menempuh hidup baru, semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
      time: '23 Des 2026',
    },
    {
      id: 'w2',
      name: 'Dimas & Anisa',
      attendance: 'Hadir',
      message:
        'Selamat ya kalian berdua! Akhirnya hari yang ditunggu datang juga. Semoga lancar sampai hari H dan bahagia selamanya.',
      time: '23 Des 2026',
    },
    {
      id: 'w3',
      name: 'Rani (teman kantor)',
      attendance: 'Berhalangan',
      message:
        'Happy wedding! Maaf belum bisa hadir karena sedang di luar kota, tapi doa terbaik selalu menyertai kalian.',
      time: '23 Des 2026',
    },
  ],
}

export function getGuestNameFromUrl() {
  if (typeof window === 'undefined') return 'Tamu Undangan'
  const params = new URLSearchParams(window.location.search)
  const guest = params.get('to') || params.get('tamu')
  return guest && guest.trim() ? guest.trim() : 'Tamu Undangan'
}
