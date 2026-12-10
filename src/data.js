// Image utama
import HeroImage from '/assets/act1.png'
import HeadImage from '/assets/hero_angga.png'

const Image = {
  HeroImage,
  HeadImage,
}

export default Image

// Tools
import Tools1 from '/assets/tools/vscode.png'
import Tools2 from '/assets/tools/reactjs.png'
import Tools4 from '/assets/tools/tailwind.png'
import Tools5 from '/assets/tools/bootstrap.png'
import Tools6 from '/assets/tools/js.png'
import Tools7 from '/assets/tools/flutter.png'
import Tools8 from '/assets/tools/pngwing.png'
import Tools9 from '/assets/tools/HTML5.png'
import Tools10 from '/assets/tools/PHP.png'
import Tools11 from '/assets/tools/arduino.png'
import Tools12 from '/assets/tools/nodejs.png'
import Tools13 from '/assets/tools/github.png'
import Tools14 from '/assets/tools/css.png'
import Tools15 from '/assets/tools/canva.png'
import Tools16 from '/assets/tools/balsamik.png'
import Tools17 from '/assets/tools/winbox.png'
import Tools18 from '/assets/tools/nmap.png'
import Tools19 from '/assets/tools/ip-scanner.png'
import Tools20 from '/assets/tools/office.png'
import Tools21 from '/assets/tools/firebase.png'

export const listTools = [
  { id: 1, gambar: Tools1, nama: 'Visual Studio Code', ket: 'Code Editor', dad: '100' },
  { id: 2, gambar: Tools2, nama: 'React JS', ket: 'Framework', dad: '200' },
  { id: 4, gambar: Tools4, nama: 'Tailwind CSS', ket: 'Framework', dad: '400' },
  { id: 5, gambar: Tools5, nama: 'Bootstrap', ket: 'Framework', dad: '500' },
  { id: 6, gambar: Tools6, nama: 'Javascript', ket: 'Language', dad: '600' },
  { id: 7, gambar: Tools7, nama: 'Flutter', ket: 'Framework', dad: '700' },
  { id: 8, gambar: Tools8, nama: 'CodeIgniter', ket: 'Framework', dad: '800' },
  { id: 9, gambar: Tools9, nama: 'Html', ket: 'Language', dad: '900' },
  { id: 10, gambar: Tools10, nama: 'PHP', ket: 'Language', dad: '1000' },
  { id: 11, gambar: Tools11, nama: 'Arduino', ket: 'Hardware', dad: '1100' },
  { id: 12, gambar: Tools12, nama: 'Node JS', ket: 'Framework', dad: '1200' },
  { id: 13, gambar: Tools13, nama: 'Github', ket: 'Repository', dad: '1300' },
  { id: 14, gambar: Tools14, nama: 'CSS', ket: 'Language', dad: '1400' },
  { id: 15, gambar: Tools15, nama: 'Canva', ket: 'Design App', dad: '1500' },
  { id: 16, gambar: Tools16, nama: 'Balsamiq', ket: 'Design App', dad: '1600' },
  { id: 17, gambar: Tools17, nama: 'Winbox', ket: 'Network App', dad: '1700' },
  { id: 18, gambar: Tools18, nama: 'Nmap', ket: 'Network App', dad: '1800' },
  { id: 19, gambar: Tools19, nama: 'IP Scanner', ket: 'Network App', dad: '1900' },
  { id: 20, gambar: Tools20, nama: 'Office', ket: 'Productivity App', dad: '2000' },
  { id: 21, gambar: Tools21, nama: 'Firebase', ket: 'Database', dad: '2100' },
]

// ============================================
// SERTIFIKAT DATA
// ============================================

