# GenZie Tools — Security hardening

## Proteksi yang ditambahkan
- Security headers: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, dan `Permissions-Policy`.
- Nonaktifkan directory listing pada Apache/Nginx.
- CSP membatasi sumber script, font, media, gambar, dan koneksi API yang dipakai website.
- `SECURITY-NOTES.md` mendokumentasikan batas perlindungan source code dan pengamanan API key.

## Pasang sesuai hosting
- **Netlify / Cloudflare Pages:** file `_headers` harus berada di folder publish root.
- **Apache:** `.htaccess` harus berada di document root dan `mod_headers` aktif.
- **Nginx:** gabungkan isi `nginx-security.conf` ke dalam blok `server {}`.
- **GitHub Pages:** tidak menerapkan `_headers` atau `.htaccess`. Gunakan HTTPS, jangan menyimpan rahasia di repository, dan pertimbangkan reverse proxy/CDN yang dapat mengatur response headers.

## Batas penting
Website HTML/CSS/JavaScript yang dikirim ke browser tidak dapat dibuat 100% anti-copy. Pengunjung tetap dapat melihat source, file JavaScript, dan request jaringan melalui Developer Tools. Minify/obfuscate hanya memperlambat pembacaan, bukan mengunci source. Jangan mengandalkan blokir klik kanan atau F12 sebagai keamanan.

Untuk melindungi bagian yang benar-benar rahasia:
1. Pindahkan logika penting ke backend/API server.
2. Simpan API key dan kredensial hanya sebagai environment variables di server.
3. Terapkan autentikasi, otorisasi per endpoint, rate limiting, validasi input server-side, dan logging.
4. Jangan pernah menaruh password admin, private key, token, atau Gemini API key pemilik di `app.js`, `auth.js`, HTML, maupun repository.
5. Aktifkan MFA pada akun hosting dan repository; batasi akses collaborator; aktifkan secret scanning.
6. Gunakan lisensi dan pemberitahuan hak cipta untuk menetapkan hak penggunaan. Ini bukan penghalang teknis penyalinan.

## Uji setelah deploy
- Periksa response headers dengan browser DevTools → Network → dokumen utama → Response Headers.
- Periksa Console untuk pelanggaran CSP. Jika fitur sah terblokir, sesuaikan directive hanya untuk domain yang benar-benar diperlukan.
- Pastikan login diuji: autentikasi berbasis JavaScript/localStorage bukan pengamanan akun yang kuat karena dapat dimodifikasi di browser.
