# GenZie Tools — V2 AI

Website toolkit original berbasis HTML, CSS, dan JavaScript. Seluruh file utama berada di root agar mudah diunggah ke GitHub Pages.

## Fitur

### Tools umum
- JSON Formatter
- Base64 Encoder / Decoder
- URL Encoder / Decoder
- Password Generator
- UUID Generator
- Text Case Converter
- Word Counter
- Timestamp Converter
- Color Converter
- Image Compressor
- MHD AI (Medium High Detail) AI: penjernihan otomatis dengan auto-levels + penajaman ringan, slider before/after, dan unduh hasil
- Text Diff Checker

### Fitur tambahan
- AI Caption Generator untuk TikTok dan Instagram
- AI Prompt Enhancer untuk memperjelas dan menyusun prompt
- Ringkasan pelajaran SMP kelas 7, 8, dan 9 dengan pilihan mata pelajaran
- Mode gelap/terang, pencarian tools, filter kategori, dan tampilan responsif

## Menjalankan dan mengunggah ke GitHub Pages
1. Ekstrak ZIP.
2. Upload `index.html`, `style.css`, `app.js`, dan `README.md` ke root repository GitHub (jangan masukkan ke folder lain).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Buka alamat GitHub Pages setelah proses deployment selesai.

## Mengaktifkan AI Gemini
1. Buka menu AI Caption Generator atau AI Prompt Enhancer.
2. Buka bagian **Pengaturan Gemini AI**.
3. Buat API Key di Google AI Studio: https://aistudio.google.com/app/apikey
4. Tempel API Key dan tekan **Simpan untuk sesi ini**.
5. Masukkan kebutuhanmu lalu jalankan fitur AI.

AI menggunakan Gemini API `generateContent` dan memerlukan koneksi internet, API Key aktif, serta kuota yang tersedia.

### Peringatan keamanan penting
Versi GitHub Pages ini memanggil Gemini langsung dari browser agar bisa berjalan tanpa backend. API Key disimpan sementara di `sessionStorage`, tidak ditulis di source code repository, dan dapat dihapus dari pengaturan. Namun, key tetap dapat diperiksa oleh orang yang mengendalikan browser/perangkat saat digunakan. Karena itu:
- Jangan memasukkan API Key pribadi pemilik website ke source code publik.
- Jangan membagikan API Key kepada pengunjung.
- Untuk website publik dengan banyak pengguna, gunakan backend/proxy server dan simpan API Key sebagai environment variable di server.
- Jangan masukkan data pribadi, kata sandi, atau informasi rahasia ke prompt AI.

## Ringkasan pelajaran
Materi SMP adalah ringkasan pengantar berdasarkan cakupan umum. Urutan, kedalaman, pilihan mata pelajaran Seni/Prakarya, dan rincian pembelajaran dapat berbeda antar sekolah. Cocokkan dengan buku, modul, dan tujuan pembelajaran dari guru.

## Catatan
- Tool non-AI memproses data secara lokal di browser.
- Fitur AI mengirim prompt ke Google Gemini setelah pengguna mengaktifkan API Key.
- Website dibuat dari nol dan tidak menyalin source code situs referensi.
- Gunakan browser modern dan HTTPS untuk dukungan API browser.

## Struktur file
Semua file berada pada satu tingkat:
- `index.html`
- `style.css`
- `app.js`
- `README.md`


## Generator Caption dan Prompt
Fitur caption dan prompt berjalan secara lokal menggunakan template JavaScript. Tidak membutuhkan Gemini API Key, akun, atau server. Hasil bukan keluaran model AI online; silakan edit hasil sesuai kebutuhan.


## Video background
Website ini memakai `background-video.mp4` sebagai video latar otomatis (muted, loop, playsinline). Pastikan file ini diunggah bersama `index.html`, `style.css`, dan `app.js` ke root repository GitHub Pages. Panel dibuat transparan dengan efek blur agar video tetap terlihat.


## Perbaikan video background
- `background-video.mp4` harus berada satu tingkat dengan `index.html`.
- CSS sudah diatur agar latar `body` transparan dan tidak menutupi video.
- Jika video tidak autoplay pada browser tertentu, ketuk layar sekali atau periksa mode hemat data/baterai.


## CapCut Finder
CapCut Finder menerima kata kunci bebas dan menampilkan kartu hasil pencarian di dalam GUI GenZie Tools. Tombol “Lihat hasil sumber” hanya membuka pencarian TikTok jika ditekan. Cover kartu adalah placeholder; integrasi feed template resmi/real-time belum tersedia karena memerlukan API sumber yang sah dan stabil.


## Video banner di setiap menu
- `menu-banner.mp4` adalah video banner di bawah navigasi dan di atas konten.
- Video tampil di beranda dan semua halaman tool.
- Elemen video ditempatkan di luar `#app`, sehingga navigasi antar-menu tidak membuat video mulai ulang.
- Atribut `loop` membuat video mengulang otomatis setelah durasi selesai.
- Pastikan `menu-banner.mp4` ikut diunggah ke root repository GitHub Pages bersama file lainnya.


