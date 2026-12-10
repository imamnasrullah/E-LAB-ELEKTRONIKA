# E-LAB ELEKTRONIKA
Media Pembelajaran Berbasis Komputer Model Simulasi pada Materi Sensor, Transduser, dan Aktuator Terintegrasi Augmented Reality (AR).

## Fitur
- Materi sensor HC-SR04, transduser/sensor gas MQ-2, dan aktuator servo SG90.
- Aplikasi bedah 9 komponen 3D **Elektronika 3D Studio (mode_1_saja.html)** yang disematkan melalui iframe.
- AR Media Hiro: skema rangkaian 3D interaktif, pemindaian marker Hiro, dan kontrol tegangan serta stimulus berbasis Three.js + AR.js.
- Game ketapel **Electro Bird Challenge**: 8 level + bos, monster, dinding batu, rintangan kayu, dan kuis elektronika dengan pembahasan.
- Tiga video demonstrasi MP4 lokal, kuis 10 soal beserta nilai dan pembahasan, serta indikator progres modul.
- Sidebar navigasi terpadu dan tema visual konsisten pada seluruh halaman utama.
- Gambar modul menggunakan gambar referensi sensor, transduser, dan aktuator yang diberikan.
- Tata letak responsif untuk desktop dan ponsel.

## Menjalankan dengan VS Code Live Server
1. Ekstrak folder `E-LAB-ELEKTRONIKA`.
2. Buka folder tersebut di Visual Studio Code.
3. Pastikan koneksi internet tersedia karena aplikasi HTML menggunakan pustaka eksternal dari CDN.
4. Pasang ekstensi **Live Server** jika belum ada.
5. Klik kanan `index.html` → **Open with Live Server**.
6. Buka alamat localhost yang muncul. Untuk kamera AR, berikan izin kamera.
7. AR memerlukan koneksi internet untuk memuat Three.js/AR.js dari CDN. Pada perangkat selain localhost, gunakan hosting HTTPS.

## Struktur
```text
E-LAB-ELEKTRONIKA/
├── index.html
├── simulasii_ar.html (AR Media Hiro)
├── css/style.css
├── js/
│   ├── app.js
│   ├── simulation.js (legacy; tidak lagi dimuat)
│   ├── ar.js
│   └── quiz.js
├── assets/games/
│   └── electro-bird-challenge.html
├── assets/simulations/
│   └── mode_1_saja.html
├── assets/
│   ├── images/
│   │   └── modules/ (sensor-types.png, transducer-types.png, actuator-types.png)
│   ├── audio/
│   ├── videos/
│   ├── models/
│   └── markers/
└── README.md
```

## Mengganti aset
### Video
Video demo awal sudah disertakan. Untuk menggantinya dengan rekaman praktikum asli, letakkan video MP4 pada `assets/videos/` dengan nama `sensor-demo.mp4`, `transduser-demo.mp4`, dan `aktuator-demo.mp4`. Alternatifnya, ubah atribut `src` pada elemen `<source>` di `index.html`. Poster video dapat diganti dengan gambar sendiri.

### Audio
Modul pembelajaran tidak memiliki suara. Musik latar game memakai `assets/audio/Angry_Birds_Theme_320k.mp3` (diputar oleh game saat tombol Mulai ditekan; dapat dimatikan dari tombol musik di dalam game).

### Gambar
Gambar poster video tersedia di `assets/images/`. Ganti file SVG atau ubah atribut `poster` pada elemen video di `index.html`.

### Model 3D
Modul AR menggunakan file `simulasii_ar.html` (AR Media Hiro) dengan model rangkaian prosedural Three.js. Menu AR memuat modul dalam iframe ketika dibuka; iframe dilepas ketika pengguna pindah ke menu lain. Tersedia tautan Buka layar penuh untuk membuka modul secara mandiri.

### Marker AR
AR menggunakan marker **Hiro** dari AR.js. Buka Kartu QR Scan di modul AR untuk menampilkan, menyimpan, atau mencetak marker Hiro. Izinkan kamera dan arahkan kamera ke marker. Jika kamera tidak tersedia, gunakan Meja 3D Interaktif atau tombol Simulasi.

## Catatan teknis dan batasan
- Simulasi angka bersifat edukatif dan bukan pengukuran perangkat nyata. Nilai MQ-2 adalah respons relatif 0–100, bukan ppm dan bukan hasil kalibrasi.
- Model 3D adalah ilustrasi untuk pengenalan bentuk, bukan model CAD presisi.
- AR memerlukan kamera yang didukung browser, izin pengguna, koneksi internet, dan konteks aman (localhost/HTTPS). Jika kamera tidak tersedia, penampil 3D biasa tetap dapat digunakan.
- Pustaka eksternal Three.js/AR.js, Tailwind CSS dan Google Fonts dimuat dari CDN; koneksi internet dibutuhkan untuk bagian tersebut.
- Tiga video demonstrasi edukatif singkat tersedia secara lokal di `assets/videos/`. Video tersebut berupa visualisasi gambar referensi dengan keterangan konsep, bukan rekaman praktik perangkat keras nyata.
- Website ini merupakan prototipe pembelajaran, bukan perangkat keselamatan industri.


## Aplikasi pengganti
- **Game:** `assets/games/electro-bird-challenge.html` menggantikan game UFO. Game ditampilkan di bagian **Game Ketapel** dan dapat dibuka di tab baru. Musik latar memakai `assets/audio/Angry_Birds_Theme_320k.mp3`. Pastikan Anda berhak memakai file musik tersebut sebelum website dipublikasikan.
- **Tampilan:** lapisan gaya baru ada di `css/theme.css` (dimuat setelah `style.css`).
- **Simulasi:** `assets/simulations/mode_1_saja.html` menggunakan file Mode 1 terbaru (Bedah 3D), tanpa Mode 2. Aplikasi ditampilkan di bagian **Simulasi** dan dapat dibuka di tab baru.
- Ketiga aplikasi (game, simulasi, dan AR) tetap berupa file HTML mandiri dan disematkan menggunakan iframe agar CSS/JavaScript masing-masing tidak mengganggu halaman utama.
- File `js/simulation.js` lama tetap disimpan sebagai arsip kompatibilitas, tetapi tidak lagi dimuat oleh `index.html`.

- **AR:** `simulasii_ar.html` diganti dengan file AR Media Hiro yang diberikan. Paket ini berisi proyek web, bukan APK Android hasil build ulang.