// PDF Sertifikat
import Sertifikat1 from '/assets/sertifikat/anggact-linux.pdf'
import Sertifikat2 from '/assets/sertifikat/anggact-dicoding.pdf'
import Sertifikat3 from '/assets/sertifikat/anggact-kecamatan.pdf'
import Sertifikat4 from '/assets/sertifikat/anggact-dishub.pdf'
import Sertifikat5 from '/assets/sertifikat/anggact-cifo.pdf'
import Sertifikat6 from '/assets/sertifikat/Junior-office.pdf'
import Sertifikat7 from '/assets/sertifikat/junior-web.pdf'
import Sertifikat8 from '/assets/sertifikat/junior-mobile.pdf'
import Sertifikat9 from '/assets/sertifikat/Serti_quarter.pdf'

// Thumbnail Sertifikat (import langsung)
import ser1 from '/assets/sertifikat/serti1.png'
import ser2 from '/assets/sertifikat/serti2.png'
import ser3 from '/assets/sertifikat/serti3.png'
import ser4 from '/assets/sertifikat/serti4.png'
import ser5 from '/assets/sertifikat/serti5.png'
import ser6 from '/assets/sertifikat/serti6.jpg'
import ser7 from '/assets/sertifikat/serti7.png'
import ser8 from '/assets/sertifikat/serti8.png'
import ser9 from '/assets/sertifikat/serti9.png'

export const listSertifikatImage = [
  { id: 1, gambar: ser1 },
  { id: 2, gambar: ser2 },
  { id: 3, gambar: ser3 },
  { id: 4, gambar: ser4 },
  { id: 5, gambar: ser5 },
  { id: 6, gambar: ser6 },
  { id: 7, gambar: ser7 },
  { id: 8, gambar: ser8 },
  { id: 9, gambar: ser9 },
]

export const listSertifikat = [
  { id: 1, gambar: Sertifikat1, thumbnail: ser1, nama: 'Sertifikat Linux', tanggal: '2024-07-10', dad: '200', tipe: 'pdf' },
  { id: 2, gambar: Sertifikat2, thumbnail: ser2, nama: 'Sertifikat Dicoding', tanggal: '2024-07-11', dad: '300', tipe: 'pdf' },
  { id: 3, gambar: Sertifikat3, thumbnail: ser3, nama: 'Sertifikat Magang Kecamatan', tanggal: '2021-03-31', dad: '400', tipe: 'pdf' },
  { id: 4, gambar: Sertifikat4, thumbnail: ser4, nama: 'Sertifikat Magang Dishub', tanggal: '2021-10-31', dad: '500', tipe: 'pdf' },
  { id: 5, gambar: Sertifikat5, thumbnail: ser5, nama: 'Sertifikat Ujikom', tanggal: '2021-04-12', dad: '600', tipe: 'pdf' },
  { id: 6, gambar: Sertifikat6, thumbnail: ser6, nama: 'Sertifikat Junior Office', tanggal: '2025-01-22', dad: '700', tipe: 'pdf' },
  { id: 7, gambar: Sertifikat7, thumbnail: ser7, nama: 'Sertifikat Junior Web Developer', tanggal: '2025-03-07', dad: '800', tipe: 'pdf' },
  { id: 8, gambar: Sertifikat8, thumbnail: ser8, nama: 'Sertifikat Junior Mobile Developer', tanggal: '2025-06-25', dad: '900', tipe: 'pdf' },
  { id: 9, gambar: Sertifikat9, thumbnail: ser9, nama: 'Sertifikat Seminar Quarter', tanggal: '2025-07-10', dad: '1000', tipe: 'pdf' },
]

// CV
import curiculum1 from '/assets/sertifikat/cv_angga_cipta_triyana_it.pdf'
export const listCv = [
  { id: 1, gambar: curiculum1, nama: 'Curriculum Vitae', dad: '100', tipe: 'pdf' },
]

// ============================================
// PROJECT DATA
// ============================================

// PDF Project
import Project1 from '/assets/project/absensiRFID.pdf'
import Project2 from '/assets/project/company-profile-dwiputra.pdf'
import Project3 from '/assets/project/aplikasi-serbaguna.pdf'
import Project4 from '/assets/project/password-manager.pdf'
import Project5 from '/assets/project/pemesanan-menu.pdf'
import Project6 from '/assets/project/pemesanan-menu-web.pdf'
import Project7 from '/assets/project/pencatatan_keuangan.pdf'