### Upload PowerPoint untuk soal matematika
Fitur matematika juga menerima file `.pptx`. Teks dari tiap slide dibaca berurutan di browser menggunakan JSZip; gambar yang tertanam dalam slide dan rumus berbentuk gambar tidak otomatis diekstrak. Periksa hasil teks sebelum menyelesaikan soal.

## Peningkatan matematika: soal banyak nomor, geometri, dan OCR PDF
- Pemisahan soal diperbaiki agar kalimat dalam satu soal tidak langsung dianggap sebagai nomor terpisah. Pemisahan mengutamakan penanda nomor soal.
- Ditambahkan penyelesaian khusus Teorema Pythagoras untuk soal tangga/tembok serta soal jarak dua titik dengan rute utara/selatan dan timur.
- PDF yang berupa hasil scan tanpa lapisan teks kini dirender per halaman lalu dibaca dengan OCR Tesseract (membutuhkan internet saat pustaka dan model bahasa dimuat).
- File gambar JPG/PNG/WEBP tetap dibaca dengan OCR. Hasil OCR dapat keliru membaca angka, satuan, atau simbol; selalu periksa teks hasil ekstraksi.
- Batasan: ini bukan model AI visi umum. Diagram kompleks, bentuk geometri tanpa keterangan teks, tabel, rumus tulisan tangan, dan soal non-matematika khusus belum tentu dapat dianalisis otomatis. PPTX saat ini mengekstrak teks slide, bukan otomatis membaca gambar yang tertanam di slide.

## Analisis visual soal matematika
- Tombol **Analisis gambar & kerjakan semua dengan AI** memakai Gemini multimodal untuk membaca gambar/diagram matematika dan mengerjakan banyak nomor sekaligus.
- Mendukung gambar JPG/JPEG/PNG/WEBP dan PDF (batas 12 MB untuk gambar, 15 MB untuk PDF). Untuk DOCX/PPTX/TXT, tekan **Ambil teks dari file** terlebih dahulu; hasil ekstraksi akan dianalisis sebagai teks.
- Fitur ini membutuhkan API key Gemini yang dimasukkan oleh pengguna pada halaman matematika. Kunci disimpan sementara di `sessionStorage` setelah analisis berhasil dan tidak ditulis ke file website.
- PENTING: Karena GitHub Pages menjalankan JavaScript di browser, API key dapat terlihat oleh orang yang mengendalikan browser saat dipakai. Jangan memasukkan API key pribadi pemilik website ke source code atau membagikannya kepada pengunjung. Untuk website publik, gunakan backend/proxy yang aman dan pembatasan kuota.
- Analisis visual memerlukan internet, API key yang aktif, dan kuota layanan. Periksa kembali hasil AI terutama angka, satuan, dan diagram yang buram.


## Perpustakaan materi SMP bergaya buku
- Menu Ringkasan Pelajaran SMP kini memiliki tampilan buku digital: sampul, pilihan kelas 7/8/9, daftar mata pelajaran, daftar bab, dan halaman baca per bab.
- Materi disusun menjadi bab ringkas dengan pokok bahasan, panduan memahami konsep, tujuan belajar, dan pertanyaan latihan.
- Mencakup mata pelajaran umum: Pendidikan Pancasila, Bahasa Indonesia, Matematika, IPA, IPS, Bahasa Inggris, Informatika, PJOK, Seni/Prakarya, serta Pendidikan Agama dan Budi Pekerti.
- Materi merupakan ringkasan pendamping berdasarkan cakupan umum Kurikulum Merdeka/Fase D, bukan salinan lengkap buku resmi atau jaminan seluruh ATP sekolah. Sesuaikan dengan buku dan modul yang ditetapkan guru.


## Sistem access key menu pilihan
- Access key global untuk membuka seluruh website sudah dihapus.
- Website dan beranda kini dapat dibuka tanpa key.
- Access key hanya diminta saat membuka empat menu: AI Prompt Enhancer, Pendeteksi Paragraf, Pemecah Soal Matematika, dan Ringkasan Pelajaran SMP kelas 7–9.
- Setelah key benar, akses menu tersebut tersimpan selama sesi browser.
- Catatan: validasi key di website statis (HTML/JavaScript/GitHub Pages) dapat dilihat melalui source code. Untuk perlindungan sungguhan, validasi perlu dipindahkan ke backend/server.

## GenZie Fun Tools
- Love Calculator: skor kecocokan nama untuk hiburan.
- Best Friend Test: kuis 8 pertanyaan tentang kekompakan sahabat.
- Personality Test: kuis refleksi 8 pertanyaan, bukan diagnosis atau label permanen.
Semua fitur berjalan lokal di browser.


## Login website (GenZie Tools)

- Login awal: username `admin`, password `admin12345`.
- Untuk mengganti login, buka `auth-config.js`, lalu ubah `username` dan `password`.
- Login disimpan di perangkat jika opsi **Tetap masuk di perangkat ini** dicentang.
- Tombol **Keluar** tersedia di navbar setelah login.
- Buka `index.html` melalui hosting/static server agar semua file relatif termuat.

