/**
 * data.js — Kelas IX C
 * Semua data kelas: siswa, pengurus, jadwal, piket
 * Data foto default menggunakan link catbox
 */

export const DP = 'https://files.catbox.moe/7q0fwf.jpg';      // Default photo siswa/wali
export const CLASS_PHOTO = 'https://files.catbox.moe/w8waor.jpg'; // Foto kelas

// ── Wali Kelas ───────────────────────────────────────────────
export const WALI_KELAS = {
  nama:    'KUSDARYANTA, S.Pd.',
  mapel:   'Bahasa Indonesia',
  lama:    'Lebih dari 20 tahun',
  photo:   DP,
};

// ── Data Siswa (30 anggota) ───────────────────────────────────
export const MEMBERS = [
  { no:1,  name:'ALIFIA CANTIKA BANGUN PRAHESTI', jabatan:'Ketua Kelas',  photo:DP, hobi:'Berorganisasi',       cita:'Pemimpin',          bakat:'Leadership',        tiktok:'-' },
  { no:2,  name:"ALYA NUR'AINI",                  jabatan:'',             photo:DP, hobi:'Membaca',             cita:'Dokter',             bakat:'Menyanyi',           tiktok:'-' },
  { no:3,  name:'ARLISTA NURROHMAN',              jabatan:'',             photo:DP, hobi:'Melukis',             cita:'Guru',               bakat:'Seni Rupa',          tiktok:'-' },
  { no:4,  name:'ASSYIFA KHEINA RAMADHANI',       jabatan:'Sekretaris',   photo:DP, hobi:'Menulis',             cita:'Sekretaris',         bakat:'Administrasi',       tiktok:'-' },
  { no:5,  name:'AULIA NOVITASARI',               jabatan:'',             photo:DP, hobi:'Desain',              cita:'Arsitek',            bakat:'Menggambar Teknik',  tiktok:'-' },
  { no:6,  name:'AZHAR ROUF MAULANA',             jabatan:'',             photo:DP, hobi:'Coding',              cita:'Programmer',         bakat:'Game Dev',           tiktok:'-' },
  { no:7,  name:'AZZAHRA OKTAVIANDA SETYANINGRUM',jabatan:'',             photo:DP, hobi:'Psikologi',           cita:'Psikolog',           bakat:'Konseling',          tiktok:'-' },
  { no:8,  name:'BRIAN APRILLIO WILLIANDONO',     jabatan:'',             photo:DP, hobi:'Robotika',            cita:'Insinyur',           bakat:'Elektronika',        tiktok:'-' },
  { no:9,  name:'CELSHY ARUM SARI',               jabatan:'',             photo:DP, hobi:'Memasak',             cita:'Chef',               bakat:'Kuliner',            tiktok:'-' },
  { no:10, name:'DEFRIKO AHMAD MAULANA',          jabatan:'',             photo:DP, hobi:'Latihan Militer',     cita:'Tentara',            bakat:'Atletik',            tiktok:'-' },
  { no:11, name:'DIGKI REFAN ARYANTO',            jabatan:'',             photo:DP, hobi:'Membuat Konten',      cita:'Youtuber',           bakat:'Videografi',         tiktok:'-' },
  { no:12, name:'ERIN ABNASARI',                  jabatan:'',             photo:DP, hobi:'Menulis Artikel',     cita:'Jurnalis',           bakat:'Menulis Cerita',     tiktok:'-' },
  { no:13, name:'FACHRA ALFIANA SULISTIYO',       jabatan:'',             photo:DP, hobi:'Bisnis Online',       cita:'Pengusaha',          bakat:'Kewirausahaan',      tiktok:'-' },
  { no:14, name:'FYOREL OKTO MARDHANI',           jabatan:'',             photo:DP, hobi:'Bermain Gitar',       cita:'Musisi',             bakat:'Komposisi Musik',    tiktok:'-' },
  { no:15, name:'IZZATUR RAHMAN STONER',          jabatan:'',             photo:DP, hobi:'Mengamati Bintang',   cita:'Astronom',           bakat:'Ilmu Astronomi',     tiktok:'-' },
  { no:16, name:'KIRANA ALAYKA ALKALIFI PUTRI',   jabatan:'',             photo:DP, hobi:'Desain Grafis',       cita:'Designer',           bakat:'Fashion Design',     tiktok:'-' },
  { no:17, name:'KRISTDANE ABIB DEXCO RAMADINATA',jabatan:'',             photo:DP, hobi:'Eksperimen Sains',    cita:'Ilmuwan',            bakat:'Penelitian',         tiktok:'-' },
  { no:18, name:'MUHAMMAD NUR FATHIN',            jabatan:'Developer',    photo:DP, hobi:'Coding',              cita:'Web Developer',      bakat:'Web Development',    tiktok:'-' },
  { no:19, name:'NURAIDA ULYA SHABRINA',          jabatan:'Bendahara 2',  photo:DP, hobi:'Menghitung',          cita:'Akuntan',            bakat:'Keuangan',           tiktok:'-' },
  { no:20, name:'OKTAVIANI',                      jabatan:'',             photo:DP, hobi:'Matematika',          cita:'Akuntan',            bakat:'Analisis Data',      tiktok:'-' },
  { no:21, name:'PRIANDITA KHOIRUNNISA PUTRI',    jabatan:'Bendahara 1',  photo:DP, hobi:'Mengelola Keuangan',  cita:'Bankir',             bakat:'Manajemen Keuangan', tiktok:'-' },
  { no:22, name:'PRIWANUKY ZHILAN SAIFI',         jabatan:'Wakil Ketua',  photo:DP, hobi:'Berorganisasi',       cita:'Pengusaha',          bakat:'Kepemimpinan',       tiktok:'-' },
  { no:23, name:'RADITYA BAYU NURRAHMAN',         jabatan:'',             photo:DP, hobi:'Basket',              cita:'Atlet',              bakat:'Olahraga',           tiktok:'-' },
  { no:24, name:'RINDA FANI NAFTALENA',           jabatan:'',             photo:DP, hobi:'Membaca Novel',       cita:'Penulis',            bakat:'Menulis',            tiktok:'-' },
  { no:25, name:'SELFI FEBRIANI',                 jabatan:'',             photo:DP, hobi:'Memasak',             cita:'Chef',               bakat:'Kuliner',            tiktok:'-' },
  { no:26, name:'TITO FANDY NUGROHO',             jabatan:'',             photo:DP, hobi:'Gaming',              cita:'Game Developer',     bakat:'Teknologi',          tiktok:'-' },
  { no:27, name:'TRIATMOKO',                      jabatan:'',             photo:DP, hobi:'Olahraga',            cita:'Pelatih',            bakat:'Atletik',            tiktok:'-' },
  { no:28, name:'TRISKA RAHMA SOLIKHA',           jabatan:'',             photo:DP, hobi:'Membaca Novel',       cita:'Penulis',            bakat:'Sastra',             tiktok:'-' },
  { no:29, name:'YASINTA DEWI SITA',              jabatan:'',             photo:DP, hobi:'Menari',              cita:'Koreografer',        bakat:'Seni Tari',          tiktok:'-' },
  { no:30, name:'YUNIATI',                        jabatan:'',             photo:DP, hobi:'Berkebun',            cita:'Petani Modern',      bakat:'Agrikultur',         tiktok:'-' },
];