// Thumbnail Project (import langsung)
import pro1 from '/assets/project/absensi.png'
import pro2 from '/assets/project/companyprofile.png'
import pro3 from '/assets/project/serbaguna.png'
import pro4 from '/assets/project/passwordmanager.png'
import pro5 from '/assets/project/apkpesanmenu.png'
import pro6 from '/assets/project/pesanmenuweb.png'
import pro7 from '/assets/project/pencatatan_keuangan.png'

export const listProjectImage = [
  { id: 1, gambar: pro1 },
  { id: 2, gambar: pro2 },
  { id: 3, gambar: pro3 },
  { id: 4, gambar: pro4 },
  { id: 5, gambar: pro5 },
  { id: 6, gambar: pro6 },
  { id: 7, gambar: pro7 },
]

export const listProject = [
  {
    id: 1,
    gambar: Project1,
    thumbnail: pro1,
    nama: 'Absensi RFID',
    deskripsi: 'Aplikasi absensi berbasis RFID menggunakan Arduino dan sensor RFID untuk mencatat kehadiran karyawan secara otomatis.',
    tanggal: '2025',
    dad: '200',
    tipe: 'pdf',
    techStack: ['Arduino', 'RFID', 'PHP', 'MySQL']
  },
  {
    id: 2,
    gambar: Project2,
    thumbnail: pro2,
    nama: 'Company Profile Dwiputra',
    deskripsi: 'Website company profile modern untuk perusahaan Dwiputra dengan desain responsif dan animasi menarik.',
    tanggal: '2025',
    dad: '300',
    tipe: 'pdf',
    techStack: ['React', 'Tailwind CSS', 'Vite']
  },
  {
    id: 3,
    gambar: Project3,
    thumbnail: pro3,
    nama: 'Aplikasi Serbaguna',
    deskripsi: 'Aplikasi mobile multi-fungsi yang menyediakan berbagai fitur utility seperti kalkulator, konverter, dan notes.',
    tanggal: '2025',
    dad: '400',
    tipe: 'pdf',
    techStack: ['Flutter', 'Dart', 'Firebase']
  },
  {
    id: 4,
    gambar: Project4,
    thumbnail: pro4,
    nama: 'Password Manager',
    deskripsi: 'Aplikasi pengelola password yang aman dengan fitur enkripsi AES-256 dan penyimpanan lokal.',
    tanggal: '2025',
    dad: '500',
    tipe: 'pdf',
    techStack: ['React Native', 'Node.js', 'MongoDB']
  },
  {
    id: 5,
    gambar: Project5,
    thumbnail: pro5,
    nama: 'Pemesanan Menu (Mobile)',
    deskripsi: 'Aplikasi mobile untuk pemesanan menu restoran dengan fitur keranjang belanja dan riwayat pesanan.',
    tanggal: '2025',
    dad: '600',
    tipe: 'pdf',
    techStack: ['Dart', 'Firebase', 'Material Design']
  },
  {
    id: 6,
    gambar: Project6,
    thumbnail: pro6,
    nama: 'Pemesanan Menu Web',
    deskripsi: 'Website pemesanan menu restoran dengan dashboard admin untuk mengelola menu dan pesanan.',
    tanggal: '2025',
    dad: '900',
    tipe: 'pdf',
    techStack: ['PHP', 'CodeIgniter', 'MySQL', 'Bootstrap']
  },
  {
    id: 7,
    gambar: Project7,
    thumbnail: pro7,
    nama: 'Pencatatan Keuangan',
    deskripsi: 'Aplikasi pencatatan keuangan pribadi dengan fitur laporan keuangan dan analisis bulanan.',
    tanggal: '2025',
    dad: '700',
    tipe: 'pdf',
    techStack: ['PHP', 'MySQL', 'Bootstrap']
  }
]