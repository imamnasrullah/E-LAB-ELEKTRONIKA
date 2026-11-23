# E-LAB ELEKTRONIKA
Media Pembelajaran Berbasis Komputer Model Simulasi pada Materi Sensor, Transduser, dan Aktuator Terintegrasi Augmented Reality (AR).

## Fitur
- Materi sensor HC-SR04, transduser/sensor gas MQ-2, dan aktuator servo SG90.
- Narasi materi menggunakan Web Speech API (text-to-speech Bahasa Indonesia jika tersedia di browser).
- Aplikasi simulasi **Elektronika 3D Studio (TA MP1.html)** yang disematkan melalui iframe.
- Penampil ilustrasi 3D dan tiga mode AR marker-based (Hiro) berbasis A-Frame + AR.js.
- Game **UFO Lunar Racing 3D** dengan lintasan Bulan, kontrol keyboard/touch, lawan AI, power-up, dan kuis bonus elektronika.
- Tiga slot video demonstrasi lokal, kuis 10 soal beserta nilai dan pembahasan, serta indikator progres modul.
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
│   └── ufo_lunar_racing.html
├── assets/simulations/
│   └── TA MP1.html
├── assets/
│   ├── images/
│   ├── audio/
│   ├── videos/
│   ├── models/
│   └── markers/
└── README.md
```

## Mengganti aset
### Video
Letakkan video MP4 pada `assets/videos/` dengan nama `sensor-demo.mp4`, `transduser-demo.mp4`, dan `aktuator-demo.mp4`. Alternatifnya, ubah atribut `src` pada elemen `<source>` di `index.html`. Poster video dapat diganti dengan gambar sendiri.

### Audio
Tombol narasi menggunakan Web Speech API sehingga tidak memerlukan file audio. Untuk memakai rekaman narasi sendiri, letakkan MP3/OGG pada `assets/audio/`, lalu tambahkan elemen `<audio controls src="assets/audio/nama-file.mp3">` di bagian materi yang diinginkan.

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
- Tiga video demonstrasi disediakan sebagai slot. File video aktual tidak disertakan; pengajar dapat memasukkan rekaman demonstrasi sendiri.
- Website ini merupakan prototipe pembelajaran, bukan perangkat keselamatan industri.


## Aplikasi pengganti
- **Game:** `assets/games/ufo_lunar_racing.html` menggantikan game lama. Game ditampilkan di bagian **Game 3D** dan dapat dibuka di tab baru.
- **Simulasi:** `assets/simulations/TA MP1.html` menggantikan panel simulasi lama. Aplikasi ditampilkan di bagian **Simulasi** dan dapat dibuka di tab baru.
- Kedua aplikasi tetap berupa file HTML mandiri dan disematkan menggunakan iframe agar CSS/JavaScript masing-masing tidak mengganggu halaman utama.
- File `js/simulation.js` lama tetap disimpan sebagai arsip kompatibilitas, tetapi tidak lagi dimuat oleh `index.html`.