export const JABATAN_STYLE = {
  'Ketua Kelas': { cls:'ketua',     icon:'👑', color:'#ffd700' },
  'Wakil Ketua': { cls:'wakil',     icon:'⭐', color:'#00e5ff' },
  'Sekretaris':  { cls:'sekret',    icon:'📝', color:'#00ff88' },
  'Bendahara 1': { cls:'bendahara', icon:'💰', color:'#ff9800' },
  'Bendahara 2': { cls:'bendahara', icon:'💰', color:'#ff9800' },
  'Developer':   { cls:'dev',       icon:'💻', color:'#c084fc' },
};

// ── Jadwal Pelajaran ──────────────────────────────────────────
export const JADWAL_DEFAULT = [
  { hari:'Senin', emoji:'⭐', rows:[
    { t:'07.00–07.40', m:'Upacara Bendera',  br:false },
    { t:'07.40–08.20', m:'Bahasa Indonesia', br:false },
    { t:'08.20–09.00', m:'Bahasa Indonesia', br:false },
    { t:'09.00–09.40', m:'Matematika',       br:false },
    { t:'09.40–10.00', m:'Istirahat',        br:true  },
    { t:'10.00–10.40', m:'Matematika',       br:false },
    { t:'10.40–11.20', m:'IPA',              br:false },
    { t:'11.20–12.00', m:'IPA',              br:false },
    { t:'12.00–12.30', m:'Istirahat',        br:true  },
    { t:'12.30–13.10', m:'Penjaskes',        br:false },
  ]},
  { hari:'Selasa', emoji:'🌠', rows:[
    { t:'07.00–07.40', m:'IPS',              br:false },
    { t:'07.40–08.20', m:'IPS',              br:false },
    { t:'08.20–09.00', m:'Bahasa Inggris',   br:false },
    { t:'09.00–09.40', m:'Bahasa Inggris',   br:false },
    { t:'09.40–10.00', m:'Istirahat',        br:true  },
    { t:'10.00–10.40', m:'PKN',              br:false },
    { t:'10.40–11.20', m:'PKN',              br:false },
    { t:'11.20–12.00', m:'Agama',            br:false },
    { t:'12.00–12.30', m:'Istirahat',        br:true  },
    { t:'12.30–13.10', m:'Agama',            br:false },
  ]},
  { hari:'Rabu', emoji:'🌌', rows:[
    { t:'07.00–07.40', m:'Matematika',       br:false },
    { t:'07.40–08.20', m:'Matematika',       br:false },
    { t:'08.20–09.00', m:'IPA',              br:false },
    { t:'09.00–09.40', m:'IPA',              br:false },
    { t:'09.40–10.00', m:'Istirahat',        br:true  },
    { t:'10.00–10.40', m:'Seni Budaya',      br:false },
    { t:'10.40–11.20', m:'Seni Budaya',      br:false },
    { t:'11.20–12.00', m:'Prakarya',         br:false },
    { t:'12.00–12.30', m:'Istirahat',        br:true  },
    { t:'12.30–13.10', m:'Prakarya',         br:false },
  ]},
  { hari:'Kamis', emoji:'🛸', rows:[
    { t:'07.00–07.40', m:'Bahasa Indonesia', br:false },
    { t:'07.40–08.20', m:'Bahasa Indonesia', br:false },
    { t:'08.20–09.00', m:'Bahasa Inggris',   br:false },
    { t:'09.00–09.40', m:'Bahasa Inggris',   br:false },
    { t:'09.40–10.00', m:'Istirahat',        br:true  },
    { t:'10.00–10.40', m:'BK',               br:false },
    { t:'10.40–11.20', m:'TIK',              br:false },
    { t:'11.20–12.00', m:'TIK',              br:false },
    { t:'12.00–12.30', m:'Istirahat',        br:true  },
    { t:'12.30–13.10', m:'IPS',              br:false },
  ]},
  { hari:'Jumat', emoji:'🌙', rows:[
    { t:'07.00–07.40', m:'Tadarus / Apel',   br:false },
    { t:'07.40–08.20', m:'Matematika',       br:false },
    { t:'08.20–09.00', m:'Matematika',       br:false },
    { t:'09.00–09.40', m:'Bahasa Indonesia', br:false },
    { t:'09.40–10.00', m:'Istirahat',        br:true  },
    { t:'10.00–10.40', m:'IPS',              br:false },
    { t:'10.40–11.00', m:'Pulang',           br:true  },
  ]},
];