**Catatan keamanan:** ini adalah gerbang login sisi browser untuk website statis. Kredensial berada di JavaScript dan dapat dilihat melalui source/DevTools; jangan gunakan untuk melindungi data sensitif atau akun bernilai tinggi. Login server-side membutuhkan backend.


## Register akun

- Klik **Belum punya akun? Daftar** di halaman login.
- Username 3–24 karakter; boleh huruf, angka, titik, garis bawah, atau tanda hubung.
- Password minimal 6 karakter dan harus dikonfirmasi.
- Setelah register berhasil, login menggunakan akun yang baru dibuat.
- Akun register disimpan di `localStorage` browser tersebut. Akun tidak otomatis tersinkron ke perangkat lain.

**Penting:** register/login ini masih client-side untuk website statis. Password tersimpan di browser dan bisa dilihat pengguna yang mengakses DevTools. Untuk akun sungguhan multi-user, gunakan backend + database dan password hashing.


### Login setiap kali website dibuka
Versi ini selalu menampilkan halaman Login/Register saat website dimuat atau di-refresh. Setelah login, navigasi menu tetap bisa dilakukan tanpa login ulang sampai halaman dimuat kembali.


## Admin dan Premium (versi terbaru)
- Akun admin bawaan: username `RUNZ`, password `runzi000`.
- Akun admin tampil dengan role Admin setelah login.
- Saat access key menu valid dimasukkan, role sesi berubah menjadi Premium.
- **Peringatan:** Role, akun, dan key masih divalidasi di browser; untuk keamanan sungguhan diperlukan backend/database.


## Jam Dunia dan Word Counter dengan access key
- Jam Dunia dan Word Counter sekarang termasuk menu yang meminta access key.
- Access key tetap mengikuti konfigurasi `MENU_ACCESS_KEYS` di `app.js`.
- Tampilan ikon emoji di daftar fitur dihapus; ikon memakai simbol tipografi.


## GenZie Tools — Ekspansi 15 Tools + 10 Mini-Games
### 15 tools baru
- Panduan belajar investasi emas + kalkulator selisih simulasi.
- Panduan trading pemula + kalkulator batas risiko simulasi.
- Budget Planner, Pomodoro Focus, Smart To-do List, Habit Tracker.
- QR Code Generator, Unit Converter, Markdown Preview, Gradient Studio.
- Invoice Generator, Flashcard Maker, Study Planner.
- Password Strength Check, Link Inspector.

### 10 mini-games baru
Tic-Tac-Toe, Memory Match, Number Guess, Rock Paper Scissors, Reaction Test, Math Sprint, Word Scramble, Click Challenge, Sequence Memory, dan Typing Challenge.

Materi emas dan trading merupakan edukasi umum, bukan rekomendasi transaksi. Fitur simulasi tidak menghubungkan ke broker atau melakukan transaksi. Pengguna di bawah 18 tahun sebaiknya menggunakan mode belajar/simulasi bersama orang tua atau wali; layanan keuangan dapat menerapkan batas usia dan verifikasi identitas. QR generator memuat pustaka QR dari CDN saat digunakan.


## Security hardening
Baca `SECURITY-NOTES.md` sebelum deploy. Konfigurasi header tersedia di `_headers` (Netlify/Cloudflare Pages), `.htaccess` (Apache), dan `nginx-security.conf` (Nginx). GitHub Pages tidak membaca konfigurasi header tersebut. Source frontend tetap dapat dilihat browser; rahasia dan logika sensitif harus berada di backend.


## QR Code Generator — tautan dan foto
- Mode **QR tautan** memvalidasi URL HTTP/HTTPS lalu membuat QR yang membuka alamat tersebut saat dipindai.
- Mode **QR foto** mengunggah gambar ke Cloudinary melalui unsigned upload preset, lalu membuat QR dari `secure_url` yang dikembalikan Cloudinary. Foto dapat dibuka dari perangkat lain selama URL dan asetnya masih tersedia.
- Setup foto: buat akun Cloudinary, buka Settings → Upload → Upload presets → Add upload preset, pilih **Unsigned**, simpan preset, lalu masukkan cloud name dan nama preset pada tool QR GenZie. Jangan menaruh API secret di website.
- Foto yang diunggah melalui mode ini memiliki URL publik. Jangan unggah foto pribadi atau sensitif. Pengelolaan/penghapusan file dilakukan dari akun Cloudinary.
- QR tidak menyimpan foto secara langsung. QR menyimpan URL; karena itu hosting gambar diperlukan agar foto dapat dibuka dari HP lain.


### Banner video persisten
- Video `banner-video.mp4` berada di luar area render aplikasi (`#app`), sehingga elemen video tidak dibuat ulang saat berpindah halaman.
- Video berjalan otomatis, muted, loop, dan inline pada perangkat mobile.
