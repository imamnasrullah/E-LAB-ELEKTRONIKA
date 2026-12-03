# E-LAB ELEKTRONIKA
Media Pembelajaran Berbasis Komputer Model Simulasi pada Materi Sensor, Transduser, dan Aktuator Terintegrasi Augmented Reality (AR).

## Fitur
- Materi sensor HC-SR04, transduser/sensor gas MQ-2, dan aktuator servo SG90.
- Aplikasi simulasi **Elektronika 3D Studio (TA MP1.html)** yang disematkan melalui iframe.
- Penampil ilustrasi 3D dan tiga mode AR marker-based (Hiro) berbasis A-Frame + AR.js.
- Game ketapel **Electro Bird Challenge**: 8 level + bos, monster, dinding batu, rintangan kayu, dan kuis elektronika dengan pembahasan.
- Tiga video demonstrasi MP4 lokal, kuis 10 soal beserta nilai dan pembahasan, serta indikator progres modul.
- Sidebar navigasi terpadu dan tema visual konsisten pada seluruh halaman utama.
- Gambar modul menggunakan gambar referensi sensor, transduser, dan aktuator yang diberikan.
- Tata letak responsif untuk desktop dan ponsel.

## Menjalankan dengan VS Code Live Server
1. Ekstrak folder `E-LAB-ELEKTRONIKA`.
2. Buka folder tersebut di Visual Studio Code.
3. Pastikan koneksi internet tersedia karena kedua aplikasi HTML menggunakan pustaka eksternal dari CDN.
4. Pasang ekstensi **Live Server** jika belum ada.
5. Klik kanan `index.html` → **Open with Live Server**.
6. Buka alamat localhost yang muncul. Untuk kamera AR, berikan izin kamera.
6. AR memerlukan koneksi internet untuk memuat A-Frame/AR.js dari CDN. Pada perangkat selain localhost, gunakan hosting HTTPS.

## Struktur
```text
E-LAB-ELEKTRONIKA/
├── index.html
├── css/style.css
├── js/
│   ├── app.js
│   ├── simulation.js (legacy; tidak lagi dimuat)
│   ├── ar.js
│   └── quiz.js
├── assets/games/
│   └── electro-bird-challenge.html
├── assets/simulations/
│   └── TA MP1.html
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
Model pada penampil dan AR saat ini dibuat secara prosedural dengan CSS dan primitive A-Frame, sehingga tidak memerlukan file model eksternal. Untuk menggantinya dengan GLB/GLTF, salin model ke `assets/models/`, lalu gunakan komponen A-Frame `gltf-model` pada entity model di `js/ar.js`. Pastikan model berlisensi sesuai dan ukurannya/posisinya disesuaikan terhadap marker.

### Marker AR
AR menggunakan marker preset **Hiro** dari AR.js. Cetak marker Hiro dari sumber dokumentasi AR.js atau gunakan referensi marker pada `assets/markers/hiro-marker-info.svg`. Marker harus terlihat jelas oleh kamera. Semua tiga pengalaman AR menggunakan marker Hiro yang sama; komponen yang tampil berubah sesuai pilihan modul.

## Catatan teknis dan batasan
- Simulasi angka bersifat edukatif dan bukan pengukuran perangkat nyata. Nilai MQ-2 adalah respons relatif 0–100, bukan ppm dan bukan hasil kalibrasi.
- Model 3D adalah ilustrasi untuk pengenalan bentuk, bukan model CAD presisi.
- AR memerlukan kamera yang didukung browser, izin pengguna, koneksi internet, dan konteks aman (localhost/HTTPS). Jika kamera tidak tersedia, penampil 3D biasa tetap dapat digunakan.
- Pustaka eksternal A-Frame/AR.js dan Google Fonts dimuat dari CDN; koneksi internet dibutuhkan untuk bagian tersebut.
- Tiga video demonstrasi edukatif singkat tersedia secara lokal di `assets/videos/`. Video tersebut berupa visualisasi gambar referensi dengan keterangan konsep, bukan rekaman praktik perangkat keras nyata.
- Website ini merupakan prototipe pembelajaran, bukan perangkat keselamatan industri.


## Aplikasi pengganti
- **Game:** `assets/games/electro-bird-challenge.html` menggantikan game UFO. Game ditampilkan di bagian **Game Ketapel** dan dapat dibuka di tab baru. Musik latar memakai `assets/audio/Angry_Birds_Theme_320k.mp3`. Pastikan Anda berhak memakai file musik tersebut sebelum website dipublikasikan.
- **Tampilan:** lapisan gaya baru ada di `css/theme.css` (dimuat setelah `style.css`).
- **Simulasi:** `assets/simulations/TA MP1.html` menggantikan panel simulasi lama. Aplikasi ditampilkan di bagian **Simulasi** dan dapat dibuka di tab baru.
- Kedua aplikasi tetap berupa file HTML mandiri dan disematkan menggunakan iframe agar CSS/JavaScript masing-masing tidak mengganggu halaman utama.
- File `js/simulation.js` lama tetap disimpan sebagai arsip kompatibilitas, tetapi tidak lagi dimuat oleh `index.html`.