// ── Jadwal Piket ─────────────────────────────────────────────
export const PIKET_DEFAULT = [
  { hari:'Senin',   names:['Alifia (1)','Alya (2)','Arlista (3)','Assyifa (4)','Aulia (5)','Azhar (6)'] },
  { hari:'Selasa',  names:['Azzahra (7)','Brian (8)','Celshy (9)','Defriko (10)','Digki (11)','Erin (12)'] },
  { hari:'Rabu',    names:['Fachra (13)','Fyorel (14)','Izzatur (15)','Kirana (16)','Kristdane (17)','Muhammad (18)'] },
  { hari:'Kamis',   names:['Nuraida (19)','Oktaviani (20)','Priandita (21)','Priwanuky (22)','Raditya (23)','Rinda (24)'] },
  { hari:'Jumat',   names:['Selfi (25)','Tito (26)','Triatmoko (27)','Triska (28)','Yasinta (29)','Yuniati (30)'] },
];

// ── Helper functions ─────────────────────────────────────────

/** Ambil jadwal — dari localStorage (admin edit) atau default */
export function getJadwal() {
  try {
    const saved = localStorage.getItem('9c_jadwal');
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(JADWAL_DEFAULT));
  } catch { return JSON.parse(JSON.stringify(JADWAL_DEFAULT)); }
}

/** Ambil piket — dari localStorage (admin edit) atau default */
export function getPiket() {
  try {
    const saved = localStorage.getItem('9c_piket');
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(PIKET_DEFAULT));
  } catch { return JSON.parse(JSON.stringify(PIKET_DEFAULT)); }
}

/** Ambil data anggota termasuk override dari admin */
export function getMembers() {
  try {
    const overrides = JSON.parse(localStorage.getItem('9c_members') || '{}');
    return MEMBERS.map(m => Object.assign({}, m, overrides[m.no] || {}));
  } catch { return MEMBERS; }
}

/** Ambil galeri — HANYA dari localStorage (admin upload), tidak ada default */
export function getGallery() {
  try {
    return JSON.parse(localStorage.getItem('9c_gallery') || '[]');
  } catch { return []; }
}

/** Ambil daftar lagu dari localStorage */
export function getLagu() {
  try {
    return JSON.parse(localStorage.getItem('9c_lagu') || '[]');
  } catch { return []; }
}

/** Escape HTML */
export function esc(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/** Format tanggal Indonesia */
export function fmtDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' });
}
