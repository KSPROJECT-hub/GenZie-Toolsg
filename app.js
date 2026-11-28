/* GenZie Tools — seluruh tool dasar berjalan di browser tanpa mengirim data ke server. */
const tools = [
 {id:"json",name:"JSON Formatter",cat:"Developer",icon:"{}",desc:"Rapikan, validasi, dan minify data JSON."},
 {id:"base64",name:"Base64 Encoder",cat:"Developer",icon:"⇄",desc:"Encode dan decode teks ke format Base64."},
 {id:"url",name:"URL Encoder",cat:"Developer",icon:"↗",desc:"Encode atau decode komponen URL dengan aman."},
 {id:"password",name:"Password Generator",cat:"Security",icon:"PW",desc:"Buat kata sandi acak dengan opsi karakter."},
 {id:"uuid",name:"UUID Generator",cat:"Developer",icon:"⌗",desc:"Buat UUID versi 4 secara acak."},
 {id:"case",name:"Text Case Converter",cat:"Text",icon:"Aa",desc:"Ubah teks ke uppercase, lowercase, dan lainnya."},
 {id:"counter",name:"Word Counter",cat:"Text",icon:"≡",desc:"Hitung kata, karakter, kalimat, dan paragraf."},
 {id:"paragraph",name:"Pendeteksi Paragraf",cat:"Education",icon:"TXT",desc:"Identifikasi pola deduktif, induktif, atau campuran beserta alasannya."},
 {id:"math",name:"Pemecah Soal Matematika",cat:"Education",icon:"➗",desc:"Hitung operasi matematika dan selesaikan persamaan linear dengan langkah pengerjaan."},
 {id:"timestamp",name:"Timestamp Converter",cat:"Developer",icon:"◷",desc:"Konversi Unix timestamp ke tanggal dan sebaliknya."},
 {id:"worldclock",name:"Jam Dunia",cat:"Developer",icon:"CLK",desc:"Lihat waktu real-time di berbagai kota dunia."},
 {id:"color",name:"Color Converter",cat:"Design",icon:"◉",desc:"Konversi HEX, RGB, dan HSL."},
 {id:"image",name:"Image Compressor",cat:"Media",icon:"▧",desc:"Kompres gambar di browser dan unduh hasilnya."},
 {id:"enhance",name:"MHD AI (Medium High Detail) AI",cat:"Media",icon:"MHD",desc:"Jernihkan foto otomatis dan bandingkan before–after dengan slider."},
 {id:"diff",name:"Text Diff Checker",cat:"Text",icon:"⇆",desc:"Bandingkan dua teks untuk melihat perbedaannya."},
 {id:"caption",name:"AI Caption Generator",cat:"AI",icon:"CAP",desc:"Buat caption TikTok dan Instagram dengan generator lokal."},
 {id:"prompt",name:"AI Prompt Enhancer",cat:"AI",icon:"AI",desc:"Ubah ide sederhana menjadi prompt AI yang lebih terarah."},
 {id:"smp",name:"Ringkasan Pelajaran SMP",cat:"Education",icon:"EDU",desc:"Materi ringkas kelas 7, 8, dan 9 Kurikulum Merdeka."},
 {id:"brat",name:"Create Image Brat",cat:"Media",icon:"IMG",desc:"Buat gambar bergaya brat dengan teks pilihanmu."},
 {id:"love",name:"Love Calculator",cat:"Fun",icon:"LOVE",desc:"Hitung skor kecocokan nama untuk hiburan."},
 {id:"friend",name:"Best Friend Test",cat:"Fun",icon:"BFF",desc:"Uji kekompakan kamu dan sahabat lewat kuis."},
 {id:"personality",name:"Personality Test",cat:"Fun",icon:"IQ",desc:"Kenali kecenderungan kepribadian lewat kuis singkat."},
 {id:"gold-guide",name:"Panduan Investasi Emas",cat:"Finance",icon:"Au",desc:"Pelajari emas, risiko, biaya, dan cara membandingkan produk."},
 {id:"trading-guide",name:"Panduan Trading Pemula",cat:"Finance",icon:"Tr",desc:"Belajar trading, manajemen risiko, dan simulasi tanpa uang asli."},
 {id:"budget",name:"Budget Planner",cat:"Productivity",icon:"Rp",desc:"Susun anggaran dan pantau sisa uang."},
 {id:"pomodoro",name:"Pomodoro Focus",cat:"Productivity",icon:"25",desc:"Timer fokus dan istirahat."},
 {id:"todo",name:"Smart To-do List",cat:"Productivity",icon:"✓",desc:"Kelola tugas harian dengan daftar prioritas."},
 {id:"habit",name:"Habit Tracker",cat:"Productivity",icon:"7",desc:"Pantau kebiasaan positif selama tujuh hari."},
 {id:"qr",name:"QR Code Generator",cat:"Media",icon:"QR",desc:"Buat QR dari teks atau tautan."},
 {id:"unit",name:"Unit Converter",cat:"Utility",icon:"↔",desc:"Konversi panjang, berat, suhu, dan data."},
 {id:"markdown",name:"Markdown Preview",cat:"Developer",icon:"MD",desc:"Tulis Markdown dan lihat pratinjau."},
 {id:"gradient",name:"Gradient Studio",cat:"Design",icon:"◩",desc:"Buat CSS gradient dan salin kodenya."},
 {id:"invoice",name:"Invoice Generator",cat:"Productivity",icon:"ID",desc:"Buat ringkasan invoice sederhana."},
 {id:"flashcards",name:"Flashcard Maker",cat:"Education",icon:"FC",desc:"Buat kartu tanya-jawab untuk belajar."},
 {id:"studyplan",name:"Study Planner",cat:"Education",icon:"SP",desc:"Susun jadwal belajar mingguan."},
 {id:"passcheck",name:"Password Strength Check",cat:"Security",icon:"PW",desc:"Periksa kualitas kata sandi secara lokal."},
 {id:"linkcheck",name:"Link Inspector",cat:"Developer",icon:"URL",desc:"Urai komponen URL dan periksa formatnya."},
 {id:"game-ttt",name:"Tic-Tac-Toe",cat:"Fun",icon:"XO",desc:"Pilih lawan AI atau main bergantian dengan teman di satu perangkat."},
 {id:"game-memory",name:"Memory Match",cat:"Fun",icon:"MM",desc:"Cari pasangan kartu yang sama."},
 {id:"game-guess",name:"Number Guess",cat:"Fun",icon:"?",desc:"Tebak angka rahasia dari 1 sampai 100."},
 {id:"game-rps",name:"Rock Paper Scissors",cat:"Fun",icon:"RPS",desc:"Main suit melawan komputer."},
 {id:"game-reaction",name:"Reaction Test",cat:"Fun",icon:"RT",desc:"Uji kecepatan reaksimu."},
 {id:"game-math",name:"Math Sprint",cat:"Fun",icon:"＋",desc:"Jawab soal hitung singkat."},
 {id:"game-word",name:"Word Scramble",cat:"Fun",icon:"WS",desc:"Susun kembali huruf menjadi kata."},
 {id:"game-click",name:"Click Challenge",cat:"Fun",icon:"10",desc:"Kumpulkan klik selama 10 detik."},
 {id:"game-sequence",name:"Sequence Memory",cat:"Fun",icon:"SEQ",desc:"Ingat urutan angka yang muncul."},
 {id:"game-typing",name:"Typing Challenge",cat:"Fun",icon:"ABC",desc:"Uji ketepatan mengetik kalimat."},
];
const categories=["Semua","Developer","Text","Security","Design","Media","AI","Education","Finance","Productivity","Utility","Fun"];
const app=document.getElementById("app");
let activeCategory="Semua", searchTerm="";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function home(){
 app.innerHTML=`<section class="hero"><div class="eyebrow"><span class="pulse"></span> DIGITAL TOOLKIT · GRATIS</div><h1>Semua alat digital.<br><span>Satu tempat.</span></h1><p class="hero-copy">Tools produktivitas, AI, dan materi belajar SMP dalam satu tempat yang praktis dan responsif.</p><label class="search-wrap"><span>⌕</span><input id="searchInput" type="search" placeholder="" value="${esc(searchTerm)}" autocomplete="off"><kbd>/</kbd></label></section><section class="tool-section"><div class="section-heading"><div><div class="eyebrow">JELAJAHI KOLEKSI</div><h2>Temukan tools kamu</h2></div><span id="toolCount" class="count-pill"></span></div><div id="categoryFilters" class="filters"></div><div id="toolGrid" class="tool-grid"></div><div id="emptyState" class="empty hidden">Tidak ada tools yang cocok. Coba kata kunci lain.</div></section><footer><span class="brand-mini">GenZie Tools</span><span>Dibuat dari nol · Data diproses di perangkatmu</span><span>© ${new Date().getFullYear()}</span></footer>`;
 // Animasi hanya untuk tampilan GUI utama saat beranda dibuka.
 [document.querySelector(".topbar"),app.querySelector(".hero"),app.querySelector(".tool-section"),app.querySelector("footer")].forEach(el=>{
  if(!el)return;
  el.classList.remove("gui-enter");
  void el.offsetWidth;
  el.classList.add("gui-enter");
  el.addEventListener("animationend",()=>el.classList.remove("gui-enter"),{once:true});
 });
 renderCards();
 document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value;renderCards()});
}
function renderCards(){
 const grid=document.getElementById("toolGrid");if(!grid)return;
 const filtered=tools.filter(t=>(activeCategory==="Semua"||t.cat===activeCategory)&&`${t.name} ${t.desc} ${t.cat}`.toLowerCase().includes(searchTerm.toLowerCase()));
 document.getElementById("toolCount").textContent=`${filtered.length} tools`;
 document.getElementById("categoryFilters").innerHTML=categories.map(c=>`<button class="filter ${activeCategory===c?"active":""}" data-cat="${c}">${c}</button>`).join("");
 document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.cat;renderCards()});
 grid.innerHTML=filtered.map((t,i)=>`<a class="tool-card" data-tool="${t.id}" href="#/${t.id}" aria-label="Buka ${t.name}"><span class="tool-card-top"><span class="tool-category">${t.cat}</span><span class="tool-index">${String(i+1).padStart(2,"0")}</span></span><span class="tool-card-main"><span class="tool-icon" aria-hidden="true">${t.icon}</span><span class="tool-arrow" aria-hidden="true">↗</span></span><h3>${t.name}</h3><p>${t.desc}</p><span class="card-cta">Buka tool <span aria-hidden="true">→</span></span></a>`).join("");
 document.getElementById("emptyState").classList.toggle("hidden",filtered.length!==0);
}
const pageInfo={
 json:["JSON Formatter","Validasi dan rapikan JSON langsung di perangkatmu."],
 base64:["Base64 Encoder / Decoder","Ubah teks ke Base64 atau kembalikan Base64 menjadi teks."],
 url:["URL Encoder / Decoder","Encode teks untuk URL atau decode teks URL."],
 password:["Password Generator","Buat kata sandi acak. Hasil dibuat secara lokal di browser."],
 uuid:["UUID Generator","Buat UUID v4 menggunakan generator acak kriptografis browser."],
 case:["Text Case Converter","Ubah format huruf teks dengan satu klik."],
 counter:["Word Counter","Lihat statistik teks secara langsung."],
 paragraph:["Pendeteksi Deduktif, Induktif & Campuran","Tempel paragraf untuk memperkirakan letak gagasan utamanya."],
 math:["Pemecah Soal Matematika","Masukkan soal hitungan, persamaan, atau soal cerita. Bisa memproses banyak nomor sekaligus."],
 timestamp:["Timestamp Converter","Konversi waktu Unix dan tanggal lokal."],
 worldclock:["Jam Dunia","Pantau waktu real-time di berbagai kota dunia."],
 color:["Color Converter","Konversi warna HEX, RGB, dan HSL."],
 image:["Image Compressor","Kompres gambar di browser. File tidak diunggah ke server."],
 enhance:["MHD AI (Medium High Detail) AI","Jernihkan foto otomatis, lalu geser pembatas untuk membandingkan hasil sebelum dan sesudah."],
 diff:["Text Diff Checker","Bandingkan dua teks baris demi baris."],
 caption:["AI Caption Generator","Buat caption TikTok dan Instagram menggunakan template lokal."],
 prompt:["AI Prompt Enhancer","Ubah ide sederhana menjadi instruksi AI yang jelas dan profesional."],
 smp:["Ringkasan Pelajaran SMP","Pelajari ringkasan materi kelas 7, 8, dan 9 Kurikulum Merdeka."],
 brat:["Create Image Brat","Buat dan unduh gambar bergaya brat dengan teks pilihanmu."],
 love:["Love Calculator","Hitung skor kecocokan dua nama untuk hiburan."],
 friend:["Best Friend Test","Kuis singkat tentang kekompakan sahabat."],
 personality:["Personality Test","Kuis refleksi kecenderungan kepribadian."],
 "gold-guide":["Panduan Investasi Emas","Pelajari emas, risiko, biaya, dan cara membandingkan produk."],
 "trading-guide":["Panduan Trading Pemula","Belajar trading, manajemen risiko, dan simulasi tanpa uang asli."],
 "budget":["Budget Planner","Susun anggaran dan pantau sisa uang."],
 "pomodoro":["Pomodoro Focus","Timer fokus dan istirahat."],
 "todo":["Smart To-do List","Kelola tugas harian dengan daftar prioritas."],
 "habit":["Habit Tracker","Pantau kebiasaan positif selama tujuh hari."],
 "qr":["QR Code Generator","Buat QR dari teks atau tautan."],
 "unit":["Unit Converter","Konversi panjang, berat, suhu, dan data."],
 "markdown":["Markdown Preview","Tulis Markdown dan lihat pratinjau."],
 "gradient":["Gradient Studio","Buat CSS gradient dan salin kodenya."],
 "invoice":["Invoice Generator","Buat ringkasan invoice sederhana."],
 "flashcards":["Flashcard Maker","Buat kartu tanya-jawab untuk belajar."],
 "studyplan":["Study Planner","Susun jadwal belajar mingguan."],
 "passcheck":["Password Strength Check","Periksa kualitas kata sandi secara lokal."],
 "linkcheck":["Link Inspector","Urai komponen URL dan periksa formatnya."],
 "game-ttt":["Tic-Tac-Toe","Pilih lawan AI atau main bergantian dengan teman di satu perangkat."],
 "game-memory":["Memory Match","Cari pasangan kartu yang sama."],
 "game-guess":["Number Guess","Tebak angka rahasia dari 1 sampai 100."],
 "game-rps":["Rock Paper Scissors","Main suit melawan komputer."],
 "game-reaction":["Reaction Test","Uji kecepatan reaksimu."],
 "game-math":["Math Sprint","Jawab soal hitung singkat."],
 "game-word":["Word Scramble","Susun kembali huruf menjadi kata."],
 "game-click":["Click Challenge","Kumpulkan klik selama 10 detik."],
 "game-sequence":["Sequence Memory","Ingat urutan angka yang muncul."],
 "game-typing":["Typing Challenge","Uji ketepatan mengetik kalimat."],
};
function shell(id,body){const [title,desc]=pageInfo[id];app.innerHTML=`<div class="page-head"><a class="back-link" href="#/">← Kembali ke semua tools</a><h1>${title}</h1><p>${desc}</p></div><section class="workspace">${body}</section><footer><span class="brand-mini">GenZie Tools</span><span>Proses lokal di browser</span><span>© ${new Date().getFullYear()}</span></footer>`}
function field(label,id,placeholder="",area=false){return `<div class="field-group"><label class="field-label" for="${id}">${label}</label>${area?`<textarea class="field" id="${id}" placeholder="${placeholder}"></textarea>`:`<input class="field" id="${id}" placeholder="${placeholder}">`}</div>`}
function buttons(items){return `<div class="btn-row">${items.map(x=>`<button class="btn ${x.primary?"primary":""}" id="${x.id}">${x.text}</button>`).join("")}</div>`}
function output(id="result"){return `<div class="result" id="${id}" aria-live="polite">Hasil akan muncul di sini.</div>`}
function copyResult(id="result"){const v=document.getElementById(id)?.textContent||"";if(!v||v.startsWith("Hasil akan"))return; navigator.clipboard?.writeText(v).then(()=>alert("Hasil disalin." )).catch(()=>alert("Tidak bisa menyalin otomatis. Silakan salin manual."))}
function renderTool(id){
 if(!pageInfo[id]){location.hash="/";return}


 if(["gold-guide","trading-guide"].includes(id)){
  const gold=id==="gold-guide";
  const title=gold?"Panduan belajar investasi emas":"Panduan belajar trading";
  const content=gold?`
   <div class="notice">Materi edukasi, bukan rekomendasi membeli produk tertentu. Harga emas dapat naik dan turun; hasil masa lalu tidak menjamin hasil mendatang.</div>
   <h2>1. Pahami bentuk emas</h2><ul><li>Emas fisik: perhiasan atau emas batangan. Perhiasan biasanya memiliki ongkos pembuatan dan selisih jual-beli.</li><li>Produk tabungan/emas digital: cek siapa penyedia dan kustodian, bukti kepemilikan, biaya, spread, serta prosedur penarikan fisik.</li></ul>
   <h2>2. Periksa sebelum mengambil keputusan</h2><ol><li>Bandingkan harga beli dan harga buyback pada hari yang sama.</li><li>Hitung biaya administrasi, penyimpanan, pencetakan, pajak, dan pengiriman.</li><li>Periksa legalitas penyedia melalui kanal resmi regulator terkait dan baca syarat produk.</li><li>Gunakan dana yang tidak dibutuhkan untuk kebutuhan harian; hindari utang untuk mengejar kenaikan harga.</li><li>Catat tujuan dan jangka waktu. Emas bukan instrumen yang menjamin keuntungan.</li></ol>
   <h2>3. Simulasi biaya</h2>
   <div class="field-row"><div class="field-group"><label class="field-label">Harga beli per gram (Rp)</label><input class="field" id="buy" type="number" min="0" value="1500000"></div><div class="field-group"><label class="field-label">Harga jual kembali per gram (Rp)</label><input class="field" id="sell" type="number" min="0" value="1400000"></div></div>
   <div class="field-group"><label class="field-label">Berat (gram)</label><input class="field" id="grams" type="number" min="0" step="0.01" value="1"></div>
   <button class="btn primary" id="calc">Hitung selisih simulasi</button><div class="result" id="result">Masukkan angka untuk melihat simulasi.</div>
   <h2>Tempat belajar dan aplikasi</h2><ul><li><b><a href="https://play.google.com/store/apps/details?id=com.antam.digitalgold" target="_blank" rel="noopener">ANTAM Logam Mulia</a>:</b> aplikasi resmi ANTAM untuk informasi dan layanan emas; pendaftaran BRANKAS memerlukan verifikasi identitas.</li><li><b><a href="https://play.google.com/store/apps/details?id=com.pegadaiandigital" target="_blank" rel="noopener">Tring! by Pegadaian</a>:</b> pelajari fitur Tabungan Emas, biaya, dan ketentuan Pegadaian.</li><li><b><a href="https://id.tradingview.com/" target="_blank" rel="noopener">TradingView</a>:</b> grafik untuk belajar pergerakan harga, bukan pembelian emas fisik.</li></ul>
   <p class="notice">Untuk pengguna di bawah 18 tahun, gunakan materi edukasi dan simulasi bersama orang tua/wali. Layanan transaksi dan pembukaan akun dapat memiliki batas usia serta verifikasi identitas.</p>`
  :`
   <div class="notice">Trading memiliki risiko kehilangan modal. Mulai dari konsep dan akun simulasi; jangan gunakan uang pinjaman atau uang kebutuhan.</div>
   <h2>1. Kenali dasar trading</h2><ul><li>Instrumen: saham, obligasi, komoditas, dan aset lain memiliki karakteristik serta risiko berbeda.</li><li>Harga bergerak karena berita, kondisi ekonomi, likuiditas, dan sentimen pasar.</li><li>Bedakan trading jangka pendek dengan investasi jangka panjang.</li></ul>
   <h2>2. Aturan latihan yang disiplin</h2><ol><li>Tentukan alasan masuk dan kondisi yang membatalkan skenario sebelum simulasi.</li><li>Pelajari spread, biaya transaksi, slippage, volatilitas, dan risiko gap.</li><li>Catat setiap transaksi simulasi: alasan, hasil, dan pelajaran.</li><li>Jangan mengejar kerugian, memakai leverage yang belum dipahami, atau mengikuti sinyal anonim.</li><li>Evaluasi banyak contoh, bukan satu transaksi yang kebetulan untung.</li></ol>
   <h2>3. Kalkulator risiko simulasi</h2>
   <div class="field-row"><div class="field-group"><label class="field-label">Saldo simulasi (Rp)</label><input class="field" id="capital" type="number" min="0" value="1000000"></div><div class="field-group"><label class="field-label">Risiko latihan (%)</label><input class="field" id="risk" type="number" min="0" max="100" step="0.1" value="1"></div></div>
   <button class="btn primary" id="calc">Hitung batas risiko simulasi</button><div class="result" id="result">Masukkan angka untuk menghitung nominal simulasi.</div>
   <h2>Aplikasi untuk belajar</h2><ul><li><b><a href="https://id.tradingview.com/support/solutions/43000516466/" target="_blank" rel="noopener">TradingView Paper Trading</a>:</b> simulator menggunakan dana virtual tanpa deposit.</li><li><b><a href="https://help.stockbit.com/id/article/bagaimana-cara-menggunakan-fitur-virtual-trading-untuk-belajar-investasi-saham-1mjsi3d/" target="_blank" rel="noopener">Stockbit Virtual Trading</a>:</b> simulasi saham dengan saldo virtual; cek ketentuan fitur terbaru.</li><li><b>IDX / Bursa Efek Indonesia:</b> sumber pengenalan pasar modal dan edukasi investor.</li></ul>
   <p class="notice">Fitur akun nyata bisa mensyaratkan usia minimum dan dokumen identitas. Pengguna di bawah 18 tahun sebaiknya tetap di mode simulasi dan belajar bersama wali. Tidak ada aplikasi yang menjamin profit.</p>`;
  shell(id,`<h2>${title}</h2>${content}`);
  $("calc").onclick=()=>{if(gold){let b=+$("buy").value,s=+$("sell").value,g=+$("grams").value;if(b<0||s<0||g<=0||![b,s,g].every(Number.isFinite)){$("result").textContent="Periksa angka yang dimasukkan.";return}let diff=(s-b)*g;$("result").textContent=`Modal simulasi: Rp ${(b*g).toLocaleString("id-ID")}\nNilai jual kembali simulasi: Rp ${(s*g).toLocaleString("id-ID")}\nSelisih: ${diff<0?"-":"+"}Rp ${Math.abs(diff).toLocaleString("id-ID")}\nBelum termasuk biaya lain.`}else{let c=+$("capital").value,r=+$("risk").value;if(c<=0||r<0||r>100||![c,r].every(Number.isFinite)){$("result").textContent="Saldo harus positif dan risiko 0–100%.";return}$("result").textContent=`Batas risiko latihan: Rp ${(c*r/100).toLocaleString("id-ID")}\nIni angka simulasi untuk belajar, bukan ukuran posisi atau anjuran transaksi.`}};
  return;
 }
 if(id==="budget"){
  shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Pemasukan (Rp)</label><input class="field" id="income" type="number" min="0" value="500000"></div><div class="field-group"><label class="field-label">Pengeluaran (Rp)</label><input class="field" id="expense" type="number" min="0" value="150000"></div></div><button class="btn primary" id="calc">Hitung anggaran</button>${output()}<p class="notice">Catatan ini tersimpan hanya selama halaman terbuka.</p>`);
  $("calc").onclick=()=>{let a=+$("income").value,b=+$("expense").value;$("result").textContent=a>=0&&b>=0?`Pemasukan: Rp ${a.toLocaleString("id-ID")}\nPengeluaran: Rp ${b.toLocaleString("id-ID")}\nSisa: Rp ${(a-b).toLocaleString("id-ID")}`:"Masukkan angka valid."};return;
 }
 if(id==="pomodoro"){
  shell(id,`<div class="field-group"><label class="field-label">Durasi fokus (menit)</label><input class="field" id="minutes" type="number" min="1" max="120" value="25"></div><div class="clock-time" id="timerDisplay">25:00</div><div class="btn-row"><button class="btn primary" id="start">Mulai</button><button class="btn" id="pause">Jeda</button><button class="btn" id="reset">Reset</button></div><p class="notice">Setelah fokus, ambil jeda singkat dan sesuaikan durasi dengan kebutuhan.</p>`);
  let remaining=1500,handle=null;const paint=()=>{$("timerDisplay").textContent=`${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`};$("minutes").onchange=()=>{remaining=Math.max(1,Math.min(120,+$("minutes").value||25))*60;paint()};$("start").onclick=()=>{if(handle)return;handle=setInterval(()=>{remaining=Math.max(0,remaining-1);paint();if(!remaining){clearInterval(handle);handle=null;alert("Sesi fokus selesai.")}},1000)};$("pause").onclick=()=>{clearInterval(handle);handle=null};$("reset").onclick=()=>{clearInterval(handle);handle=null;remaining=Math.max(1,Math.min(120,+$("minutes").value||25))*60;paint()};return;
 }
 if(id==="todo"||id==="habit"||id==="flashcards"||id==="studyplan"){
  const cfg={
   todo:["Tambah tugas","Nama tugas","Tambahkan","Daftar tugas"],
   habit:["Tambah kebiasaan","Kebiasaan baru","Tambahkan","Tracker kebiasaan"],
   flashcards:["Tambah kartu","Pertanyaan","Tambah kartu","Kartu belajar"],
   studyplan:["Tambah sesi","Mata pelajaran / topik","Tambah sesi","Rencana belajar"]
  }[id];
  shell(id,`<div class="field-group"><label class="field-label">${cfg[1]}</label><input class="field" id="entry" maxlength="120" placeholder="${cfg[1]}"></div>${id==="flashcards"?'<div class="field-group"><label class="field-label">Jawaban</label><textarea class="field" id="answer" placeholder="Tulis jawaban"></textarea></div>':""}<button class="btn primary" id="add">${cfg[2]}</button><div id="entries" class="result">${cfg[3]} akan muncul di sini.</div>`);
  const list=[];$("add").onclick=()=>{let v=$("entry").value.trim();if(!v)return;list.push({v,a:id==="flashcards"?$("answer").value.trim():"",done:false});$("entry").value="";if($("answer"))$("answer").value="";draw()};
  function draw(){$("entries").innerHTML=list.map((x,i)=>`<div class="quiz-option"><label><input type="checkbox" data-done="${i}" ${x.done?"checked":""}> ${esc(x.v)}</label>${x.a?`<details><summary>Lihat jawaban</summary>${esc(x.a)}</details>`:""}<button class="btn" data-del="${i}">Hapus</button></div>`).join("")||cfg[3]+" masih kosong.";document.querySelectorAll("[data-done]").forEach(b=>b.onchange=()=>{list[+b.dataset.done].done=b.checked});document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(+b.dataset.del,1);draw()})}
  return;
 }
 if(id==="unit"){
  shell(id,`<div class="field-group"><label class="field-label">Nilai</label><input class="field" id="value" type="number" value="1"></div><div class="field-row"><select class="field" id="from"><option value="m">Meter</option><option value="km">Kilometer</option><option value="cm">Sentimeter</option><option value="kg">Kilogram</option><option value="g">Gram</option><option value="c">Celsius</option><option value="f">Fahrenheit</option><option value="mb">Megabyte</option><option value="gb">Gigabyte</option></select><select class="field" id="to"><option value="km">Kilometer</option><option value="m">Meter</option><option value="cm">Sentimeter</option><option value="kg">Kilogram</option><option value="g">Gram</option><option value="f">Fahrenheit</option><option value="c">Celsius</option><option value="gb">Gigabyte</option><option value="mb">Megabyte</option></select></div><button class="btn primary" id="calc">Konversi</button>${output()}`);
  $("calc").onclick=()=>{let v=+$("value").value,a=$("from").value,b=$("to").value;let groups={m:{m:1,km:.001,cm:100},km:{m:1000,km:1,cm:100000},cm:{m:.01,km:.00001,cm:1},kg:{kg:1,g:1000},g:{kg:.001,g:1},mb:{mb:1,gb:1/1024},gb:{mb:1024,gb:1}};let result;if(a==="c"&&b==="f")result=v*9/5+32;else if(a==="f"&&b==="c")result=(v-32)*5/9;else if(groups[a]?.[b]!=null)result=v*groups[a][b];$("result").textContent=Number.isFinite(result)?`${v} ${a.toUpperCase()} = ${Number(result.toFixed(6))} ${b.toUpperCase()}`:"Kombinasi satuan tidak didukung.";};return;
 }
 if(id==="markdown"){
  shell(id,`<div class="field-group"><label class="field-label">Markdown</label><textarea class="field" id="md" rows="9" placeholder="# Judul&#10;Tulis **teks tebal** atau - daftar"></textarea></div><div class="result" id="preview">Pratinjau akan muncul di sini.</div>`);
  $("md").oninput=()=>{let s=esc($("md").value);s=s.replace(/^### (.*)$/gm,"<h3>$1</h3>").replace(/^## (.*)$/gm,"<h2>$1</h2>").replace(/^# (.*)$/gm,"<h1>$1</h1>").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/`(.*?)`/g,"<code>$1</code>").replace(/^- (.*)$/gm,"• $1").replace(/\n/g,"<br>");$("preview").innerHTML=s};return;
 }
 if(id==="gradient"){
  shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Warna 1</label><input class="field" type="color" id="c1" value="#83f0d0"></div><div class="field-group"><label class="field-label">Warna 2</label><input class="field" type="color" id="c2" value="#8b9cff"></div></div><div class="field-group"><label class="field-label">Sudut</label><input class="field" id="angle" type="range" min="0" max="360" value="135"></div><div id="swatch" style="height:160px;border-radius:14px;margin:14px 0;background:linear-gradient(135deg,#83f0d0,#8b9cff)"></div><button class="btn primary" id="copy">Salin CSS</button>${output()}`);
  const draw=()=>{let css=`linear-gradient(${$("angle").value}deg, ${$("c1").value}, ${$("c2").value})`;$("swatch").style.background=css;$("result").textContent=`background: ${css};`};["c1","c2","angle"].forEach(x=>$(x).oninput=draw);$("copy").onclick=()=>copyResult();draw();return;
 }
 if(id==="invoice"){
  shell(id,`<div class="field-row">${field("Nama penjual","seller","Nama")}${field("Nomor invoice","number","INV-001")}</div><div class="field-row">${field("Deskripsi barang/jasa","item","Deskripsi")}${field("Jumlah","qty","1")}${field("Harga satuan (Rp)","price","0")}</div><button class="btn primary" id="make">Buat invoice</button><button class="btn" id="print">Cetak</button>${output()}`);
  $("make").onclick=()=>{let q=+$("qty").value,p=+$("price").value;if(!q||q<0||p<0){$("result").textContent="Jumlah dan harga harus valid.";return}$("result").textContent=`INVOICE ${$("number").value}\nPenjual: ${$("seller").value}\nItem: ${$("item").value}\nJumlah: ${q}\nHarga satuan: Rp ${p.toLocaleString("id-ID")}\nTOTAL: Rp ${(q*p).toLocaleString("id-ID")}`};$("print").onclick=()=>window.print();return;
 }
 if(id==="passcheck"){
  shell(id,`<div class="field-group"><label class="field-label">Kata sandi untuk diperiksa</label><input class="field" id="pass" type="password" autocomplete="off"></div><button class="btn" id="toggle">Tampilkan</button>${output()}<p class="notice">Pemeriksaan dilakukan di browser. Jangan masukkan kata sandi akun asli; gunakan contoh atau kata sandi tiruan.</p>`);
  $("toggle").onclick=()=>{$("pass").type=$("pass").type==="password"?"text":"password"};$("pass").oninput=()=>{let p=$("pass").value,s=0;if(p.length>=12)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;$("result").textContent=p?`Panjang: ${p.length} karakter\nIndikator: ${["Perlu diperkuat","Dasar","Cukup baik","Kuat","Sangat kuat"][s]}\nHindari kata umum, nama, dan pola berulang.`:"Masukkan contoh kata sandi.";};return;
 }
 if(id==="linkcheck"){
  shell(id,`<div class="field-group"><label class="field-label">URL</label><input class="field" id="url" placeholder="https://contoh.com/path?q=1"></div><button class="btn primary" id="parse">Periksa URL</button>${output()}`);
  $("parse").onclick=()=>{try{let u=new URL($("url").value);$("result").textContent=`Protokol: ${u.protocol}\nHost: ${u.host}\nDomain: ${u.hostname}\nPath: ${u.pathname}\nParameter: ${u.search||"(tidak ada)"}\nFragment: ${u.hash||"(tidak ada)"}\nCatatan: hasil parsing tidak menjamin situs aman.`}catch(e){$("result").textContent="Format URL tidak valid."}};return;
 }
 if(id==="qr"){
  shell(id,`<div class="field-group"><label class="field-label" for="qrMode">Jenis QR</label><select class="field" id="qrMode"><option value="link">QR tautan / URL</option><option value="photo">QR foto yang di-upload</option></select></div>
  <div id="qrLinkPanel"><div class="field-group"><label class="field-label" for="qrtext">Tautan tujuan</label><input class="field" id="qrtext" type="url" inputmode="url" placeholder="https://contoh.com/halaman"></div><button class="btn primary" id="makeLink" type="button">Buat QR tautan</button></div>
  <div id="qrPhotoPanel" class="hidden"><div class="field-group"><label class="field-label" for="qrPhoto">Pilih foto dari galeri / file</label><input class="field" id="qrPhoto" type="file" accept="image/*"></div><div id="qrPhotoPreview" class="hidden" style="margin:12px 0;text-align:center"></div><button class="btn" id="uploadPhoto" type="button">Buat QR dari foto</button><p class="notice">Foto diproses langsung di perangkat, tanpa akun cloud. Karena QR memiliki kapasitas data terbatas, foto harus dikompres sangat kecil. QR foto berisi data gambar; tidak menjadi tautan publik dan dukungan membuka data gambar bergantung pada aplikasi pemindai.</p></div>
  <div id="qrStatus" class="result" aria-live="polite">QR akan tampil di sini.</div><div id="qrDownloadRow" class="btn-row hidden"><button class="btn primary" id="downloadQr" type="button">Unduh QR PNG</button><button class="btn" id="copyQrUrl" type="button">Salin data foto / URL</button></div><div id="qrTargetWrap" class="field-group hidden" style="margin-top:14px"><label class="field-label" for="qrTarget">URL yang disimpan di QR</label><input class="field" id="qrTarget" readonly></div><p class="notice">QR tautan hanya akan membuka alamat yang valid. QR foto menyimpan URL foto, bukan file foto di dalam pola QR. Pindai dengan kamera HP untuk membuka URL tersebut.</p>`);
  let qrTarget="", qrReady=false;
  const status=$("qrStatus"), downloadRow=$("qrDownloadRow"), targetWrap=$("qrTargetWrap");
  function clearQr(message="QR akan tampil di sini.") { status.textContent=message; qrTarget="";qrReady=false;downloadRow.classList.add("hidden");targetWrap.classList.add("hidden"); }
  function loadQrLibrary(){
   if(window.QRCode)return Promise.resolve();
   if(window.__genzieQrPromise)return window.__genzieQrPromise;
   window.__genzieQrPromise=new Promise((resolve,reject)=>{const script=document.createElement("script");script.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";script.onload=()=>window.QRCode?resolve():reject(new Error("Pustaka QR tidak tersedia."));script.onerror=()=>reject(new Error("Pustaka QR gagal dimuat. Periksa koneksi internet."));document.head.appendChild(script)});
   return window.__genzieQrPromise;
  }
  function validHttpUrl(value){try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:""}catch{return ""}}
  async function renderQr(value){
   const url=validHttpUrl(value);if(!url)throw new Error("URL tidak valid. Gunakan alamat yang diawali https:// atau http://.");
   await loadQrLibrary();status.innerHTML="";const holder=document.createElement("div");holder.style.cssText="display:flex;justify-content:center;align-items:center;padding:12px;background:#fff;border-radius:10px;width:max-content;max-width:100%;margin:0 auto";status.appendChild(holder);
   new QRCode(holder,{text:url,width:280,height:280,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   if(!holder.querySelector("canvas")&&!holder.querySelector("img"))throw new Error("QR gagal dirender. Coba lagi.");
   qrTarget=url;qrReady=true;$("qrTarget").value=url;targetWrap.classList.remove("hidden");downloadRow.classList.remove("hidden");
  }
  $("qrMode").onchange=()=>{const photo=$("qrMode").value==="photo";$("qrLinkPanel").classList.toggle("hidden",photo);$("qrPhotoPanel").classList.toggle("hidden",!photo);clearQr();};
  $("makeLink").onclick=async()=>{try{const url=validHttpUrl($("qrtext").value.trim());if(!url)throw new Error("Masukkan URL lengkap yang diawali https:// atau http://.");status.textContent="Membuat QR...";await renderQr(url)}catch(e){clearQr(e.message)}};
  async function makeLocalPhotoDataUrl(file){
   if(!file||!file.type.startsWith("image/"))throw new Error("Pilih file gambar dari galeri atau penyimpanan.");
   if(file.size>15*1024*1024)throw new Error("Ukuran foto maksimal 15 MB sebelum kompresi.");
   const source=await new Promise((resolve,reject)=>{const image=new Image(),reader=new FileReader();reader.onload=()=>{image.onload=()=>resolve(image);image.onerror=()=>reject(new Error("File gambar tidak dapat dibaca."));image.src=reader.result};reader.onerror=()=>reject(new Error("Gagal membaca file gambar."));reader.readAsDataURL(file)});
   const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
   for(const edge of [180,140,110,80]){
    const scale=Math.min(1,edge/Math.max(source.naturalWidth,source.naturalHeight));
    canvas.width=Math.max(1,Math.round(source.naturalWidth*scale));canvas.height=Math.max(1,Math.round(source.naturalHeight*scale));
    ctx.drawImage(source,0,0,canvas.width,canvas.height);
    for(const quality of [.35,.22,.12,.08]){
     const url=canvas.toDataURL("image/jpeg",quality);
     if(url.length<=1150)return url;
    }
   }
   throw new Error("Foto masih terlalu besar untuk dimasukkan ke QR. Pilih foto yang lebih sederhana atau gunakan QR tautan.");
  }
  $("uploadPhoto").onclick=async()=>{
   const file=$("qrPhoto").files[0],button=$("uploadPhoto");
   button.disabled=true;button.textContent="Memproses foto...";status.textContent="Mengompres foto di perangkat...";
   try{
    const dataUrl=await makeLocalPhotoDataUrl(file);
    const preview=$("qrPhotoPreview");preview.innerHTML="";const img=document.createElement("img");img.src=dataUrl;img.alt="Pratinjau foto terkompresi";img.style.cssText="max-width:180px;max-height:180px;border-radius:10px";preview.appendChild(img);preview.classList.remove("hidden");
    status.textContent="Membuat QR foto...";await loadQrLibrary();status.innerHTML="";
    const holder=document.createElement("div");holder.style.cssText="display:flex;justify-content:center;align-items:center;padding:12px;background:#fff;border-radius:10px;width:max-content;max-width:100%;margin:0 auto";status.appendChild(holder);
    new QRCode(holder,{text:dataUrl,width:280,height:280,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.L});
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    if(!holder.querySelector("canvas")&&!holder.querySelector("img"))throw new Error("QR gagal dirender.");
    qrTarget=dataUrl;qrReady=true;$("qrTarget").value="Data foto tertanam di QR (bukan URL publik)";targetWrap.classList.remove("hidden");downloadRow.classList.remove("hidden");
   }catch(e){clearQr(e.message||"Gagal memproses foto.");}
   finally{button.disabled=false;button.textContent="Buat QR dari foto";}
  };
  $("downloadQr").onclick=()=>{if(!qrReady)return;const canvas=status.querySelector("canvas");const image=status.querySelector("img");let dataUrl=canvas?canvas.toDataURL("image/png"):image?.src;if(!dataUrl){status.textContent="QR belum siap diunduh.";return}const a=document.createElement("a");a.href=dataUrl;a.download="genzie-qr.png";document.body.appendChild(a);a.click();a.remove()};
  $("copyQrUrl").onclick=async()=>{if(!qrTarget)return;try{await navigator.clipboard.writeText(qrTarget);$("copyQrUrl").textContent="URL tersalin"}catch{$("qrTarget").select();document.execCommand("copy");$("copyQrUrl").textContent="URL tersalin"}};
  return;
 }
 if(id.startsWith("game-")){
  renderMiniGame(id);return;
 }
 if(id==="love"){
 shell(id,`<div class="field-row">${field("Nama pertama","loveA","Nama pertama")}${field("Nama kedua","loveB","Nama kedua")}</div>${buttons([{id:"loveGo",text:"Hitung kecocokan",primary:true},{id:"loveReset",text:"Reset"}])}${output("loveResult")}<p class="notice">Skor nama ini hanya untuk hiburan, bukan ukuran hubungan nyata.</p>`);
 $("loveGo").onclick=()=>{let a=$("loveA").value.trim(),b=$("loveB").value.trim();if(!a||!b){$("loveResult").textContent="Isi kedua nama terlebih dahulu.";return}let s=[a.toLowerCase(),b.toLowerCase()].sort().join("|"),h=0;for(let c of s)h=(h*31+c.charCodeAt(0))>>>0;let n=h%101;$("loveResult").textContent=`${a} + ${b}\n${n}%\n${n>80?"Kombinasi nama yang serasi!":n>60?"Ada nuansa kecocokan menarik.":n>35?"Duo dengan cerita unik.":"Dua nama dengan warna masing-masing."}`};
 $("loveReset").onclick=()=>{$("loveA").value="";$("loveB").value="";$("loveResult").textContent="Hasil akan muncul di sini."};return;
 }
 if(id==="friend"||id==="personality"){
 const friend=id==="friend";
 const qs=friend?[
 ["Aktivitas favorit bersama?",["Ngobrol","Main game/olahraga","Belajar bersama","Jalan-jalan"]],
 ["Saat sahabat sedih, kamu…",["Mendengarkan","Menghibur","Memberi ruang","Membantu mencari jalan keluar"]],
 ["Lelucon internal kalian…",["Setiap hari","Sering","Sesekali","Jarang"]],
 ["Hal yang paling diingat?",["Sifatnya","Momen lucu","Bantuannya","Pengalaman bersama"]],
 ["Saat berbeda pendapat…",["Diskusi","Bercanda lalu bicara","Menenangkan diri","Cari titik tengah"]],
 ["Memahami ekspresi satu sama lain?",["Sangat mudah","Lumayan","Tergantung situasi","Masih sering bertanya"]],
 ["Rencana seru berikutnya?",["Membuat kenangan","Target bersama","Hobi baru","Petualangan"]],
 ["Persahabatan kuat karena…",["Kepercayaan","Dukungan","Bisa jadi diri sendiri","Menghargai perbedaan"]]
 ]:[
 ["Di lingkungan baru kamu…",["Menyapa duluan","Mengamati dulu"]],
 ["Setelah hari ramai kamu…",["Bertemu orang","Waktu sendiri"]],
 ["Saat belajar kamu suka…",["Contoh nyata","Ide baru"]],
 ["Saat merancang proyek…",["Langkah praktis","Konsep besar"]],
 ["Dalam keputusan kamu utamakan…",["Logika","Nilai dan dampak"]],
 ["Saat teman curhat kamu…",["Analisis","Memahami perasaan"]],
 ["Mengerjakan tugas lebih nyaman…",["Terencana","Fleksibel"]],
 ["Jika rencana berubah…",["Menyusun ulang","Menyesuaikan diri"]]
 ];
 shell(id,`${friend?field("Nama kamu","friendA","Namamu")+field("Nama sahabat","friendB","Nama sahabatmu"):'<p class="notice">Pilih jawaban yang paling mendekati kebiasaanmu. Hasil ini refleksi ringan, bukan diagnosis psikologis.</p>'}<div id="quizQuestions"></div>${buttons([{id:"quizGo",text:"Lihat hasil",primary:true},{id:"quizReset",text:"Ulangi kuis"}])}${output("quizResult")}<p class="notice">${friend?"Skor tidak menentukan kualitas persahabatan.":"Hasil bukan label permanen atau penilaian klinis."}</p>`);
 $("quizQuestions").innerHTML=qs.map((q,i)=>`<fieldset class="quiz-question"><legend>${i+1}. ${q[0]}</legend>${q[1].map((v,j)=>`<label class="quiz-option"><input type="radio" name="q${i}" value="${j}"> ${v}</label>`).join("")}</fieldset>`).join("");
 $("quizGo").onclick=()=>{let ans=qs.map((_,i)=>document.querySelector(`input[name="q${i}"]:checked`));if(ans.some(x=>!x)){$("quizResult").textContent="Jawab semua pertanyaan terlebih dahulu.";return}
 if(friend){let a=$("friendA").value.trim(),b=$("friendB").value.trim();if(!a||!b){$("quizResult").textContent="Isi kedua nama terlebih dahulu.";return}let score=Math.round(55+ans.reduce((n,x)=>n+(3-+x.value),0)*1.8);$("quizResult").textContent=`${a} & ${b}\nSkor kekompakan: ${Math.min(100,score)}/100\n${score>=85?"Partner kompak":score>=70?"Sahabat solid":"Tim yang terus berkembang"}\nPersahabatan tumbuh dari komunikasi dan dukungan.`}
 else{let v=ans.map(x=>+x.value),type=[v[0]+v[1]>=1?"I":"E",v[2]+v[3]>=1?"N":"S",v[4]+v[5]>=1?"F":"T",v[6]+v[7]>=1?"P":"J"].join("");let labels={ISTJ:"Pengamat Terstruktur",ISFJ:"Pendukung Teliti",INFJ:"Pemikir Visioner",INTJ:"Perancang Strategis",ISTP:"Pemecah Masalah",ISFP:"Kreator Tenang",INFP:"Idealis Reflektif",INTP:"Penjelajah Ide",ESTP:"Pelaku Adaptif",ESFP:"Penghidup Suasana",ENFP:"Penggagas Antusias",ENTP:"Penjelajah Kemungkinan",ESTJ:"Pengatur Praktis",ESFJ:"Pendukung Sosial",ENFJ:"Penggerak Kolaboratif",ENTJ:"Pemimpin Strategis"};$("quizResult").textContent=`${type} — ${labels[type]}\nGambaran kecenderungan dari jawabanmu; bukan label permanen.`}
 };
 $("quizReset").onclick=()=>{document.querySelectorAll("#quizQuestions input").forEach(x=>x.checked=false);if(friend){$("friendA").value="";$("friendB").value=""}$("quizResult").textContent="Hasil akan muncul di sini."};return;
 }
 if(id==="worldclock"){
  const cities=[
   ["Jakarta","Asia/Jakarta"],["Yogyakarta","Asia/Jakarta"],["Singapore","Asia/Singapore"],
   ["Tokyo","Asia/Tokyo"],["Seoul","Asia/Seoul"],["Dubai","Asia/Dubai"],
   ["London","Europe/London"],["Paris","Europe/Paris"],["New York","America/New_York"],
   ["Los Angeles","America/Los_Angeles"],["Sydney","Australia/Sydney"],["Auckland","Pacific/Auckland"]
  ];
  shell(id,`<div class="clock-toolbar"><span class="notice">Waktu diperbarui otomatis setiap detik mengikuti zona waktu masing-masing kota.</span><button class="btn primary" id="addClock">＋ Tambah kota</button></div><div class="field-group"><label class="field-label" for="citySelect">Pilih kota</label><select class="field" id="citySelect">${cities.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("")}</select></div><div class="world-clock-grid" id="worldClockGrid"></div><p class="notice">Zona waktu mengikuti database waktu perangkat/browser. Perbedaan daylight saving time diperhitungkan otomatis.</p>`);
  const selected=new Set([0,2,3,6,8,10]);
  const draw=()=>{
   const grid=$("worldClockGrid");
   grid.innerHTML=[...selected].map(i=>{const [city,tz]=cities[i];const now=new Date();return `<article class="world-clock-card"><div class="clock-city">${city}</div><div class="clock-time">${new Intl.DateTimeFormat("id-ID",{timeZone:tz,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now)}</div><div class="clock-date">${new Intl.DateTimeFormat("id-ID",{timeZone:tz,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now)}</div><div class="clock-zone">${tz}</div>${selected.size>1?`<button class="clock-remove" data-remove="${i}" aria-label="Hapus ${city}">Hapus</button>`:""}</article>`}).join("");
   grid.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{selected.delete(+b.dataset.remove);draw()});
  };
  $("addClock").onclick=()=>{const i=+$("citySelect").value;selected.add(i);draw()};
  draw();const timer=setInterval(()=>{if(!document.getElementById("worldClockGrid")){clearInterval(timer);return}draw()},1000);return;
 }
 if(id==="json"){shell(id,field("Masukkan JSON","input",'{"nama":"GenZie","aktif":true}',true)+`<div class="field-row"><div class="field-group"><label class="field-label">Mode</label><select id="jsonMode" class="field"><option value="pretty">Format / Pretty</option><option value="minify">Minify</option></select></div></div>${buttons([{id:"run",text:"Proses JSON",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}`);$("run").onclick=()=>{try{const obj=JSON.parse($("input").value);$("result").textContent=$("jsonMode").value==="minify"?JSON.stringify(obj):JSON.stringify(obj,null,2)}catch(e){$("result").textContent="JSON tidak valid: "+e.message}};$("copy").onclick=()=>copyResult();return}
 if(id==="base64"||id==="url"){const isB=id==="base64";shell(id,field("Teks input","input","Masukkan teks di sini...",true)+buttons([{id:"encode",text:"Encode",primary:true},{id:"decode",text:"Decode"},{id:"copy",text:"Salin hasil"}])+output());$("encode").onclick=()=>{try{$("result").textContent=isB?btoa(unescape(encodeURIComponent($("input").value))):encodeURIComponent($("input").value)}catch(e){$("result").textContent="Gagal memproses: "+e.message}};$("decode").onclick=()=>{try{$("result").textContent=isB?decodeURIComponent(escape(atob($("input").value.trim()))):decodeURIComponent($("input").value)}catch(e){$("result").textContent="Input tidak valid: "+e.message}};$("copy").onclick=()=>copyResult();return}
 if(id==="password"){shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Panjang password</label><input class="field" id="length" type="number" min="8" max="128" value="16"></div><div class="field-group"><label class="field-label">Jumlah password</label><input class="field" id="amount" type="number" min="1" max="10" value="1"></div></div><div class="field-row"><label><input type="checkbox" id="upper" checked> Huruf besar (A-Z)</label><label><input type="checkbox" id="lower" checked> Huruf kecil (a-z)</label><label><input type="checkbox" id="numbers" checked> Angka (0-9)</label><label><input type="checkbox" id="symbols"> Simbol (!@#...)</label></div>${buttons([{id:"run",text:"Generate Password",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}`);$("run").onclick=()=>{let chars="";if($("upper").checked)chars+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";if($("lower").checked)chars+="abcdefghijklmnopqrstuvwxyz";if($("numbers").checked)chars+="0123456789";if($("symbols").checked)chars+="!@#$%^&*()-_=+[]{}";let n=+$("length").value,a=+$("amount").value;if(!chars||n<8||n>128||a<1||a>10){$("result").textContent="Pilih minimal satu jenis karakter. Panjang 8–128 dan jumlah 1–10.";return}let arr=[];for(let j=0;j<a;j++){let s="";const bytes=crypto.getRandomValues(new Uint32Array(n));for(let i=0;i<n;i++)s+=chars[bytes[i]%chars.length];arr.push(s)}$("result").textContent=arr.join("\n")};$("copy").onclick=()=>copyResult();return}
 if(id==="uuid"){shell(id,`<div class="field-group"><label class="field-label">Jumlah UUID (1–20)</label><input class="field" id="amount" type="number" min="1" max="20" value="5"></div>${buttons([{id:"run",text:"Generate UUID",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}`);$("run").onclick=()=>{let n=+$("amount").value;if(n<1||n>20){$("result").textContent="Jumlah harus 1 sampai 20.";return}$("result").textContent=Array.from({length:n},()=>crypto.randomUUID()).join("\n")};$("copy").onclick=()=>copyResult();return}
 if(id==="case"){shell(id,field("Teks input","input","Tulis atau tempel teks...",true)+`<div class="btn-row"><button class="btn primary" data-case="upper">UPPERCASE</button><button class="btn" data-case="lower">lowercase</button><button class="btn" data-case="title">Title Case</button><button class="btn" data-case="sentence">Sentence case</button><button class="btn" data-case="reverse">Balik teks</button><button class="btn" id="copy">Salin hasil</button></div>${output()}`);document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{let s=$("input").value;let m=b.dataset.case;$("result").textContent=m==="upper"?s.toUpperCase():m==="lower"?s.toLowerCase():m==="title"?s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()):m==="sentence"?s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase()):[...s].reverse().join("")});$("copy").onclick=()=>copyResult();return}
 if(id==="counter"){shell(id,field("Masukkan teks","input","Mulai mengetik...",true)+`<div class="stat-row" id="stats"></div>`);$("input").addEventListener("input",()=>{let s=$("input").value,words=s.trim()?s.trim().split(/\s+/).length:0,sentences=s.trim()?s.split(/[.!?]+/).filter(x=>x.trim()).length:0,paragraphs=s.trim()?s.split(/\n\s*\n/).filter(x=>x.trim()).length:0; $("stats").innerHTML=[["Karakter",s.length],["Tanpa spasi",s.replace(/\s/g,"").length],["Kata",words],["Kalimat",sentences],["Paragraf",paragraphs]].map(x=>`<span class="stat">${x[0]}: <b>${x[1]}</b></span>`).join("")});$("input").dispatchEvent(new Event("input"));return}
 if(id==="timestamp"){shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Unix timestamp (detik)</label><input class="field" id="stamp" placeholder="Contoh: 1735689600"></div><div class="field-group"><label class="field-label">Tanggal & waktu lokal</label><input class="field" id="date" type="datetime-local"></div></div>${buttons([{id:"toDate",text:"Timestamp → Tanggal",primary:true},{id:"toStamp",text:"Tanggal → Timestamp"}])}${output()}`);$("toDate").onclick=()=>{let n=Number($("stamp").value);$("result").textContent=Number.isFinite(n)&&$("stamp").value.trim()?new Date(n*1000).toLocaleString("id-ID"):"Timestamp tidak valid."};$("toStamp").onclick=()=>{let d=new Date($("date").value);$("result").textContent=$("date").value&&!isNaN(d)?Math.floor(d.getTime()/1000):"Tanggal tidak valid."};return}
 if(id==="color"){shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Warna HEX</label><input class="field" id="hex" value="#83f0d0"></div><div class="field-group"><label class="field-label">Pilih warna</label><input class="field" id="picker" type="color" value="#83f0d0"></div></div>${buttons([{id:"run",text:"Konversi warna",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}`);$("picker").oninput=()=> $("hex").value=$("picker").value;$("run").onclick=()=>{let h=$("hex").value.trim().replace("#","");if(!/^[0-9a-fA-F]{6}$/.test(h)){$("result").textContent="Masukkan HEX 6 digit, contoh #33aaff.";return}let r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16),rn=r/255,gn=g/255,bn=b/255,max=Math.max(rn,gn,bn),min=Math.min(rn,gn,bn),d=max-min,hh=0,ss=0,ll=(max+min)/2;if(d){ss=d/(1-Math.abs(2*ll-1));switch(max){case rn:hh=((gn-bn)/d)%6;break;case gn:hh=(bn-rn)/d+2;break;default:hh=(rn-gn)/d+4}hh*=60;if(hh<0)hh+=360} $("result").textContent=`HEX: #${h.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${Math.round(hh)}, ${Math.round(ss*100)}%, ${Math.round(ll*100)}%)`;};$("copy").onclick=()=>copyResult();return}
 if(id==="enhance"){
  shell(id,`<div class="enhance-upload"><label class="dropzone enhance-drop" for="enhanceFile"><strong>Pilih foto yang ingin dijernihkan</strong><small>JPG, PNG, atau WebP · diproses otomatis di perangkat</small><input id="enhanceFile" type="file" accept="image/png,image/jpeg,image/webp"></label></div>
  <div id="enhanceStatus" class="enhance-status">Belum ada foto yang dipilih.</div>
  <div id="enhanceCompare" class="enhance-compare hidden">
   <div class="enhance-stage" id="enhanceStage">
    <img id="enhanceAfter" alt="Foto setelah dijernihkan">
    <div class="enhance-before-clip" id="enhanceBeforeClip"><img id="enhanceBefore" alt="Foto sebelum dijernihkan"></div>
    <div class="enhance-divider" id="enhanceDivider"><span>↔</span></div>
    <span class="enhance-tag enhance-tag-before">BEFORE</span><span class="enhance-tag enhance-tag-after">AFTER</span>
   </div>
   <label class="enhance-range-label" for="enhanceRange"><span>Geser untuk membandingkan</span><strong id="enhanceRangeValue">50%</strong></label>
   <input id="enhanceRange" class="enhance-range" type="range" min="0" max="100" value="50" aria-label="Geser perbandingan before after">
   <div class="enhance-actions"><a id="enhanceDownload" class="btn primary" download="genzie-photo-enhanced.jpg">Unduh foto jernih</a><button id="enhanceReset" class="btn" type="button">Pilih foto lain</button></div>
  </div>
  <p class="notice">Penjernihan otomatis menyesuaikan kontras dan ketajaman. Hasil bergantung pada kualitas foto sumber; detail yang tidak tertangkap kamera tidak dapat dipulihkan sepenuhnya.</p>`);
  let sourceUrl=null, outputUrl=null;
  const fileInput=$("enhanceFile"), status=$("enhanceStatus"), compare=$("enhanceCompare");
  const updateCompare=()=>{
   const v=+$("enhanceRange").value;
   $("enhanceBeforeClip").style.clipPath=`inset(0 ${100-v}% 0 0)`;
   $("enhanceDivider").style.left=v+"%";
   $("enhanceRangeValue").textContent=v+"%";
  };
  $("enhanceRange").oninput=updateCompare;
  $("enhanceReset").onclick=()=>{fileInput.value="";compare.classList.add("hidden");status.textContent="Belum ada foto yang dipilih.";if(sourceUrl)URL.revokeObjectURL(sourceUrl);if(outputUrl)URL.revokeObjectURL(outputUrl);sourceUrl=outputUrl=null};
  fileInput.onchange=()=>{
   const file=fileInput.files?.[0];if(!file)return;
   if(!/^image\/(jpeg|png|webp)$/.test(file.type)){status.textContent="Format file tidak didukung. Pilih JPG, PNG, atau WebP.";return}
   if(file.size>25*1024*1024){status.textContent="Ukuran foto maksimal 25 MB.";return}
   if(sourceUrl)URL.revokeObjectURL(sourceUrl);if(outputUrl)URL.revokeObjectURL(outputUrl);
   sourceUrl=URL.createObjectURL(file);compare.classList.add("hidden");status.textContent="Menganalisis dan menjernihkan foto secara otomatis…";
   const img=new Image();
   img.onload=()=>{
    try{
     const maxSide=2400,scale=Math.min(1,maxSide/Math.max(img.naturalWidth,img.naturalHeight));
     const w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
     const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
     const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(img,0,0,w,h);
     const frame=ctx.getImageData(0,0,w,h),px=frame.data,hist=new Uint32Array(256);
     for(let i=0;i<px.length;i+=4){const y=Math.round(.2126*px[i]+.7152*px[i+1]+.0722*px[i+2]);hist[y]++}
     const total=w*h,lowTarget=Math.floor(total*.012),highTarget=Math.floor(total*.988);let cumulative=0,lo=0,hi=255;
     for(let k=0;k<256;k++){cumulative+=hist[k];if(cumulative>=lowTarget){lo=k;break}}
     cumulative=0;for(let k=0;k<256;k++){cumulative+=hist[k];if(cumulative>=highTarget){hi=k;break}}
     const span=Math.max(32,hi-lo),gain=255/span;
     // Auto-levels are applied to luminance-preserving RGB channels.
     for(let i=0;i<px.length;i+=4){
      for(let c=0;c<3;c++)px[i+c]=Math.max(0,Math.min(255,Math.round((px[i+c]-lo)*gain)));
     }
     // A mild unsharp mask restores edge clarity without manual controls.
     const leveled=document.createElement("canvas");leveled.width=w;leveled.height=h;
     leveled.getContext("2d").putImageData(frame,0,0);
     const blur=document.createElement("canvas");blur.width=w;blur.height=h;
     const bctx=blur.getContext("2d");bctx.filter="blur(1.15px)";bctx.drawImage(leveled,0,0);
     const base=leveled.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h);
     const soft=bctx.getImageData(0,0,w,h),a=base.data,b=soft.data;
     for(let i=0;i<a.length;i+=4)for(let c=0;c<3;c++)a[i+c]=Math.max(0,Math.min(255,Math.round(a[i+c]+(a[i+c]-b[i+c])*.72)));
     leveled.getContext("2d").putImageData(base,0,0);
     leveled.toBlob(blob=>{
      if(!blob){status.textContent="Browser gagal membuat hasil foto.";return}
      outputUrl=URL.createObjectURL(blob);
      $("enhanceBefore").src=sourceUrl;$("enhanceAfter").src=outputUrl;
      $("enhanceDownload").href=outputUrl;
      $("enhanceDownload").download="genzie-photo-enhanced.jpg";
      compare.classList.remove("hidden");$("enhanceRange").value=50;updateCompare();
      status.textContent=`Selesai otomatis · ${img.naturalWidth} × ${img.naturalHeight}px${scale<1?" · ukuran kerja disesuaikan agar proses tetap lancar":""}`;
     },"image/jpeg",.94);
    }catch(err){status.textContent="Penjernihan gagal. Coba foto dengan ukuran lebih kecil."}
   };
   img.onerror=()=>status.textContent="Foto tidak dapat dibaca oleh browser.";
   img.src=sourceUrl;
  };
  return;
 }
 if(id==="image"){shell(id,`<div class="dropzone">Pilih gambar dari perangkatmu<input id="file" type="file" accept="image/png,image/jpeg,image/webp"></div><div class="field-row"><div class="field-group"><label class="field-label">Kualitas (0.1–1)</label><input class="field" id="quality" type="number" min=".1" max="1" step=".1" value=".75"></div><div class="field-group"><label class="field-label">Format output</label><select class="field" id="format"><option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option></select></div></div>${buttons([{id:"run",text:"Kompres gambar",primary:true}])}<div id="result" class="result">Pilih gambar terlebih dahulu.</div><a id="download" class="btn hidden" download="genzie-compressed.webp">Unduh hasil</a><p class="notice">Catatan: PNG dapat tetap berukuran besar karena format ini tidak menggunakan kompresi lossy.</p>`);let imageFile=null;$("file").onchange=e=>{imageFile=e.target.files[0];$("result").textContent=imageFile?`File: ${imageFile.name} · ${(imageFile.size/1024).toFixed(1)} KB`:"Belum ada file.";$("download").classList.add("hidden")};$("run").onclick=()=>{if(!imageFile){$("result").textContent="Pilih gambar terlebih dahulu.";return}let q=+$("quality").value;if(q<.1||q>1){$("result").textContent="Kualitas harus 0.1 sampai 1.";return}let img=new Image(),url=URL.createObjectURL(imageFile);img.onload=()=>{let c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext("2d").drawImage(img,0,0);c.toBlob(blob=>{if(!blob){$("result").textContent="Browser gagal memproses gambar.";return}let out=URL.createObjectURL(blob);$("download").href=out;$("download").download="genzie-compressed."+($("format").value==="image/jpeg"?"jpg":$("format").value==="image/png"?"png":"webp");$("download").classList.remove("hidden");$("result").textContent=`Selesai.\nUkuran awal: ${(imageFile.size/1024).toFixed(1)} KB\nUkuran hasil: ${(blob.size/1024).toFixed(1)} KB\nPenghematan: ${Math.max(0,(1-blob.size/imageFile.size)*100).toFixed(1)}%`;URL.revokeObjectURL(url)},$("format").value,q);};img.onerror=()=>{$("result").textContent="File gambar tidak dapat dibaca."};img.src=url};return}
 if(id==="diff"){shell(id,`<div class="field-row"><div class="field-group"><label class="field-label">Teks pertama</label><textarea class="field" id="left" placeholder="Teks awal..."></textarea></div><div class="field-group"><label class="field-label">Teks kedua</label><textarea class="field" id="right" placeholder="Teks pembanding..."></textarea></div></div>${buttons([{id:"run",text:"Bandingkan teks",primary:true}])}${output()}`);$("run").onclick=()=>{let a=$("left").value.split("\n"),b=$("right").value.split("\n"),n=Math.max(a.length,b.length),lines=[];for(let i=0;i<n;i++){if(a[i]===b[i])lines.push("  "+(a[i]??""));else{if(a[i]!==undefined)lines.push("- "+a[i]);if(b[i]!==undefined)lines.push("+ "+b[i])}}$("result").textContent=lines.join("\n")||"Tidak ada perbedaan."};return}

 if(id==="caption"){
  shell(id,`${aiSettingsPanel()}<div class="field-row"><div class="field-group"><label class="field-label">Platform</label><select class="field" id="platform"><option>TikTok</option><option>Instagram</option><option>Keduanya</option></select></div><div class="field-group"><label class="field-label">Gaya bahasa</label><select class="field" id="tone"><option>Santai dan kekinian</option><option>Lucu dan menghibur</option><option>Profesional</option><option>Inspiratif</option><option>Estetik dan singkat</option></select></div></div>${field("Topik / isi video atau foto","topic","Contoh: tutorial membuat minuman segar...",true)}${field("Target audiens (opsional)","audience","Contoh: pelajar, pecinta kuliner...")}${field("Kata kunci / hashtag (opsional)","tags","Contoh: minuman, resep, ide jualan")}${buttons([{id:"generate",text:"Buat caption",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}<p class="notice">Generator memakai template lokal tanpa API Key. Edit hasil agar sesuai kontenmu.</p>`);
  $("generate").onclick=async()=>{const topic=$("topic").value.trim();if(!topic){$("result").textContent="Isi topik konten terlebih dahulu.";return}await runAI("result",`Buat caption media sosial dalam bahasa Indonesia. Platform: ${$("platform").value}. Gaya: ${$("tone").value}. Topik konten: ${topic}. Target audiens: ${$("audience").value||"umum"}. Kata kunci: ${$("tags").value||"pilih yang relevan"}. Berikan 3 variasi caption, hook pembuka, CTA, dan hashtag relevan. Format rapi dan pisahkan variasi.`)};$("copy").onclick=()=>copyResult();wireAISettings();return
 }
 if(id==="prompt"){
  shell(id,`${aiSettingsPanel()}<div class="field-row"><div class="field-group"><label class="field-label">Tujuan prompt</label><select class="field" id="goal"><option>Umum</option><option>Menulis konten</option><option>Membuat gambar AI</option><option>Belajar / tutor</option><option>Programming / coding</option><option>Riset dan analisis</option><option>Marketing / bisnis</option></select></div><div class="field-group"><label class="field-label">Bahasa hasil</label><select class="field" id="language"><option>Bahasa Indonesia</option><option>English</option><option>Ikuti bahasa input</option></select></div></div>${field("Prompt atau ide awal","rawPrompt","Tempel instruksi yang masih berantakan atau tulis ide sederhana...",true)}${field("Konteks tambahan (opsional)","context","Audiens, format, batasan, gaya, dan detail lain...",true)}${buttons([{id:"enhance",text:"Tingkatkan prompt",primary:true},{id:"copy",text:"Salin hasil"}])}${output()}<p class="notice">Template lokal menyusun tujuan, konteks, instruksi, batasan, dan format output agar lebih jelas.</p>`);
  $("enhance").onclick=async()=>{const raw=$("rawPrompt").value.trim();if(!raw){$("result").textContent="Masukkan ide atau prompt terlebih dahulu.";return}await runAI("result",`Kamu adalah ahli prompt engineering. Tingkatkan ide/prompt berikut menjadi prompt profesional yang jelas, spesifik, tidak ambigu, dan siap ditempel ke AI. Tujuan: ${$("goal").value}. Bahasa hasil: ${$("language").value}. Input: ${raw}. Konteks tambahan: ${$("context").value||"Tidak ada"}. Susun dengan bagian: Peran AI, Tujuan, Konteks, Instruksi langkah demi langkah, Batasan, Format output, dan kriteria kualitas. Jangan mengarang fakta yang tidak diberikan; tandai bagian yang perlu diisi dengan placeholder.`)};$("copy").onclick=()=>copyResult();wireAISettings();return
 }
 if(id==="brat"){
  shell(id,`<div class="field-group"><label class="field-label" for="bratText">Teks gambar</label><textarea class="field" id="bratText" rows="3" maxlength="100" placeholder="ketik teks brat kamu..."></textarea></div><div class="field-row"><div class="field-group"><label class="field-label" for="bratBg">Warna latar</label><select class="field" id="bratBg"><option value="#8ace00">Brat Green</option><option value="#ffffff">Putih</option><option value="#000000">Hitam</option><option value="#f4a7c5">Pink</option></select></div><div class="field-group"><label class="field-label" for="bratSize">Ukuran teks</label><select class="field" id="bratSize"><option value="72">Kecil</option><option value="100" selected>Sedang</option><option value="128">Besar</option></select></div></div><div class="btn-row"><button class="btn primary" id="bratGenerate">Buat gambar</button><button class="btn" id="bratDownload" disabled>Unduh PNG</button></div><div class="result" style="padding:12px;text-align:center"><canvas id="bratCanvas" width="1080" height="1080" style="width:min(100%,420px);height:auto;border-radius:8px;display:block;margin:auto;background:#8ace00"></canvas></div><p class="notice">Tulis teks, lalu tekan Buat gambar. Gambar dapat diunduh sebagai PNG.</p>`);
  const canvas=$("bratCanvas"),ctx=canvas.getContext("2d"),textInput=$("bratText"),bg=$("bratBg"),size=$("bratSize"),download=$("bratDownload");
  const draw=()=>{const text=textInput.value.trim()||"brat";ctx.fillStyle=bg.value;ctx.fillRect(0,0,1080,1080);ctx.fillStyle=bg.value==="#000000"?"#ffffff":"#000000";ctx.textAlign="left";ctx.textBaseline="middle";ctx.font=`${size.value}px Arial, Helvetica, sans-serif`;ctx.shadowColor="rgba(0,0,0,.08)";ctx.shadowBlur=1;const words=text.split(/\s+/);let lines=[],line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>900&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);const lineHeight=Number(size.value)*1.05;while(lines.length*lineHeight>900&&Number(size.value)>28){size.value=String(Math.max(28,Number(size.value)-8));ctx.font=`${size.value}px Arial, Helvetica, sans-serif`}const startY=540-(lines.length-1)*lineHeight/2;lines.forEach((l,i)=>ctx.fillText(l,90,startY+i*lineHeight,900));ctx.shadowBlur=0;download.disabled=false};
  $("bratGenerate").onclick=draw;bg.onchange=draw;size.onchange=draw;textInput.oninput=draw;download.onclick=()=>{const a=document.createElement("a");a.download="genzie-brat.png";a.href=canvas.toDataURL("image/png");a.click()};draw();return;
 }
 if(id==="math"){
  shell(id,`<div class="field-group"><label class="field-label" for="mathFile">Upload kumpulan soal (PDF, DOCX, PPTX, TXT, atau gambar)</label><div class="math-upload"><input class="field" id="mathFile" type="file" accept=".pdf,.docx,.pptx,.txt,.png,.jpg,.jpeg,.webp,image/*,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation"><p class="notice">Unggah satu dokumen berisi banyak soal. Teks PDF, Word, PowerPoint, TXT, atau foto akan diekstrak ke kotak di bawah. Periksa hasil ekstraksi, terutama rumus dan simbol.</p><button class="btn" id="extractMathFile" type="button">Ambil teks dari file</button><div class="field-group" style="margin-top:12px"><label class="field-label" for="mathGeminiKey">Kunci AI untuk analisis gambar/dokumen (opsional)</label><input class="field" id="mathGeminiKey" type="password" autocomplete="off" placeholder="Tempel API key Gemini milikmu"><p class="notice">Kunci hanya disimpan sementara di sesi browser. Jangan gunakan kunci pribadi pada website publik atau perangkat bersama. Panggilan AI dikirim ke layanan Google.</p></div><button class="btn primary" id="solveMathAI" type="button" style="margin-top:10px">Analisis gambar & kerjakan semua dengan AI</button><span id="mathFileStatus" class="math-file-status" aria-live="polite">Belum ada file dipilih.</span></div></div><div class="field-group"><label class="field-label" for="mathInput">Daftar soal matematika</label><textarea class="field" id="mathInput" rows="9" placeholder="Masukkan beberapa soal sekaligus, satu soal per baris.\nContoh:\n1. 25 + 17 × 3\n2. 2x + 5 = 17\n3. Ibu membeli 3 kantong apel, setiap kantong berisi 5 apel. Berapa apel seluruhnya?"></textarea></div><p class="notice">Mode lokal mendukung hitungan dan beberapa soal cerita. Untuk memahami diagram, label pada gambar, grafik, dan banyak soal sekaligus, gunakan tombol analisis AI dengan kunci API milik pengguna.</p>${buttons([{id:"solveMath",text:"Selesaikan semua soal",primary:true},{id:"clearMath",text:"Hapus"},{id:"copyMath",text:"Salin semua jawaban"}])}<div id="mathResult" class="result" aria-live="polite">Jawaban dan langkah pengerjaan seluruh soal akan muncul di sini.</div><p class="notice">Catatan: soal cerita diproses dengan pencocokan kata kunci, bukan pemahaman bahasa tingkat lanjut. Soal bertahap, geometri, statistika, atau informasi yang ambigu perlu diperiksa kembali.</p>`);
  const tokenize=(expr)=>{
   const cleaned=expr.replace(/[×·]/g,"*").replace(/[÷:]/g,"/").replace(/−/g,"-").replace(/,/g,".").replace(/\s+/g,"");
   const tokens=cleaned.match(/(?:\d+(?:\.\d*)?|\.\d+)|(?:sqrt|pi|x)|[()+\-*/^%]/gi);
   if(!tokens||tokens.join("")!==cleaned)throw Error("Format atau karakter tidak didukung.");
   return tokens;
  };
  const evaluate=(expr,xValue=null)=>{
   const t=tokenize(expr);let i=0;const peek=()=>t[i];
   function primary(){const v=peek();if(v==="+"){i++;return primary()}if(v==="-"){i++;return -primary()}if(v==="("){i++;const n=add();if(peek()!==")")throw Error("Kurung belum lengkap.");i++;return n}if(/^sqrt$/i.test(v||"")){i++;if(peek()!=="(")throw Error("Gunakan sqrt(angka).");i++;const n=add();if(peek()!==")")throw Error("Kurung akar belum lengkap.");i++;if(n<0)throw Error("Akar bilangan negatif tidak didukung.");return Math.sqrt(n)}if(/^pi$/i.test(v||"")){i++;return Math.PI}if(v!==undefined&&/^\d*\.?\d+$/.test(v)){i++;return Number(v)}if((v||"").toLowerCase()==="x"&&xValue!==null){i++;return xValue}throw Error("Periksa angka, variabel x, atau tanda kurung.")}
   function power(){let n=primary();if(peek()==="^"){i++;n=Math.pow(n,power())}return n}
   function unaryPercent(){let n=power();while(peek()==="%"){i++;n/=100}return n}
   function mul(){let n=unaryPercent();while(peek()==="*"||peek()==="/"){const op=t[i++],b=unaryPercent();if(op==="/"&&b===0)throw Error("Tidak bisa membagi dengan nol.");n=op==="*"?n*b:n/b}return n}
   function add(){let n=mul();while(peek()==="+"||peek()==="-"){const op=t[i++],b=mul();n=op==="+"?n+b:n-b}return n}
   const value=add();if(i<t.length)throw Error("Periksa urutan operasi.");if(!Number.isFinite(value))throw Error("Hasil tidak terdefinisi.");return value;
  };
  const fmt=n=>Number(n.toFixed(10)).toString();
  const solveOne=(raw)=>{
   if(raw.includes("=")){
    const parts=raw.split("=");if(parts.length!==2||!/[xX]/.test(raw))throw Error("Persamaan harus linear dengan variabel x.");
    const left=parts[0].replace(/(\d)(x)/gi,"$1*$2").replace(/x(\d)/gi,"x*$1"),right=parts[1].replace(/(\d)(x)/gi,"$1*$2").replace(/x(\d)/gi,"x*$1");
    const f=x=>evaluate(left,x)-evaluate(right,x),c=f(0),a=f(1)-c,check=f(2);
    if(Math.abs(check-(c+2*a))>1e-7)throw Error("Bukan persamaan linear sederhana.");
    if(Math.abs(a)<1e-10)return Math.abs(c)<1e-10?"Banyak solusi (kedua ruas setara).":"Tidak ada solusi.";
    const x=-c/a;return `Jawaban: x = ${fmt(x)}\nLangkah: ${fmt(a)}x ${c>=0?"+":"−"} ${fmt(Math.abs(c))} = 0 → ${fmt(a)}x = ${fmt(-c)} → x = ${fmt(x)}.`;
   }
   const normalized=raw.replace(/(\d)(sqrt|pi)/gi,"$1*$2");const result=evaluate(normalized);
   return `Jawaban: ${fmt(result)}\nLangkah: kerjakan tanda kurung, pangkat/akar, perkalian/pembagian, lalu penjumlahan/pengurangan.`;
  };
  const solveStory=(raw)=>{
   const text=raw.toLowerCase().replace(/(\d)\s*\.\s*(\d)/g,"$1.$2");
   const nums=(raw.match(/\d+(?:[.,]\d+)?/g)||[]).map(v=>Number(v.replace(",",".")));
   if(nums.length<2)throw Error("Soal cerita perlu memuat sedikitnya dua angka yang terbaca.");
   const hasAny=(words)=>words.some(w=>text.includes(w));
   let a=nums[0],b=nums[1],op=null,reason="";
   if(hasAny(["dibagi rata","dibagikan sama","masing-masing mendapat","setiap orang mendapat","dibagi kepada","dibagi menjadi","per orang"])){
    op="/";reason=`Jumlah ${fmt(a)} dibagi rata menjadi ${fmt(b)} bagian.`;
   } else if(hasAny(["masing-masing","setiap","tiap","per kelompok","kali lipat","kali lebih"]) && hasAny(["kotak","kantong","paket","kelompok","orang","hari","minggu","buku","pensil","apel","buah","botol","lusin"])){
    op="*";reason=`Ada ${fmt(a)} kelompok dengan ${fmt(b)} pada setiap kelompok.`;
   } else if(hasAny(["sisa","tersisa","diberikan","memberi","menyumbang","terjual","dipakai","digunakan","berkurang","kehilangan","diambil","dimakan","pecah"])){
    op="-";reason=`Jumlah awal ${fmt(a)} dikurangi ${fmt(b)} yang keluar/diambil.`;
   } else if(hasAny(["total","seluruhnya","semuanya","jumlah","digabung","ditambah","membeli lagi","mendapat lagi","bertambah","bersama-sama","kembali membeli"])){
    op="+";reason=`Dua jumlah digabungkan: ${fmt(a)} + ${fmt(b)}.`;
   } else if(hasAny(["harga satu","harga per","masing-masing seharga","diskon","persen dari"]) && hasAny(["%","persen","harga"])){
    if(text.includes("diskon")){op="discount";reason="Menghitung harga setelah potongan diskon."}
   }
   if(op==="discount"){
    const percent=nums.find(n=>n>0&&n<=100);const price=nums.find(n=>n>100)||nums[0];if(percent===undefined)throw Error("Persentase diskon tidak ditemukan.");const cut=price*percent/100;return `Model: ${fmt(price)} − (${fmt(percent)}% × ${fmt(price)})\nLangkah: diskon = ${fmt(cut)}; harga akhir = ${fmt(price)} − ${fmt(cut)}.\nJawaban: ${fmt(price-cut)}.`;
   }
   if(!op)throw Error("Jenis operasi dalam soal cerita belum jelas. Tuliskan model hitungnya (misalnya 12 + 5), atau perjelas kata seperti total, sisa, setiap, atau dibagi rata.");
   const value=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:a/b;
   if(op==="/"&&b===0)throw Error("Pembagi tidak boleh nol.");
   const symbol={"+":"+","-":"−","*":"×","/":"÷"}[op];
   return `Model matematika: ${fmt(a)} ${symbol} ${fmt(b)}\nAlasan: ${reason}\nLangkah: ${fmt(a)} ${symbol} ${fmt(b)} = ${fmt(value)}.\nJawaban: ${fmt(value)}.`;
  };
  const solveGeometry=(raw)=>{
   const t=raw.toLowerCase();
   // Hilangkan nomor soal di awal agar tidak terbaca sebagai panjang sisi.
   const cleaned=raw.replace(/^\s*(?:(?:soal|nomor|no\.?)\s*)?\d{1,3}[.)\]:-]\s*/i,' ');
   const nums=(cleaned.match(/\d+(?:[.,]\d+)?/g)||[]).map(v=>Number(v.replace(',','.')));
   // Jarak dua titik setelah bergerak ke arah berlawanan/tegak lurus.
   if((t.includes('kapal')||t.includes('pelabuhan')||t.includes('arah utara')||t.includes('arah selatan')) && nums.length>=4){
    const [a,b,c,d]=nums;const dx=Math.abs(b-d),dy=a+c;const distance=Math.hypot(dx,dy);
    return `Model: selisih arah timur = |${fmt(b)} − ${fmt(d)}| = ${fmt(dx)} km; selisih arah utara–selatan = ${fmt(a)} + ${fmt(c)} = ${fmt(dy)} km.\nTeorema Pythagoras: d = √(${fmt(dx)}² + ${fmt(dy)}²) = ${fmt(distance)} km.\nJawaban: ${fmt(distance)} km.`;
   }
   // Tangga/tembok: panjang tangga adalah sisi miring.
   if((t.includes('tangga')||t.includes('tembok')||t.includes('sisi miring')||t.includes('hipotenusa')) && nums.length>=2){
    const hyp=Math.max(...nums),leg=Math.min(...nums);if(hyp>leg){const h=Math.sqrt(hyp*hyp-leg*leg);return `Diketahui: sisi miring = ${fmt(hyp)} m dan alas = ${fmt(leg)} m.\nRumus: tinggi² = sisi miring² − alas².\nTinggi = √(${fmt(hyp)}² − ${fmt(leg)}²) = √(${fmt(hyp*hyp)} − ${fmt(leg*leg)}) = ${fmt(h)} m.\nJawaban: ${fmt(h)} m.`;}
   }
   // Bentuk umum soal Pythagoras dengan dua sisi diketahui.
   if((t.includes('pythagoras')||t.includes('segitiga siku')||t.includes('sisi miring')) && nums.length>=2){
    const [a,b]=nums;const c=Math.hypot(a,b);return `Jika ${fmt(a)} dan ${fmt(b)} adalah kedua sisi siku-siku, sisi miring = √(${fmt(a)}² + ${fmt(b)}²) = ${fmt(c)}.`;
   }
   throw Error('Soal geometri belum dikenali dengan pasti. Pastikan keterangan sisi dan satuannya terbaca.');
  };
  const splitQuestions=(text)=>{
   const normalized=text.replace(/\r/g,'\n').replace(/[ \t]+/g,' ').trim();
   // Pertahankan seluruh kalimat dalam satu soal; pecah hanya saat nomor soal baru muncul.
   const lines=normalized.split('\n').map(x=>x.trim()).filter(Boolean), groups=[];let current='';
   const startsQuestion=/^(?:(?:soal|nomor|no\.?)[ \t]*)?\d{1,3}[.)\]:-]\s*/i;
   for(const line of lines){
    if(startsQuestion.test(line)){
     if(current.trim())groups.push(current.trim());current=line.replace(startsQuestion,'').trim();
    }else if(current){current+=' '+line;}else{current=line;}
   }
   if(current.trim())groups.push(current.trim());
   if(groups.length>1)return groups;
   // Jika hasil OCR menaruh nomor di tengah paragraf, pisahkan pada pola nomor soal.
   const inline=normalized.split(/(?=(?:^|\s)(?:soal\s*)?\d{1,2}[.)]\s+)/i).map(x=>x.trim()).filter(Boolean);
   return inline.length>1?inline.map(x=>x.replace(/^(?:soal\s*)?\d{1,2}[.)]\s*/i,'').trim()):[normalized];
  };
  const solve=()=>{
   const raw=$("mathInput").value.trim(),box=$("mathResult");if(!raw){box.textContent="Masukkan atau unggah kumpulan soal terlebih dahulu.";return}
   const questions=splitQuestions(raw);let solved=0,failed=0;const results=[];
   questions.forEach((q,index)=>{
    let candidate=q;
    // Untuk instruksi seperti “Hitunglah: 12 + 8”, ambil ekspresi setelah titik dua.
    if(candidate.includes(":"))candidate=candidate.split(":").pop().trim();
    // Hilangkan kata pengantar umum sebelum ekspresi pertama.
    candidate=candidate.replace(/^(?:hitunglah|hitung|tentukan(?:lah)?(?:\s+nilai)?|selesaikan(?:lah)?|carilah(?:\s+hasil)?|berapa(?:kah)?|hasil dari)\s*/i,"");
    const firstMath=candidate.search(/[0-9x(]/i);if(firstMath>0)candidate=candidate.slice(firstMath);
    try{let answer;const geo=/pythagoras|tangga|tembok|kapal|pelabuhan|segitiga siku|sisi miring|hipotenusa/i.test(q);const isStory=/[a-zA-ZÀ-ÿ]{3,}/.test(candidate)&&!/[+*/=^]/.test(candidate)&&!/^[-\d().,%\s]+$/.test(candidate);if(geo)answer=solveGeometry(q);else answer=isStory?solveStory(q):solveOne(candidate);solved++;results.push(`${solved+failed}. SOAL: ${q}\n${answer}`)}catch(err){failed++;results.push(`${solved+failed}. SOAL: ${q}\nBelum dapat diselesaikan otomatis: ${err.message}`)}
   });
   box.textContent=`HASIL PEMROSESAN\nTotal soal terdeteksi: ${questions.length}\nBerhasil: ${solved}\nPerlu diperiksa: ${failed}\n\n${results.join("\n\n------------------------------\n\n")}`;
  };
  const loadExternal=(src,globalName)=>new Promise((resolve,reject)=>{if(window[globalName])return resolve();const existing=document.querySelector(`script[data-lib="${globalName}"]`);if(existing){existing.addEventListener("load",resolve,{once:true});existing.addEventListener("error",reject,{once:true});return}const script=document.createElement("script");script.src=src;script.dataset.lib=globalName;script.onload=resolve;script.onerror=()=>reject(Error("Gagal memuat pustaka pembaca file. Periksa koneksi internet."));document.head.appendChild(script)});
  const fileToBase64=async file=>{const bytes=new Uint8Array(await file.arrayBuffer());let binary="";const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)binary+=String.fromCharCode(...bytes.subarray(i,i+chunk));return btoa(binary)};
  const runMathVision=async()=>{
   const key=$("mathGeminiKey").value.trim(),file=$("mathFile").files[0],status=$("mathFileStatus"),box=$("mathResult");
   if(!key){status.textContent="Masukkan API key Gemini terlebih dahulu untuk analisis visual AI.";return}
   if(!file&&!$("mathInput").value.trim()){status.textContent="Pilih gambar/dokumen atau masukkan soal terlebih dahulu.";return}
   try{
    status.textContent="AI sedang membaca soal, angka, diagram, dan semua nomor...";box.textContent="Sedang menganalisis. Mohon tunggu.";
    const parts=[{text:"Kamu adalah tutor matematika berbahasa Indonesia. Baca semua soal dalam input, termasuk teks, angka, label sisi, tabel, grafik, dan diagram. Jangan mengarang angka yang tidak terbaca. Untuk setiap nomor: tulis ulang inti soal, data diketahui, yang ditanya, konsep/rumus, langkah hitung rinci, dan jawaban akhir beserta satuan. Kerjakan SEMUA nomor yang terlihat. Jika diagram ambigu, jelaskan bagian yang tidak pasti dan jangan menebak. Untuk gambar tangga bersandar pada tembok, identifikasi sisi miring, alas, dan tinggi dari label gambar; gunakan c²=a²+b². Susun hasil bernomor dan pisahkan setiap soal."}];
    if(file && ["png","jpg","jpeg","webp"].includes(file.name.split(".").pop().toLowerCase())){
      if(file.size>12*1024*1024)throw Error("Ukuran gambar maksimal 12 MB untuk analisis AI.");
      parts.push({inline_data:{mime_type:file.type||"image/jpeg",data:await fileToBase64(file)}});
      if($("mathInput").value.trim())parts.push({text:"Teks OCR tambahan dari file:\n"+$("mathInput").value});
    }else if(file&&file.name.toLowerCase().endsWith(".pdf")){
      if(file.size>15*1024*1024)throw Error("Ukuran PDF maksimal 15 MB untuk analisis AI.");
      parts.push({inline_data:{mime_type:"application/pdf",data:await fileToBase64(file)}});
      if($("mathInput").value.trim())parts.push({text:"Teks hasil ekstraksi tambahan:\n"+$("mathInput").value});
    }else{
      const text=$("mathInput").value.trim();if(!text)throw Error("Tekan Ambil teks dari file terlebih dahulu untuk dokumen Word/PowerPoint/TXT.");
      parts.push({text:"Kerjakan soal-soal berikut:\n"+text});
    }
    const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts}],generationConfig:{temperature:0.2,maxOutputTokens:8192}})});
    const data=await response.json();if(!response.ok)throw Error(data.error?.message||"Permintaan AI gagal. Periksa API key, kuota, dan koneksi.");
    const answer=(data.candidates||[]).flatMap(c=>c.content?.parts||[]).map(p=>p.text||"").join("\n").trim();if(!answer)throw Error("AI tidak mengembalikan jawaban. Coba gambar yang lebih jelas.");
    box.textContent=answer;status.textContent="Analisis AI selesai. Periksa kembali angka dan langkah sebelum digunakan.";
    try{sessionStorage.setItem("genzie_math_gemini_key",key)}catch{}
   }catch(err){box.textContent="Analisis gagal: "+(err.message||"Kesalahan tidak diketahui.");status.textContent="Gagal menganalisis file."}
  };
  try{$("mathGeminiKey").value=sessionStorage.getItem("genzie_math_gemini_key")||""}catch{}
  $("solveMathAI").onclick=runMathVision;
  $("extractMathFile").onclick=async()=>{
   const file=$("mathFile").files[0],status=$("mathFileStatus");if(!file){status.textContent="Pilih file terlebih dahulu.";return}const ext=file.name.split(".").pop().toLowerCase();status.textContent="Membaca file...";
   try{let extracted="";if(ext==="txt")extracted=await file.text();else if(ext==="pdf"){await loadExternal("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","pdfjsLib");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let pages=[],needsOCR=false;for(let n=1;n<=pdf.numPages;n++){status.textContent=`Membaca PDF: halaman ${n}/${pdf.numPages}...`;const page=await pdf.getPage(n),content=await page.getTextContent();let pageText=content.items.map(x=>x.str).join(" ");if(pageText.trim().length<20)needsOCR=true;pages.push(pageText)}if(needsOCR){await loadExternal("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js","Tesseract");const worker=await Tesseract.createWorker("ind+eng");for(let n=0;n<pdf.numPages;n++){if(pages[n].trim().length>=20)continue;status.textContent=`OCR PDF scan: halaman ${n+1}/${pdf.numPages}...`;const page=await pdf.getPage(n+1),viewport=page.getViewport({scale:1.8}),canvas=document.createElement("canvas");canvas.width=viewport.width;canvas.height=viewport.height;await page.render({canvasContext:canvas.getContext("2d"),viewport}).promise;const result=await worker.recognize(canvas);pages[n]=result.data.text;canvas.width=canvas.height=0;}await worker.terminate()}extracted=pages.join("\n");}else if(ext==="docx"){await loadExternal("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js","mammoth");const result=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});extracted=result.value;}else if(ext==="pptx"){await loadExternal("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","JSZip");const archive=await JSZip.loadAsync(await file.arrayBuffer());const names=Object.keys(archive.files).filter(name=>/^ppt\/slides\/slide\d+\.xml$/.test(name)).sort((a,b)=>Number(a.match(/slide(\d+)/)[1])-Number(b.match(/slide(\d+)/)[1]));if(!names.length)throw Error("Tidak ditemukan slide yang dapat dibaca.");const parser=new DOMParser(),slides=[];for(const name of names){const xml=await archive.files[name].async("text"),doc=parser.parseFromString(xml,"application/xml"),paragraphs=[...doc.getElementsByTagName("a:p")].map(par=>[...par.getElementsByTagName("a:t")].map(t=>t.textContent).join("")).filter(t=>t.trim());if(paragraphs.length)slides.push(paragraphs.join("\n"))}extracted=slides.join("\n");}else if(["png","jpg","jpeg","webp"].includes(ext)){await loadExternal("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js","Tesseract");const worker=await Tesseract.createWorker("ind+eng");const result=await worker.recognize(file);extracted=result.data.text;await worker.terminate();}else throw Error("Format belum didukung.");if(!extracted.trim())throw Error("Teks tidak ditemukan. PDF scan perlu OCR melalui gambar.");$("mathInput").value=extracted;status.textContent=`Berhasil membaca ${file.name}. Semua soal yang terdeteksi bisa diproses sekaligus.`;}catch(err){status.textContent=err.message||"File gagal dibaca."}
  };
  $("solveMath").onclick=solve;
  $("clearMath").onclick=()=>{$("mathInput").value="";$("mathResult").textContent="Jawaban dan langkah pengerjaan seluruh soal akan muncul di sini."};
  $("copyMath").onclick=()=>copyResult("mathResult");return;
 }

 if(id==="paragraph"){
  shell(id,`${field("Masukkan paragraf","paragraphInput","Tempel satu paragraf Bahasa Indonesia di sini...",true)}${buttons([{id:"analyzeParagraph",text:"Analisis paragraf",primary:true},{id:"clearParagraph",text:"Hapus"}])}<div id="paragraphResult" class="result" aria-live="polite">Hasil analisis akan muncul di sini.</div><p class="notice">Catatan: analisis menggunakan petunjuk bahasa dan posisi gagasan utama, sehingga hasilnya berupa perkiraan. Periksa kembali makna kalimat dan konteks paragraf.</p>`);
  $("analyzeParagraph").onclick=()=>{
   const raw=$("paragraphInput").value.trim(), box=$("paragraphResult");
   if(!raw){box.textContent="Masukkan paragraf terlebih dahulu.";return}
   const sentences=raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(x=>x.trim()).filter(Boolean)||[];
   if(sentences.length<2){box.textContent="Masukkan minimal dua kalimat agar pola paragraf lebih mudah dianalisis.";return}
   const first=sentences[0], last=sentences[sentences.length-1];
   const general=/^(.*\b(adalah|merupakan|ialah|yaitu|yakni|dapat disimpulkan|pada dasarnya|secara umum|semua|setiap|kebanyakan|pentingnya)\b)/i.test(first);
   const conclusion=/\b(jadi|oleh karena itu|dengan demikian|maka|kesimpulannya|singkatnya|dapat disimpulkan)\b/i.test(last);
   const repeated=first.length>25 && last.length>25 && (first.split(/\s+/).slice(0,4).some(w=>w.length>4&&last.toLowerCase().includes(w.toLowerCase())));
   let type,reason;
   if(conclusion || (general&&repeated)){type="Campuran";reason="Gagasan umum tampak di awal dan ditegaskan kembali pada bagian akhir."}
   else if(general || /^(setiap|semua|pada umumnya|secara umum|[A-Z][^,]{5,} adalah)/i.test(first)){type="Deduktif";reason="Kalimat utama atau pernyataan umum terindikasi berada di awal paragraf."}
   else {type="Induktif";reason="Tidak ditemukan penanda gagasan umum yang kuat di awal; paragraf diperkirakan mengarah pada simpulan di bagian akhir."}
   box.innerHTML=`<strong>Perkiraan jenis paragraf: ${type}</strong><br><br><b>Alasan:</b> ${reason}<br><br><b>Kalimat awal:</b> ${esc(first)}<br><br><b>Kalimat akhir:</b> ${esc(last)}<br><br><b>Jumlah kalimat:</b> ${sentences.length}<br><br><b>Ciri-ciri:</b><br>• Deduktif: gagasan utama di awal, diikuti penjelasan.<br>• Induktif: penjelasan/contoh di awal, simpulan di akhir.<br>• Campuran: gagasan utama di awal dan ditegaskan lagi di akhir.`;
  };
  $("clearParagraph").onclick=()=>{$("paragraphInput").value="";$("paragraphResult").textContent="Hasil analisis akan muncul di sini."};
  return;
 }
 if(id==="smp"){renderSMP();return}
}

function aiSettingsPanel(){return ""}
function wireAISettings(){}
async function runAI(target,prompt){
 const box=$(target);
 box.textContent="Sedang menyusun hasil...";
 await new Promise(resolve=>setTimeout(resolve,200));
 const get=(label)=>{const m=prompt.match(new RegExp(label+":\\s*([\\s\\S]*?)(?=\\.\\s*(?:Target audiens|Kata kunci|Konteks tambahan|Susun dengan bagian|Jangan mengarang)|$)","i"));return m?m[1].trim():"";};
 if(/Buat caption media sosial/i.test(prompt)){
  const platform=get("Platform")||"TikTok dan Instagram", tone=get("Gaya")||"Santai dan kekinian", topic=get("Topik konten")||"konten menarik", audience=get("Target audiens")||"umum", tags=get("Kata kunci")||"";
  const hashtags=tags.match(/#[\w]+/g)||["#konten","#fyp","#inspirasi"];
  box.textContent=`CAPTION ${platform.toUpperCase()}\nGaya: ${tone}\n\nVERSI 1 — Hook menarik\n${topic}! Siapa yang penasaran? Simak sampai akhir dan bagikan ke temanmu yang mungkin membutuhkan ini.\n\nVERSI 2 — Santai\nLagi berbagi tentang ${topic}. Semoga bisa jadi inspirasi buat ${audience}.\n\nVERSI 3 — Singkat\nSedikit cerita tentang ${topic}. Jangan sampai ketinggalan! ❤️\n\nAJAKAN (CTA)\nTulis pendapatmu di komentar, sukai, dan ikuti akun ini untuk konten berikutnya.\n\nHASHTAG\n${hashtags.join(" ")}\n\nCatatan: Hasil dibuat dengan template lokal dan bisa kamu edit.`;
 }else{
  const raw=get("Input")||"Ide belum terbaca", goal=get("Tujuan")||"Umum", lang=get("Bahasa hasil")||"Bahasa Indonesia", context=get("Konteks tambahan")||"Belum ditentukan";
  box.textContent=`PROMPT YANG SUDAH DIPERJELAS\n\nPeran AI:\nBertindaklah sebagai ahli yang kompeten sesuai topik.\n\nTujuan:\n${goal}. Selesaikan permintaan berikut: ${raw}.\n\nKonteks:\n${context}\n\nInstruksi:\n1. Pahami tujuan dan kebutuhan pengguna.\n2. Kerjakan secara runtut dan jelas.\n3. Berikan detail, contoh, atau langkah praktis bila relevan.\n4. Jika informasi penting belum tersedia, ajukan pertanyaan atau nyatakan asumsi.\n\nBatasan:\n- Jangan mengarang fakta atau sumber.\n- Hindari informasi tidak relevan dan pengulangan.\n\nFormat output:\nGunakan ${lang}, judul dan subjudul jelas, daftar langkah bila diperlukan, serta kesimpulan singkat.\n\nKriteria kualitas:\nAkurat, spesifik, mudah dipahami, terstruktur, dan siap digunakan.\n\nCatatan: Prompt disusun secara lokal menggunakan template, bukan AI online.`;
 }
}
const smpSubjects=[
 ["Pendidikan Pancasila","Pancasila sebagai dasar negara dan pandangan hidup; norma, hak dan kewajiban; UUD 1945; Bhinneka Tunggal Ika; persatuan; musyawarah; demokrasi; NKRI; serta praktik menjadi warga sekolah dan masyarakat yang bertanggung jawab."],
 ["Bahasa Indonesia","Memahami teks deskripsi, narasi, prosedur, berita, eksplanasi, argumentasi, puisi, dan karya sastra. Keterampilan utama: menyimak, membaca/memirsa, berbicara/mempresentasikan, serta menulis dengan struktur, ejaan, kosakata, dan tujuan komunikasi yang tepat."],
 ["Matematika","Bilangan bulat, pecahan, rasio dan persentase; aljabar dan persamaan; pola dan relasi; perbandingan; bangun datar dan ruang; kesebangunan/kekongruenan; pengukuran; statistika; peluang; serta pemecahan masalah dengan model matematika."],
 ["IPA","Keterampilan proses sains: mengamati, bertanya, merancang penyelidikan, mengukur, menganalisis, dan mengomunikasikan. Konsep meliputi makhluk hidup dan ekosistem, sel dan tubuh, materi dan perubahannya, suhu/kalor, gaya/gerak/energi, gelombang, listrik dan magnet, bumi, tata surya, serta lingkungan."],
 ["IPS","Interaksi manusia dengan ruang dan lingkungan; kondisi geografis Indonesia; sejarah lokal/nasional; kegiatan ekonomi; kebutuhan dan kelangkaan; produksi, distribusi, konsumsi; lembaga sosial; perubahan sosial; keberagaman budaya; serta hubungan Indonesia dengan dunia."],
 ["Bahasa Inggris","Mengembangkan kemampuan memahami dan menghasilkan teks lisan, tulis, dan visual sederhana. Materi umum: perkenalan, deskripsi orang/tempat, rutinitas, pengalaman, instruksi, pengumuman, recount, procedure, dan report; kosakata, tata bahasa dasar, pelafalan, serta komunikasi sesuai konteks."],
 ["Informatika","Berpikir komputasional (dekomposisi, pola, abstraksi, algoritma); sistem komputer; jaringan dan internet; data dan representasi; algoritma dan pemrograman; dampak sosial informatika; keamanan, privasi, etika digital; serta proyek pembuatan solusi digital."],
 ["PJOK","Kebugaran jasmani dan pola hidup sehat; permainan bola besar/kecil; atletik; senam; aktivitas gerak berirama; aktivitas air sesuai fasilitas; keselamatan diri; pencegahan cedera; sportivitas; kerja sama; dan pengambilan keputusan saat beraktivitas."],
 ["Seni dan Prakarya","Mengamati, mengeksplorasi, mencipta, merefleksi, dan mempresentasikan karya. Seni dapat mencakup musik, rupa, tari, atau teater sesuai pilihan sekolah; prakarya mencakup proses merancang, memilih bahan, membuat produk, mengevaluasi fungsi, kreativitas, dan kewirausahaan sederhana."],
 ["Pendidikan Agama dan Budi Pekerti","Pendalaman ajaran sesuai agama dan kepercayaan yang dipelajari di sekolah: keyakinan, kitab suci/sumber ajaran, ibadah, akhlak atau budi pekerti, sejarah/tokoh teladan, toleransi, tanggung jawab, dan penerapan nilai kebaikan dalam kehidupan sehari-hari."],
 ["Koding dan Kecerdasan Artifisial (Pilihan)","Materi pilihan sesuai kesiapan sekolah: berpikir komputasional, algoritma, pemrograman dasar, data, cara kerja sistem digital dan AI, penggunaan AI secara kritis, privasi, bias, hak cipta, keamanan, serta dampak sosial teknologi."]
];
const gradeFocus={7:"Penguatan fondasi dan transisi dari SD: memahami konsep dasar, kosakata, cara belajar, pengamatan, dan keterampilan proses.",8:"Pendalaman konsep dan penerapan: menghubungkan beberapa ide, membaca data, menjelaskan sebab-akibat, dan menyelesaikan masalah kontekstual.",9:"Pemantapan dan integrasi: menerapkan konsep secara lebih mandiri, mengevaluasi informasi, membuat proyek, dan mempersiapkan transisi ke jenjang SMA/SMK."};
const subjectGradeDetails=[
 ["Pancasila dan sejarah perumusannya; norma dan aturan; hak, kewajiban, serta tanggung jawab; keberagaman identitas; hidup rukun di rumah dan sekolah.","Kedudukan dan fungsi Pancasila; UUD 1945 dan aturan bernegara; keberagaman, toleransi, persatuan; musyawarah dan praktik demokrasi di lingkungan sekitar.","Pancasila dalam kehidupan berbangsa; konstitusi dan sistem ketatanegaraan; hak asasi dan kewajiban warga; Bhinneka Tunggal Ika; partisipasi menjaga NKRI dan menyelesaikan masalah bersama."],
 ["Teks deskripsi, cerita/narasi, prosedur, puisi, dan teks informasi; gagasan utama, fakta-opini, kosakata, kalimat efektif, paragraf, serta presentasi sederhana.","Teks berita, eksplanasi, ulasan, argumentasi, puisi dan karya fiksi; struktur teks, simpulan, sudut pandang, kutipan, kebahasaan, diskusi dan penulisan tanggapan.","Teks persuasif, tanggapan kritis, laporan, pidato, karya sastra dan berbagai teks multimodal; evaluasi sumber, penalaran, penyuntingan, argumentasi, dan presentasi terstruktur."],
 ["Bilangan bulat dan pecahan; operasi hitung; rasio, skala dan persentase; pola dan bentuk aljabar awal; persamaan sederhana; garis, sudut, bangun datar, data dan diagram.","Pola bilangan dan aljabar; relasi dan fungsi; persamaan/pertidaksamaan; teorema Pythagoras; lingkaran; bangun ruang; statistika dan peluang sederhana.","Bilangan berpangkat dan bentuk akar; persamaan/fungsi dan grafik; kesebangunan serta kekongruenan; transformasi geometri; bangun ruang; statistika, peluang, dan pemodelan masalah."],
 ["Hakikat sains dan pengukuran; klasifikasi makhluk hidup; zat dan perubahannya; suhu dan kalor; gerak dan gaya; ekosistem; bumi dan tata surya.","Sel dan organisasi kehidupan; sistem tubuh; usaha dan energi; getaran, gelombang dan bunyi; cahaya; struktur bumi dan perubahan lingkungan; penyelidikan ilmiah.","Sistem organ dan kesehatan; pewarisan sifat dan reproduksi sesuai cakupan ajar; listrik dan magnet; reaksi/perubahan zat; teknologi ramah lingkungan; isu iklim dan keberlanjutan."],
 ["Peta dan kondisi geografis Indonesia; interaksi sosial; keluarga dan lingkungan; kebutuhan manusia; kegiatan ekonomi sederhana; masa praaksara dan kerajaan awal sesuai konteks.","Keragaman alam dan penduduk; mobilitas dan interaksi antarruang; perdagangan dan kegiatan ekonomi; kolonialisme/perubahan sejarah; lembaga sosial dan budaya.","Perubahan sosial dan globalisasi; pembangunan dan ekonomi; dinamika penduduk; perjuangan kemerdekaan dan pembentukan negara; peran Indonesia dalam hubungan regional/global."],
 ["Perkenalan, identitas, keluarga, sekolah, benda dan tempat; ungkapan sapaan; simple present; deskripsi; instruksi sederhana; kosakata sehari-hari dan pelafalan.","Rutinitas, pengalaman, hobi, arah/lokasi, perbandingan, undangan dan pengumuman; recount/procedure/descriptive text; bentuk lampau dan ungkapan pendapat.","Rencana dan pengalaman; opini dan alasan; report/recount/narrative/procedure text; pesan dan pengumuman; memahami informasi tersirat dan membuat presentasi singkat."],
 ["Berpikir komputasional, dekomposisi dan algoritma; perangkat keras/perangkat lunak; sistem operasi; data sederhana; penggunaan internet aman dan etika digital.","Representasi dan pengolahan data; jaringan komputer dan internet; algoritma, percabangan/perulangan dan pemrograman dasar; keamanan akun dan jejak digital.","Perancangan solusi digital; pemrograman dan debugging; analisis data; sistem komputer/jaringan; dampak sosial teknologi, privasi, keamanan siber dan proyek kolaboratif."],
 ["Gerak dasar dan kebugaran; permainan sederhana; atletik dasar; senam; aktivitas ritmik; keselamatan, kebersihan diri, gizi, dan kerja sama.","Pengembangan keterampilan permainan dan strategi; latihan kebugaran; atletik dan senam; aktivitas ritmik/air sesuai fasilitas; pencegahan cedera dan kesehatan remaja.","Penerapan strategi permainan; perencanaan latihan kebugaran; evaluasi kondisi fisik; aktivitas olahraga pilihan; kesehatan reproduksi sesuai materi sekolah, keselamatan dan gaya hidup aktif."],
 ["Eksplorasi unsur seni (garis, warna, bunyi, gerak, ruang); apresiasi karya; membuat karya sederhana; mengenal bahan, alat, teknik dan keselamatan kerja.","Eksperimen teknik dan media; membuat karya dengan tema; kritik dan apresiasi; desain produk sederhana; perencanaan, pembuatan dan evaluasi hasil karya.","Proyek karya/produk lebih mandiri; riset ide dan kebutuhan; pemilihan teknik/bahan; proses produksi; pameran/presentasi; refleksi kualitas, fungsi, nilai dan peluang usaha."],
 ["Mengenal pokok ajaran, praktik ibadah, kisah/tokoh teladan, doa atau teks suci sesuai agama, sikap jujur, disiplin, hormat, dan peduli.","Pendalaman ajaran dan makna ibadah; sejarah perkembangan agama sesuai materi; tanggung jawab, toleransi, pengendalian diri, kepedulian sosial dan penerapannya.","Penerapan nilai agama dalam keputusan sehari-hari; pendalaman sumber ajaran; keteladanan, moderasi/toleransi, tanggung jawab sosial, etika pergaulan dan refleksi diri."],
 ["Menyusun algoritma dan flowchart; mengenal variabel, urutan, percabangan dan perulangan; membuat program sederhana; mengenali data dan pola; memahami AI sebagai sistem yang belajar dari data; mengevaluasi keluaran AI, bias, privasi, hak cipta, dan penggunaan yang bertanggung jawab.","Membuat program sederhana dengan input-proses-output; menggunakan percabangan dan perulangan; mengolah data sederhana; mencoba model AI berbasis contoh; membandingkan hasil, menemukan kesalahan, dan menjelaskan keterbatasan prediksi.","Merancang proyek digital atau prototipe AI sederhana; menguji dan memperbaiki program; menilai kualitas data dan keluaran; membahas bias, keamanan, privasi, hak cipta, serta dampak AI bagi masyarakat."]
];
const subjectStudyGuides = [
 "Pelajari istilah kewarganegaraan, alasan suatu aturan dibuat, contoh penerapannya, serta hubungan hak dengan kewajiban. Hubungkan materi dengan kegiatan di rumah, sekolah, dan masyarakat.",
 "Saat membaca teks, kenali tujuan, pembaca sasaran, gagasan utama, struktur, dan bukti pendukung. Latih empat keterampilan berbahasa: menyimak, membaca/memirsa, berbicara, dan menulis; perhatikan juga ejaan serta pilihan kata.",
 "Tuliskan informasi yang diketahui dan yang ditanyakan sebelum menghitung. Pilih konsep atau rumus yang sesuai, tunjukkan langkah penyelesaian, lalu periksa kembali satuan dan kewajaran jawaban.",
 "Bedakan hasil pengamatan, data, dan kesimpulan. Dalam penyelidikan, tentukan pertanyaan, dugaan sementara, variabel, alat, langkah kerja, cara mencatat data, dan kesimpulan berdasarkan bukti.",
 "Gunakan sudut pandang ruang, waktu, dan aktivitas manusia. Baca peta atau data, cari hubungan sebab-akibat, bandingkan perubahan dari masa ke masa, dan jelaskan dampaknya bagi kehidupan masyarakat.",
 "Perhatikan konteks komunikasi: siapa yang berbicara, kepada siapa, untuk tujuan apa, dan dalam situasi apa. Pahami makna kosakata dari konteks serta pola kalimat yang digunakan dalam teks.",
 "Pahami masalah sebelum memilih teknologi. Susun langkah logis, uji solusi, temukan kesalahan (debugging), jaga data pribadi, dan gunakan perangkat digital secara aman serta bertanggung jawab.",
 "Fokus pada teknik gerak yang benar, keselamatan, pemanasan dan pendinginan, kebugaran, sportivitas, serta kerja sama. Sesuaikan latihan dengan kondisi tubuh dan fasilitas yang tersedia.",
 "Amati unsur, teknik, bahan, fungsi, dan pesan sebuah karya. Saat membuat karya, rencanakan ide, pilih alat/bahan dengan aman, lakukan percobaan, evaluasi hasil, lalu jelaskan proses kreatif.",
 "Pahami materi sesuai agama dan kepercayaan yang diajarkan di sekolah. Hubungkan pengetahuan dengan sikap nyata seperti kejujuran, kepedulian, tanggung jawab, pengendalian diri, dan menghormati perbedaan.",
 "Mulai dari masalah yang ingin diselesaikan. Susun algoritma, buat program, uji dengan data contoh, lalu perbaiki kesalahan. Saat mempelajari AI, pahami bahwa hasilnya bergantung pada data dan model; periksa fakta, bias, privasi, hak cipta, dan jangan memasukkan data pribadi."
];
const subjectPractice = [
 "Berikan contoh penerapan materi ini di sekolah atau lingkungan rumah. Jelaskan alasan pilihanmu dan bagaimana keputusan tersebut menghormati hak serta tanggung jawab orang lain.",
 "Tentukan gagasan utama dari sebuah teks yang kamu baca. Jelaskan tujuan teks, bukti pendukung, struktur, dan tuliskan tanggapanmu dengan bahasa yang santun dan runtut.",
 "Buat satu soal cerita yang berkaitan dengan materi. Tuliskan informasi diketahui, pertanyaan, strategi atau rumus, langkah penyelesaian, dan cara memeriksa jawaban.",
 "Rancang penyelidikan sederhana: tulis pertanyaan, dugaan, alat dan bahan, langkah kerja, data yang perlu dicatat, serta kesimpulan yang mungkin diperoleh dari bukti.",
 "Jelaskan hubungan antara kondisi wilayah, kegiatan penduduk, dan perubahan sosial atau ekonomi. Sertakan contoh dari daerah sekitar atau peristiwa yang dipelajari.",
 "Buat paragraf pendek atau dialog sesuai topik. Gunakan kosakata dan pola kalimat yang dipelajari, lalu periksa apakah pesan mudah dipahami oleh pembaca atau pendengar.",
 "Uraikan masalah sehari-hari yang dapat dibantu dengan solusi digital. Buat algoritma langkah demi langkah dan sebutkan risiko keamanan atau privasi yang perlu dihindari.",
 "Jelaskan cara melakukan aktivitas dengan aman. Sebutkan persiapan, teknik dasar, aturan, manfaat kebugaran, dan sikap sportif saat bekerja sama atau berkompetisi.",
 "Buat rancangan karya sederhana. Jelaskan ide, tujuan, bahan, teknik, tahapan pembuatan, cara menilai hasil, dan perbaikan yang akan dilakukan.",
 "Ceritakan contoh tindakan baik yang sesuai nilai ajaran yang dipelajari. Jelaskan nilai yang mendasarinya dan bagaimana menerapkannya secara konsisten dalam keseharian.",
 "Buat algoritma untuk menyelesaikan masalah sederhana, lalu gambarkan dengan flowchart atau pseudocode. Jelaskan data yang dibutuhkan, cara menguji hasil, satu kemungkinan kesalahan, serta risiko privasi atau bias jika menggunakan AI."
];
function buildLongSummary(subject, grade){
 const name=smpSubjects[subject][0];
 const overview=smpSubjects[subject][1];
 const raw=subjectGradeDetails[subject][grade-7];
 const topics=raw.split(";").map(x=>x.trim()).filter(Boolean);
 const topicNotes=topics.map((topic,i)=>`BAB ${i+1}: ${topic[0].toUpperCase()+topic.slice(1)}\n\n${chapterExplanation(subject,grade,topic,i)}`).join("\n\n--------------------\n\n");
 const progression=grade===7
  ? "Pada kelas 7, utamakan pemahaman istilah dan konsep dasar. Jangan hanya menghafal: jelaskan kembali dengan kalimat sendiri, buat contoh sederhana, dan tanyakan bagian yang belum dipahami."
  : grade===8
   ? "Pada kelas 8, materi mulai saling terhubung dan menuntut penerapan. Bandingkan beberapa konsep, baca informasi atau data dengan teliti, dan jelaskan mengapa suatu cara atau kesimpulan dapat digunakan."
   : "Pada kelas 9, kuatkan pemahaman lintas topik dan kemandirian belajar. Latih soal yang membutuhkan beberapa langkah, evaluasi sumber informasi, dan gunakan konsep untuk menjelaskan masalah yang lebih kompleks.";
 return `${name} — RINGKASAN LENGKAP KELAS ${grade}\n\nGAMBARAN UMUM\n${overview}\n\nMATERI KELAS ${grade}\n${raw}\n\nURAIAN POKOK BAHASAN\n${topicNotes}\n\nARAH BELAJAR KELAS ${grade}\n${progression}\n\nCARA MEMPELAJARI MATERI\n${subjectStudyGuides[subject]}\n\nCONTOH LATIHAN PEMAHAMAN\n${subjectPractice[subject]}\n\nRANGKUMAN AKHIR\nPastikan kamu dapat menyebutkan konsep utama, menjelaskan istilah penting, memberikan contoh, dan mengerjakan latihan tanpa hanya menyalin jawaban. Buat catatan satu halaman setelah menyelesaikan satu subtopik. Ulangi materi yang masih sulit secara bertahap.\n\nCatatan: Ini merupakan bahan belajar umum Kurikulum Merdeka. Urutan, istilah, kedalaman, dan cakupan materi dapat berbeda sesuai ATP, buku ajar, pilihan sekolah, serta arahan guru.`;
}

function chapterExplanation(subject,grade,topic,index){
 const title=topic.trim();
 const lower=title.toLowerCase();
 const gradeLabel=grade===7?'Kelas VII':grade===8?'Kelas VIII':'Kelas IX';
 const common={
  0:{
   focus:`Bab ini membahas ${title}. Pelajari pengertian dan dasar pemikirannya, lalu hubungkan dengan aturan, nilai Pancasila, hak, kewajiban, serta tanggung jawab warga. Perhatikan siapa saja pihak yang terlibat dan bagaimana keputusan yang adil dapat dibuat.`,
   terms:`${title}; norma; hak; kewajiban; tanggung jawab; musyawarah; keadilan; persatuan.`,
   example:`Di lingkungan sekolah, amati contoh yang berkaitan dengan ${title}. Catat aturan atau nilai yang digunakan, pihak yang memperoleh hak, kewajiban yang perlu dilakukan, serta akibat jika kesepakatan diabaikan.`,
   method:`Buat tabel berisi pengertian ${title}, dasar aturan atau nilainya, contoh perilaku, dan akibatnya. Bandingkan contoh yang sesuai dan tidak sesuai, kemudian jelaskan alasan pilihanmu dengan bahasa sendiri.`
  },
  1:{
   focus:`${title} merupakan salah satu materi Bahasa Indonesia. Pahami tujuan komunikasinya, siapa pembacanya, informasi atau pesan yang disampaikan, serta cara penulis menyusun gagasan. Amati struktur, pilihan kata, kalimat, dan hubungan antarbagian teks agar maknanya utuh.`,
   terms:`${title}; tujuan komunikasi; gagasan utama; gagasan pendukung; struktur teks; kosakata; kalimat efektif; simpulan.`,
   example:`Saat mempelajari ${title}, ambil satu contoh teks yang sesuai. Tandai bagian pembuka, isi, dan penutup jika ada; temukan informasi penting; lalu jelaskan bagaimana pilihan kata dan susunan kalimat membantu pembaca memahami pesan.`,
   method:`Baca atau simak contoh ${title} dua kali. Pertama, tentukan tujuan dan topiknya. Kedua, tandai ciri bahasa serta bagian pentingnya. Setelah itu, buat contoh singkat dengan topik berbeda dan periksa kembali ejaan, tanda baca, serta keruntutan gagasan.`
  },
  2:{
   focus:`Topik ${title} dipelajari melalui konsep, representasi, dan penalaran matematika. Kenali besaran atau unsur yang terlibat, hubungan antarbesaran, serta aturan atau rumus yang sesuai. Gunakan gambar, tabel, simbol, atau model untuk memperjelas masalah.`,
   terms:`${title}; variabel; besaran; model matematika; operasi; strategi penyelesaian; estimasi; verifikasi.`,
   example:`Buat satu masalah sehari-hari yang memuat ${title}. Tuliskan informasi yang diketahui dan yang ditanyakan, ubah ke model matematika, selesaikan secara berurutan, lalu periksa apakah hasilnya masuk akal.`,
   method:`Mulai dari contoh paling sederhana, tulis langkah penyelesaian tanpa melompati proses, lalu ubah angka atau kondisi untuk melihat apakah strategi tetap berlaku. Catat kesalahan yang sering muncul dan cara memeriksanya.`
  },
  3:{
   focus:`Dalam IPA, ${title} dipahami melalui hubungan antara konsep dan bukti pengamatan. Kenali objek atau gejala yang dikaji, faktor yang memengaruhinya, serta perubahan yang dapat diamati. Penjelasan ilmiah harus didukung data dan tidak hanya berdasarkan dugaan.`,
   terms:`${title}; pengamatan; variabel; data; bukti; model ilmiah; kesimpulan; keselamatan kerja.`,
   example:`Rancang pengamatan sederhana terkait ${title}. Tentukan pertanyaan, catat kondisi awal, kumpulkan data dengan cara yang aman, lalu bandingkan hasilnya. Tuliskan kesimpulan sesuai bukti yang benar-benar diperoleh.`,
   method:`Gunakan urutan: amati, ajukan pertanyaan, buat dugaan, tentukan cara memperoleh data, catat hasil, dan simpulkan. Pisahkan fakta pengamatan dari pendapat serta sebutkan keterbatasan data.`
  },
  4:{
   focus:`Topik ${title} dalam IPS mengkaji hubungan manusia dengan ruang, waktu, lingkungan, dan masyarakat. Perhatikan lokasi atau latar peristiwa, pihak yang terlibat, faktor penyebab, serta dampaknya terhadap kehidupan sosial dan ekonomi.`,
   terms:`${title}; ruang; waktu; interaksi; perubahan; sebab-akibat; sumber informasi; dampak sosial.`,
   example:`Cari contoh ${title} dari lingkungan sekitar atau berita tepercaya. Catat tempat dan waktunya, kelompok yang terlibat, penyebab, serta dampaknya. Bandingkan sudut pandang pihak yang berbeda sebelum membuat kesimpulan.`,
   method:`Gunakan peta, garis waktu, tabel, atau diagram sebab-akibat sesuai topik. Periksa asal sumber, bedakan fakta dari opini, dan jelaskan hubungan antara kondisi wilayah dengan aktivitas manusia.`
  },
  5:{
   focus:`Materi Bahasa Inggris ${title} berfokus pada penggunaan bahasa untuk tujuan komunikasi tertentu. Kenali siapa pembicara atau pembaca, situasi komunikasi, informasi utama, kosakata, dan pola kalimat yang sering digunakan.`,
   terms:`${title}; vocabulary; meaning; context; sentence pattern; pronunciation; main idea; details.`,
   example:`Buat dialog atau paragraf pendek bertema ${title}. Gunakan kosakata yang sesuai, susun kalimat sederhana dengan pola yang tepat, lalu baca kembali untuk memeriksa makna dan kejelasannya.`,
   method:`Kumpulkan kosakata beserta contoh kalimat. Dengarkan atau baca contoh, temukan informasi utama dan detail, kemudian praktikkan dengan berbicara atau menulis. Perbaiki pengucapan dan tata bahasa secara bertahap.`
  },
  6:{
   focus:`Informatika mempelajari ${title} sebagai bagian dari cara menyelesaikan masalah menggunakan sistem digital. Pahami komponen atau langkah yang terlibat, masukan dan keluaran, cara kerja, serta bagaimana solusi diuji agar hasilnya sesuai kebutuhan.`,
   terms:`${title}; data; sistem; algoritma; input; proses; output; pengujian; keamanan digital.`,
   example:`Buat contoh kasus sederhana yang berhubungan dengan ${title}. Gambarkan alur kerjanya, tentukan data yang diperlukan, uji dengan beberapa kondisi, lalu catat bagian yang perlu diperbaiki.`,
   method:`Pecah masalah menjadi langkah kecil, susun urutan kerja, uji setiap bagian, dan lakukan debugging jika hasil tidak sesuai. Pertimbangkan keamanan, privasi, serta dampak penggunaan teknologi.`
  },
  7:{
   focus:`Materi PJOK ${title} mengembangkan pemahaman gerak, keterampilan, kebugaran, dan sikap sportif. Pelajari tujuan aktivitas, teknik dasar, aturan, koordinasi gerak, serta prinsip keselamatan yang harus diterapkan.`,
   terms:`${title}; teknik dasar; koordinasi; aturan; sportivitas; pemanasan; pendinginan; keselamatan.`,
   example:`Saat melakukan aktivitas yang berkaitan dengan ${title}, pahami instruksi, gunakan ruang dan perlengkapan secara aman, lakukan pemanasan, lalu evaluasi teknik dan kerja sama setelah kegiatan.`,
   method:`Pelajari gerakan secara bertahap dari dasar, ikuti arahan guru, berlatih sesuai kemampuan, dan berhenti jika merasa tidak nyaman. Nilai kemajuan dari penguasaan teknik, keselamatan, serta kerja sama.`
  },
  8:{
   focus:`Dalam Seni dan Prakarya, ${title} dipelajari melalui proses mengamati, mengeksplorasi, merancang, mencipta, dan merefleksikan karya. Perhatikan unsur, teknik, bahan, fungsi, serta pesan atau nilai yang ingin disampaikan.`,
   terms:`${title}; ide; unsur karya; media; teknik; komposisi; fungsi; apresiasi; evaluasi.`,
   example:`Rancang karya kecil bertema ${title}. Tentukan tujuan dan sasaran, buat sketsa, pilih bahan atau media, susun tahapan kerja, kemudian presentasikan alasan pemilihan unsur dan tekniknya.`,
   method:`Amati beberapa referensi, catat persamaan dan perbedaannya, buat rancangan sendiri, lalu kembangkan karya. Minta masukan dan revisi berdasarkan fungsi, kerapian, kreativitas, serta pesan karya.`
  },
  9:{
   focus:`Materi Pendidikan Agama dan Budi Pekerti tentang ${title} dipelajari sesuai agama dan kepercayaan serta modul yang digunakan di sekolah. Pahami sumber ajaran yang dirujuk, nilai moral yang dibahas, dan penerapannya dalam kehidupan sehari-hari.`,
   terms:`${title}; sumber ajaran; nilai moral; keteladanan; tanggung jawab; kepedulian; refleksi.`,
   example:`Temukan contoh perilaku sehari-hari yang mencerminkan nilai ${title}. Jelaskan alasan tindakan tersebut baik, siapa yang terbantu, dan bagaimana menerapkannya dengan menghormati orang lain.`,
   method:`Baca materi atau sumber yang ditetapkan guru, catat gagasan utama dan istilahnya, lalu hubungkan dengan contoh nyata. Untuk rincian ajaran dan praktik, ikuti sumber resmi sesuai agama atau kepercayaan yang dipelajari.`
  },
  10:{
   focus:`Topik ${title} pada Koding dan Kecerdasan Artifisial mengajak murid memahami cara sistem digital dirancang dan digunakan. Kenali masalah yang hendak diselesaikan, data atau instruksi yang diperlukan, proses kerja, serta cara menguji hasilnya secara kritis.`,
   terms:`${title}; algoritma; data; instruksi; model; pengujian; debugging; privasi; bias; hak cipta.`,
   example:`Susun proyek mini yang berkaitan dengan ${title}. Buat rancangan langkah, uji menggunakan contoh data yang aman, catat hasil yang keliru, dan perbaiki rancangan. Jika memakai AI, periksa jawabannya dengan sumber tepercaya.`,
   method:`Mulai dari masalah sederhana, buat algoritma, uji hasil dengan beberapa masukan, lalu perbaiki kesalahan. Jangan memasukkan data pribadi; perhatikan bias, keamanan, hak cipta, dan keterbatasan sistem AI.`
  }
 }[subject];
 let focus=common.focus, terms=common.terms, example=common.example, method=common.method;
 const topicProfiles={
  0:[
   [/pancasila|perumus/i,'Pancasila dirumuskan melalui proses musyawarah para pendiri bangsa. Pelajari latar belakang sidang BPUPKI, gagasan para tokoh, proses perumusan Piagam Jakarta, dan penetapan Pancasila pada 18 Agustus 1945. Lima sila menjadi satu kesatuan nilai yang menjadi dasar kehidupan bernegara.','BPUPKI; Panitia Sembilan; Piagam Jakarta; dasar negara; lima sila','Buat garis waktu proses perumusan Pancasila dan jelaskan mengapa kesepakatan bersama diperlukan dalam masyarakat yang beragam.','Bandingkan rumusan gagasan para tokoh, catat perubahan penting, lalu jelaskan nilai kompromi dan persatuan dalam proses tersebut.'],
   [/norma|aturan/i,'Norma adalah pedoman perilaku dalam kehidupan bersama. Norma agama, kesusilaan, kesopanan, dan hukum memiliki sumber serta konsekuensi berbeda. Aturan membantu menjaga ketertiban, melindungi hak, dan menyelesaikan perselisihan.','norma agama; kesusilaan; kesopanan; hukum; sanksi; ketertiban','Kelompokkan aturan di rumah dan sekolah menurut tujuan serta konsekuensinya. Jelaskan aturan mana yang melindungi hak orang lain.','Amati satu aturan, tentukan tujuan, pihak yang dilindungi, kewajiban yang muncul, dan akibat jika aturan dilanggar.'],
   [/hak|kewajiban|tanggung jawab/i,'Hak adalah sesuatu yang patut diterima, sedangkan kewajiban merupakan hal yang harus dilaksanakan. Keduanya saling berkaitan: penggunaan hak perlu menghormati hak orang lain dan disertai tanggung jawab.','hak; kewajiban; tanggung jawab; keseimbangan; perlindungan','Buat tabel hak dan kewajiban murid di kelas, lalu berikan contoh tindakan yang menjaga keseimbangan keduanya.','Identifikasi situasi, tentukan hak setiap pihak, tuliskan kewajiban yang menyertainya, kemudian pilih tindakan yang adil.'],
   [/keberagaman|identitas|bhinneka|toleransi/i,'Keberagaman identitas, bahasa, budaya, agama, dan kebiasaan merupakan kenyataan masyarakat Indonesia. Sikap menghargai perbedaan diwujudkan melalui komunikasi santun, kerja sama, dan penolakan diskriminasi.','identitas; keberagaman; toleransi; inklusi; Bhinneka Tunggal Ika','Rancang kegiatan kelas yang melibatkan murid dengan latar berbeda. Jelaskan aturan agar semua peserta merasa dihargai.','Bedakan fakta tentang perbedaan dari prasangka. Dengarkan pengalaman orang lain dan cari kesepakatan yang tidak menghilangkan identitas.'],
   [/uud|konstitusi|ketatanegaraan/i,'UUD Negara Republik Indonesia Tahun 1945 merupakan hukum dasar tertulis. Konstitusi mengatur lembaga negara, pembagian kewenangan, hak warga negara, dan prinsip penyelenggaraan pemerintahan.','konstitusi; UUD 1945; lembaga negara; kewenangan; hukum dasar','Cari contoh aturan yang berkaitan dengan pendidikan atau kebebasan berpendapat, lalu jelaskan kaitannya dengan hak warga negara.','Baca pasal dari sumber resmi, temukan subjek dan hak atau kewajibannya, lalu tulis contoh penerapan tanpa mengubah makna aturan.'],
   [/musyawarah|demokrasi/i,'Musyawarah merupakan cara mengambil keputusan dengan mendengar pendapat, mempertimbangkan alasan, dan mencari kesepakatan. Demokrasi menuntut partisipasi, kesetaraan, tanggung jawab, serta penghormatan terhadap hasil keputusan.','musyawarah; mufakat; voting; partisipasi; demokrasi','Simulasikan rapat kelas untuk menentukan kegiatan. Catat usulan, alasan, kesepakatan, dan pembagian tugas.','Bandingkan mufakat dan pemungutan suara. Nilai cara yang paling sesuai berdasarkan jumlah peserta, urgensi, dan perlindungan pendapat minoritas.'],
   [/nkri|persatuan|kemerdekaan/i,'Negara Kesatuan Republik Indonesia dibangun melalui perjuangan dan kesepakatan untuk hidup sebagai satu bangsa. Persatuan dijaga melalui kepatuhan pada konstitusi, gotong royong, keadilan, dan penyelesaian konflik secara damai.','NKRI; kedaulatan; persatuan; integrasi; gotong royong','Buat peta tindakan warga sekolah yang dapat memperkuat persatuan dan jelaskan dampak dari setiap tindakan.','Hubungkan peristiwa sejarah dengan tantangan masa kini, lalu rumuskan tindakan nyata yang menghargai kepentingan bersama.']
  ],
  2:[
   [/bilangan|pecahan|persentase|rasio|skala/i,'Bilangan digunakan untuk menyatakan banyak, ukuran, dan perbandingan. Operasi pada bilangan bulat dan pecahan mengikuti aturan tanda serta kesetaraan nilai. Rasio, skala, dan persentase membantu membandingkan kuantitas dalam situasi nyata.','bilangan bulat; pecahan senilai; rasio; skala; persen; estimasi','Hitung diskon harga dan bandingkan dua penawaran. Tunjukkan perubahan persen ke pecahan atau desimal.','Gambarkan situasi dengan garis bilangan atau tabel rasio, samakan satuan, lakukan operasi, lalu periksa hasil dengan estimasi.'],
   [/aljabar|pola|variabel/i,'Aljabar menggunakan huruf untuk mewakili bilangan yang belum diketahui atau dapat berubah. Pola membantu menemukan aturan umum. Suku sejenis dapat dijumlahkan, sedangkan persamaan menyatakan dua bentuk yang bernilai sama.','variabel; koefisien; konstanta; suku; pola; persamaan','Amati pola jumlah batang pada susunan persegi, buat tabel, lalu nyatakan banyak batang pada susunan ke-n dengan bentuk aljabar.','Tuliskan pola beberapa tahap, cari pertambahan tetap atau hubungan, uji aturan pada tahap lain, kemudian jelaskan arti variabel.'],
   [/persamaan|pertidaksamaan|fungsi|relasi/i,'Persamaan menyatakan kesetaraan dua bentuk, sedangkan pertidaksamaan membandingkan nilai. Relasi dan fungsi menghubungkan anggota dua himpunan; fungsi memasangkan setiap input dengan tepat satu output.','persamaan; pertidaksamaan; domain; kodomain; range; fungsi','Modelkan biaya perjalanan dengan biaya tetap dan biaya per kilometer. Tentukan persamaan serta nilai untuk beberapa jarak.','Tentukan variabel, susun hubungan dari informasi, lakukan operasi setara pada kedua ruas, lalu substitusikan hasil untuk memeriksa.'],
   [/pythagoras|segitiga|sudut|garis/i,'Teorema Pythagoras menghubungkan panjang sisi segitiga siku-siku melalui kuadrat sisi miring dan jumlah kuadrat kedua sisi lainnya. Konsep garis dan sudut membantu membaca bentuk serta hubungan geometris.','segitiga siku-siku; sisi miring; kuadrat; sudut; tegak lurus','Hitung panjang tangga yang bersandar pada dinding menggunakan jarak kaki tangga dari dinding dan tinggi yang dicapai.','Gambar sketsa, tandai sudut siku-siku, tentukan sisi yang diketahui, pilih rumus, dan cek apakah sisi miring merupakan sisi terpanjang.'],
   [/lingkaran/i,'Lingkaran adalah himpunan titik yang berjarak sama dari pusat. Jari-jari, diameter, busur, tali busur, dan juring menjelaskan unsur lingkaran. Keliling mengukur panjang batas, sedangkan luas mengukur daerah di dalamnya.','pusat; jari-jari; diameter; keliling; luas; busur; juring','Ukur diameter benda bundar, perkirakan kelilingnya, lalu bandingkan dengan hasil pengukuran langsung.','Identifikasi ukuran yang diketahui, gunakan π sesuai kebutuhan, tulis satuan panjang atau luas dengan benar.'],
   [/bangun ruang|volume|luas permukaan/i,'Bangun ruang memiliki ukuran panjang, lebar, dan tinggi serta sisi pembatas. Volume menyatakan isi ruang, sementara luas permukaan merupakan jumlah luas seluruh sisi. Jaring-jaring membantu melihat hubungan bentuk datar dan bangun ruang.','kubus; balok; prisma; limas; tabung; volume; jaring-jaring','Rancang kotak penyimpanan dengan ukuran tertentu. Hitung kapasitas dan bahan yang diperlukan untuk membuat permukaannya.','Gambar bangun dan jaring-jaring, catat ukuran, pilih rumus sesuai bentuk, dan periksa satuan kubik atau persegi.'],
   [/statistika|peluang|data|diagram/i,'Statistika mengolah data untuk menemukan pola dan menyampaikan informasi. Mean, median, dan modus menggambarkan pusat data dengan cara berbeda. Peluang menyatakan kemungkinan kejadian berdasarkan ruang sampel.','data; mean; median; modus; frekuensi; ruang sampel; peluang','Kumpulkan data waktu membaca teman sekelas, sajikan dalam diagram, lalu bandingkan median dan rata-ratanya.','Periksa kelengkapan data, urutkan sebelum mencari median, tentukan ruang sampel untuk peluang, dan hindari kesimpulan yang melampaui data.']
  ],
  3:[
   [/pengukuran|hakikat sains/i,'Sains membangun penjelasan melalui pertanyaan, pengamatan, pengukuran, dan pengujian. Pengukuran memerlukan besaran, satuan baku, alat yang sesuai, serta pencatatan ketelitian agar hasil dapat dibandingkan.','besaran pokok; satuan SI; alat ukur; ketelitian; variabel','Ukur panjang meja dengan penggaris dan meteran, bandingkan hasil, lalu jelaskan kemungkinan selisih pengukuran.','Tentukan besaran, pilih alat dan satuan, lakukan pengukuran berulang, catat data, dan laporkan ketidakpastian sederhana.'],
   [/klasifikasi|makhluk hidup|ekosistem/i,'Klasifikasi mengelompokkan organisme berdasarkan persamaan dan perbedaan ciri. Dalam ekosistem, komponen biotik berinteraksi dengan faktor abiotik melalui rantai makanan, jaring-jaring makanan, dan aliran energi.','ciri organisme; takson; biotik; abiotik; produsen; konsumen; dekomposer','Buat jaring-jaring makanan dari organisme di sawah dan prediksi dampak jika salah satu populasi menurun.','Amati ciri yang dapat dibuktikan, gunakan kunci klasifikasi sederhana, lalu petakan hubungan makan dan dampak perubahan populasi.'],
   [/zat|materi|perubahan/i,'Materi memiliki massa dan menempati ruang. Zat dapat berupa padat, cair, atau gas; perubahan fisika mengubah bentuk atau wujud tanpa menghasilkan zat baru, sedangkan perubahan kimia menghasilkan zat dengan sifat berbeda.','materi; partikel; unsur; senyawa; campuran; perubahan fisika; reaksi kimia','Bandingkan es mencair dan besi berkarat. Jelaskan perbedaan jenis perubahan dan bukti yang dapat diamati.','Catat sifat awal dan akhir, amati apakah terbentuk zat baru, lalu klasifikasikan perubahan berdasarkan bukti.'],
   [/suhu|kalor|energi|usaha|gerak|gaya/i,'Suhu menunjukkan tingkat panas suatu benda, sedangkan kalor adalah energi yang berpindah karena perbedaan suhu. Gaya dapat mengubah gerak atau bentuk benda; energi dapat berubah bentuk dan berpindah dalam berbagai proses.','suhu; kalor; konduksi; konveksi; radiasi; gaya; resultan; energi','Jelaskan mengapa gagang sendok logam terasa panas saat berada dalam minuman panas dan bandingkan dengan gagang kayu.','Bedakan suhu dan kalor, identifikasi arah perpindahan energi, lalu gambarkan gaya atau perubahan energi pada peristiwa.'],
   [/sel|sistem tubuh|organ|kesehatan/i,'Sel merupakan unit struktural dan fungsional makhluk hidup. Sel sejenis membentuk jaringan, jaringan membentuk organ, dan organ bekerja dalam sistem. Setiap sistem tubuh memiliki fungsi yang saling mendukung untuk menjaga keseimbangan.','membran sel; inti; organel; jaringan; organ; sistem organ; homeostasis','Buat diagram alur makanan dari mulut hingga usus dan jelaskan fungsi organ utama dalam pencernaan.','Susun tingkat organisasi kehidupan, cocokkan struktur dengan fungsi, dan jelaskan hubungan antarorgan menggunakan diagram.'],
   [/gelombang|bunyi|cahaya/i,'Getaran yang merambat membawa energi sebagai gelombang. Frekuensi, amplitudo, panjang gelombang, dan cepat rambat menjelaskan sifat gelombang. Bunyi memerlukan medium, sedangkan cahaya dapat merambat di ruang hampa.','getaran; frekuensi; amplitudo; panjang gelombang; pemantulan; pembiasan','Amati gema di ruang kosong dan jelaskan pemantulan bunyi. Bandingkan dengan pemantulan cahaya pada cermin.','Gambar arah rambat dan medium, bedakan frekuensi dari amplitudo, lalu gunakan data pengamatan untuk menjelaskan gejala.'],
   [/listrik|magnet/i,'Gejala listrik berkaitan dengan muatan dan aliran elektron. Rangkaian seri memiliki satu jalur arus, sedangkan rangkaian paralel memiliki cabang. Magnet memiliki kutub dan dapat berinteraksi dengan bahan atau medan magnet lain.','muatan; arus; tegangan; hambatan; rangkaian seri; paralel; kutub magnet','Gambar rangkaian dua lampu seri dan paralel, lalu prediksi apa yang terjadi jika satu lampu dilepas.','Identifikasi sumber, penghantar, beban, dan sakelar. Bandingkan jalur arus dan catat hasil percobaan dengan tegangan rendah yang sesuai.'],
   [/bumi|tata surya|iklim|lingkungan|pewarisan|reproduksi/i,'Bumi merupakan bagian dari sistem tata surya yang mengalami rotasi dan revolusi. Kondisi lingkungan dipengaruhi proses alam dan aktivitas manusia. Perubahan iklim, keanekaragaman hayati, serta pewarisan sifat perlu dipahami melalui bukti dan model ilmiah.','rotasi; revolusi; orbit; atmosfer; iklim; adaptasi; gen; keberlanjutan','Gunakan data suhu atau curah hujan beberapa tahun untuk membedakan variasi cuaca harian dan kecenderungan iklim.','Baca grafik, tentukan rentang waktu, bedakan korelasi dan sebab-akibat, lalu jelaskan keterbatasan data yang digunakan.']
  ],
  4:[
   [/peta|geografis|wilayah|keragaman alam/i,'Peta menyajikan informasi permukaan bumi melalui simbol, skala, legenda, dan arah. Kondisi geografis seperti relief, iklim, dan lokasi memengaruhi persebaran penduduk serta kegiatan ekonomi.','skala; legenda; simbol; koordinat; relief; letak geografis','Bandingkan dua wilayah pada peta dan jelaskan bagaimana akses jalan atau bentuk lahan memengaruhi kegiatan penduduk.','Baca judul dan legenda, tentukan skala serta arah, lalu hubungkan pola lokasi dengan informasi sosial atau lingkungan.'],
   [/interaksi sosial|lembaga sosial|keluarga|masyarakat/i,'Interaksi sosial terjadi ketika individu atau kelompok saling memengaruhi. Kerja sama, persaingan, akomodasi, dan konflik merupakan bentuk hubungan sosial. Lembaga sosial mengatur kebutuhan bersama melalui nilai dan norma.','kontak sosial; komunikasi; kerja sama; konflik; akomodasi; lembaga sosial','Amati kegiatan warga saat kerja bakti. Identifikasi bentuk interaksi, aturan yang berlaku, dan manfaatnya bagi lingkungan.','Pisahkan pelaku, tujuan, bentuk hubungan, dan akibat. Gunakan contoh konkret untuk menjelaskan apakah interaksi memperkuat atau mengganggu keteraturan.'],
   [/ekonomi|kebutuhan|kelangkaan|perdagangan|produksi|distribusi|konsumsi/i,'Kegiatan ekonomi menjawab kebutuhan manusia melalui produksi, distribusi, dan konsumsi. Kelangkaan muncul karena sumber daya terbatas sementara kebutuhan beragam, sehingga individu perlu menentukan prioritas dan biaya peluang.','kebutuhan; kelangkaan; biaya peluang; produksi; distribusi; konsumsi; pasar','Telusuri perjalanan satu produk dari produsen hingga pembeli. Catat pelaku, biaya, dan nilai tambah pada tiap tahap.','Buat alur kegiatan ekonomi, bedakan kebutuhan dan keinginan, lalu jelaskan pilihan yang dikorbankan ketika sumber daya terbatas.'],
   [/sejarah|praaksara|kerajaan|kolonial|perjuangan|kemerdekaan/i,'Kajian sejarah menelusuri perubahan kehidupan manusia berdasarkan sumber dan bukti masa lalu. Kronologi membantu menyusun urutan peristiwa, sedangkan sebab-akibat menjelaskan faktor yang mendorong perubahan.','kronologi; periodisasi; sumber primer; sumber sekunder; sebab-akibat','Susun garis waktu peristiwa sejarah yang dipelajari dan bandingkan dua sumber untuk menemukan persamaan atau perbedaan informasi.','Periksa asal sumber, waktu penulisan, sudut pandang, dan bukti pendukung sebelum menyimpulkan makna peristiwa.'],
   [/globalisasi|perubahan sosial|dinamika penduduk|pembangunan|hubungan regional/i,'Perubahan sosial mengubah pola hubungan, nilai, dan lembaga masyarakat. Globalisasi mempercepat pertukaran informasi, barang, dan budaya. Dampaknya dapat membuka peluang sekaligus menimbulkan tantangan bagi ekonomi, identitas, dan lingkungan.','perubahan sosial; globalisasi; urbanisasi; pembangunan; interdependensi','Pilih contoh perubahan teknologi di lingkungan sekitar. Jelaskan dampak terhadap pekerjaan, komunikasi, dan kebiasaan masyarakat.','Bandingkan kondisi sebelum dan sesudah perubahan, identifikasi pihak yang terdampak, lalu nilai manfaat serta tantangannya.']
  ],
  5:[
   [/perkenalan|identitas|keluarga|sapaan/i,'Ungkapan perkenalan digunakan untuk menyampaikan nama, asal, kesukaan, dan informasi dasar. Pemilihan sapaan dan respons disesuaikan dengan situasi formal atau santai. Pola kalimat sederhana membantu percakapan berlangsung jelas.','greeting; introduction; personal information; subject pronoun; to be','Buat dialog dua orang yang baru bertemu. Sertakan sapaan, nama, asal, dan satu pertanyaan lanjutan.','Latih pelafalan, perhatikan penggunaan I, you, he, she, dan bentuk am/is/are, lalu praktikkan dialog tanpa membaca seluruh teks.'],
   [/descriptive|deskripsi|tempat|benda|orang/i,'Descriptive text menggambarkan orang, tempat, atau benda secara khusus. Teks biasanya memiliki identification untuk memperkenalkan objek dan description untuk menjelaskan ciri, penampilan, lokasi, atau sifatnya.','identification; description; adjective; simple present; noun phrase','Tulis deskripsi tempat favorit dengan menyebutkan lokasi, ciri fisik, suasana, dan alasan tempat itu menarik.','Pilih detail yang dapat diamati, gunakan kata sifat yang tepat, dan periksa kesesuaian subject-verb dalam simple present.'],
   [/rutinitas|simple present|kebiasaan|hobi/i,'Simple present digunakan untuk kebiasaan, fakta umum, dan rutinitas. Kata keterangan frekuensi seperti always, usually, sometimes, dan never membantu menjelaskan seberapa sering kegiatan dilakukan.','simple present; verb; do/does; adverb of frequency; routine','Buat jadwal harian dalam bahasa Inggris dan jelaskan tiga kebiasaan dengan frekuensi yang berbeda.','Gunakan bentuk dasar kata kerja; tambahkan -s atau -es untuk he, she, it; gunakan do/does pada pertanyaan dan negatif.'],
   [/recount|pengalaman|past|masa lalu/i,'Recount text menceritakan pengalaman atau peristiwa yang telah terjadi. Struktur umumnya orientation, events, dan reorientation. Bentuk past tense digunakan untuk menandai kejadian lampau.','orientation; events; reorientation; past tense; time connector','Ceritakan pengalaman mengikuti kegiatan sekolah dengan urutan waktu dan dua detail yang membuat peristiwa jelas.','Buat garis waktu, gunakan kata kerja bentuk lampau, dan periksa urutan kejadian serta penggunaan penanda waktu.'],
   [/procedure|instruksi|langkah/i,'Procedure text menjelaskan cara melakukan atau membuat sesuatu. Tujuan, bahan atau perlengkapan, dan langkah disusun berurutan dengan imperative verbs serta penanda urutan.','goal; materials; steps; imperative; first; next; finally','Tulis petunjuk membuat minuman sederhana dengan bahan, takaran, dan langkah yang jelas.','Pastikan satu langkah menghasilkan kondisi untuk langkah berikutnya. Gunakan kata kerja perintah dan uji apakah instruksi dapat diikuti.'],
   [/opini|pendapat|undangan|pengumuman|report|narrative/i,'Teks fungsional dan genre bahasa Inggris memiliki tujuan berbeda. Undangan mengajak penerima menghadiri kegiatan, pengumuman menyampaikan informasi penting, report mengelompokkan fakta umum, sedangkan narrative menyampaikan cerita.','purpose; audience; detail; generic structure; language feature','Buat pengumuman kegiatan kelas yang mencantumkan acara, waktu, tempat, peserta, dan kontak informasi.','Tentukan tujuan serta pembaca, pilih struktur yang sesuai, lalu cek apakah informasi inti mudah ditemukan.']
  ],
  6:[
   [/berpikir komputasional|dekomposisi|algoritma|flowchart/i,'Berpikir komputasional memecah masalah menjadi bagian kecil, menemukan pola, mengabaikan detail yang tidak relevan, dan menyusun algoritma. Flowchart menggambarkan urutan langkah serta keputusan secara visual.','dekomposisi; pengenalan pola; abstraksi; algoritma; flowchart','Rancang langkah untuk menentukan apakah suatu bilangan genap atau ganjil, lalu gambarkan alurnya dengan simbol mulai, proses, keputusan, dan selesai.','Uji algoritma dengan beberapa input, termasuk nilai batas, dan pastikan setiap cabang keputusan memiliki keluaran.'],
   [/perangkat keras|perangkat lunak|sistem komputer|sistem operasi/i,'Sistem komputer bekerja melalui hubungan perangkat keras, perangkat lunak, dan pengguna. Proses input, pemrosesan, penyimpanan, dan output menjelaskan aliran informasi dalam komputer.','hardware; software; brainware; input; process; storage; output','Petakan komponen komputer yang digunakan untuk mengetik tugas dan jelaskan fungsi tiap komponen dalam alur IPOS.','Kelompokkan komponen menurut fungsi, telusuri aliran data, dan jelaskan bagaimana sistem operasi mengelola sumber daya.'],
   [/data|representasi|pengolahan/i,'Data dapat direpresentasikan sebagai teks, angka, gambar, suara, atau simbol. Pengolahan data mencakup pengumpulan, pembersihan, pengelompokan, analisis, dan penyajian agar informasi mudah ditafsirkan.','data; informasi; tabel; grafik; kategori; validasi','Ubah hasil survei kelas menjadi tabel frekuensi dan diagram batang. Tuliskan dua kesimpulan yang benar-benar didukung data.','Periksa data kosong atau ganda, pilih visualisasi yang sesuai, beri label, dan hindari menyimpulkan sebab-akibat dari data terbatas.'],
   [/jaringan|internet|komunikasi/i,'Jaringan komputer menghubungkan perangkat untuk bertukar data. Internet merupakan jaringan global yang menggunakan protokol komunikasi. Alamat IP, router, server, dan DNS berperan dalam pengiriman serta pencarian layanan.','LAN; WAN; router; server; alamat IP; DNS; protokol','Gambarkan perjalanan permintaan saat membuka situs dari ponsel melalui Wi-Fi hingga server tujuan.','Bedakan jaringan lokal dan internet, identifikasi perangkat perantara, dan jelaskan pentingnya enkripsi saat mengirim data.'],
   [/pemrograman|percabangan|perulangan|debugging/i,'Program merupakan kumpulan instruksi yang dijalankan komputer. Variabel menyimpan nilai, percabangan memilih jalur berdasarkan kondisi, dan perulangan menjalankan instruksi berulang. Debugging mencari serta memperbaiki kesalahan.','variabel; input; output; if-else; loop; debugging; sintaks','Buat program penghitung nilai rata-rata dengan tiga input, proses penjumlahan, dan output hasil. Uji dengan nilai berbeda.','Tulis algoritma sebelum kode, uji kasus normal dan batas, baca pesan error, lalu perbaiki satu sumber masalah setiap kali.'],
   [/keamanan|privasi|jejak digital|dampak sosial/i,'Keamanan digital melindungi akun, perangkat, dan informasi. Kata sandi kuat, autentikasi berlapis, pembaruan, pengaturan privasi, serta sikap kritis terhadap tautan membantu mengurangi risiko. Jejak digital dapat bertahan lama.','privasi; autentikasi; phishing; jejak digital; enkripsi; izin aplikasi','Nilai contoh pesan yang meminta kode OTP. Identifikasi tanda mencurigakan dan tulis tindakan untuk menjaga akun.','Periksa alamat pengirim dan tujuan tautan, jangan membagikan kode rahasia, atur izin aplikasi, dan pikirkan dampak sebelum mengunggah.']
  ],
  7:[
   [/gerak dasar|kebugaran|kondisi fisik/i,'Kebugaran jasmani berkaitan dengan kemampuan tubuh melakukan aktivitas sehari-hari. Komponen seperti daya tahan, kekuatan, kelenturan, kecepatan, dan koordinasi dikembangkan melalui aktivitas teratur yang sesuai kemampuan.','daya tahan; kekuatan; kelenturan; koordinasi; pemanasan; pendinginan','Susun rangkaian aktivitas kebugaran ringan dan jelaskan komponen kebugaran yang dilatih pada setiap aktivitas.','Lakukan pemanasan, pelajari teknik, atur jeda, dan catat perkembangan kemampuan tanpa membandingkan tubuh dengan orang lain.'],
   [/permainan|bola besar|bola kecil|strategi/i,'Permainan olahraga memiliki keterampilan dasar, aturan, posisi, dan strategi. Kerja sama tim, komunikasi, pengambilan keputusan, serta sportivitas menentukan kualitas permainan selain kemampuan teknik.','passing; dribbling; shooting; posisi; strategi; sportivitas','Analisis situasi permainan 3 lawan 2 dan jelaskan pilihan mengoper, bergerak mencari ruang, atau menembak.','Latih teknik secara bertahap, pahami aturan, amati ruang dan posisi rekan, lalu evaluasi keputusan setelah permainan.'],
   [/atletik|lari|lompat|lempar/i,'Atletik mengembangkan keterampilan gerak dasar melalui nomor jalan, lari, lompat, dan lempar. Setiap nomor memiliki teknik awalan, pelaksanaan, dan akhir serta aturan keselamatan.','start; akselerasi; tolakan; pendaratan; awalan; teknik lempar','Bandingkan teknik awalan dan pendaratan pada lompat jauh dengan gerak lari cepat.','Pelajari urutan teknik, gunakan area latihan yang sesuai, dan evaluasi koordinasi gerak serta kepatuhan terhadap aturan.'],
   [/senam|ritmik|aktivitas air/i,'Senam dan aktivitas ritmik menggabungkan keseimbangan, koordinasi, kelenturan, dan kontrol gerak. Gerakan dilakukan mengikuti urutan atau irama dengan memperhatikan ruang, matras, dan kesiapan fasilitas.','keseimbangan; koordinasi; irama; kelenturan; keselamatan','Buat rangkaian gerak sederhana dengan hitungan tetap dan jelaskan bagaimana transisi antargerak dibuat halus.','Mulai dari gerakan dasar, kuasai posisi tubuh, gunakan alas atau fasilitas sesuai kebutuhan, dan hentikan jika muncul rasa tidak nyaman.'],
   [/kesehatan|gizi|keselamatan|cedera|hidup sehat/i,'Kesehatan dan keselamatan mendukung aktivitas fisik berkelanjutan. Kebersihan diri, hidrasi, pola makan seimbang, istirahat, pemanasan, dan pengenalan risiko membantu mencegah cedera.','hidrasi; gizi seimbang; kebersihan; risiko; pencegahan cedera','Buat daftar persiapan sebelum dan sesudah pelajaran olahraga serta jelaskan fungsi setiap langkah.','Kenali kondisi lingkungan dan aturan kegiatan, gunakan perlengkapan sesuai, lakukan pemanasan dan pendinginan, serta laporkan kondisi yang mengganggu aktivitas.']
  ],
  8:[
   [/garis|warna|rupa|seni rupa|gambar/i,'Seni rupa menggunakan unsur garis, bentuk, warna, tekstur, ruang, dan gelap-terang untuk membangun komposisi. Prinsip keseimbangan, kontras, irama, dan kesatuan membantu menyampaikan gagasan visual.','garis; bentuk; warna; tekstur; komposisi; kontras; keseimbangan','Buat poster bertema lingkungan dengan satu fokus visual, kontras yang jelas, dan susunan informasi yang mudah dibaca.','Buat beberapa sketsa, pilih palet dan media, atur hierarki visual, lalu evaluasi keterbacaan dan kesatuan karya.'],
   [/musik|bunyi|ritme|melodi/i,'Musik dibangun dari bunyi, irama, melodi, tempo, dinamika, dan harmoni. Unsur tersebut dapat dianalisis saat mendengarkan maupun digunakan saat mencipta pola musik sederhana.','ritme; tempo; melodi; dinamika; birama; harmoni','Buat pola ritme empat ketuk menggunakan tepukan dan jelaskan perubahan tempo atau dinamika yang kamu pilih.','Dengarkan contoh, tandai ketukan, praktikkan perlahan, lalu gabungkan pola secara konsisten.'],
   [/tari|gerak|ruang|level/i,'Tari menyampaikan gagasan melalui gerak tubuh yang diatur menurut ruang, waktu, dan tenaga. Level, arah, pola lantai, tempo, serta ekspresi membentuk karakter dan makna gerak.','ruang; waktu; tenaga; level; pola lantai; ekspresi','Susun delapan hitungan gerak dengan dua level dan perubahan arah, lalu jelaskan pesan yang ingin disampaikan.','Amati contoh gerak, catat unsur ruang-waktu-tenaga, latih transisi, dan refleksikan kesesuaian gerak dengan tema.'],
   [/prakarya|bahan|produk|kewirausahaan|desain/i,'Prakarya dimulai dari identifikasi kebutuhan, eksplorasi ide, pemilihan bahan, pembuatan, dan evaluasi produk. Fungsi, keamanan, biaya, daya tahan, dan dampak lingkungan menjadi pertimbangan desain.','kebutuhan; desain; bahan; prototipe; biaya; evaluasi produk','Rancang tempat alat tulis dari bahan yang dapat digunakan kembali. Buat sketsa, daftar bahan, perkiraan biaya, dan kriteria keberhasilan.','Bandingkan bahan, buat prototipe, uji fungsi dan kekuatan, lalu revisi desain berdasarkan hasil uji.'],
   [/teater|peran|drama/i,'Teater menggabungkan pemeranan, dialog, gerak, ekspresi, ruang, dan tata artistik untuk menyampaikan cerita kepada penonton. Konflik dan karakter membantu membangun alur pertunjukan.','tokoh; dialog; blocking; ekspresi; konflik; tata panggung','Buat adegan singkat dua tokoh dengan konflik sederhana dan penyelesaian yang dapat dipahami penonton.','Baca naskah, tentukan motivasi tokoh, atur blocking, latih artikulasi, dan beri umpan balik pada kejelasan cerita.']
  ],
  9:[
   [/ibadah|praktik|doa/i,'Pembelajaran tentang ibadah membahas makna, tujuan, tata cara, dan nilai yang terkandung di dalamnya sesuai agama serta sumber ajaran yang dipelajari. Pemahaman tidak berhenti pada hafalan, tetapi tercermin dalam sikap disiplin dan kepedulian.','ibadah; niat; tata cara; makna; disiplin; refleksi','Jelaskan nilai kedisiplinan atau kepedulian yang dipelajari dari materi ibadah dan berikan contoh penerapannya di sekolah.','Gunakan buku atau sumber ajaran yang ditetapkan guru, catat tujuan dan makna, lalu hubungkan dengan perilaku sehari-hari.'],
   [/sejarah|tokoh|teladan/i,'Kisah tokoh teladan dipelajari dengan memahami latar kehidupan, tantangan, keputusan, dan nilai yang ditunjukkan. Peristiwa perlu ditempatkan dalam konteks sejarah dan sumber yang digunakan.','keteladanan; konteks sejarah; keputusan; integritas; kepedulian','Pilih satu tokoh yang dibahas di kelas dan buat tabel berisi tantangan, tindakan, hasil, serta nilai yang dapat dipelajari.','Bedakan fakta biografis dari penilaian, gunakan sumber ajar, dan jelaskan relevansi nilai tokoh pada situasi masa kini.'],
   [/akhlak|budi pekerti|moral|jujur|tanggung jawab/i,'Akhlak dan budi pekerti membahas kualitas perilaku yang tampak dalam kejujuran, amanah, hormat, tanggung jawab, dan kepedulian. Nilai moral dinilai melalui konsistensi tindakan, bukan hanya ucapan.','jujur; amanah; tanggung jawab; empati; adab; integritas','Analisis situasi ketika menemukan barang milik orang lain. Jelaskan pilihan tindakan dan nilai yang mendasarinya.','Gunakan contoh nyata, identifikasi pihak yang terdampak, lalu rumuskan tindakan yang mencerminkan nilai ajaran.'],
   [/toleransi|moderasi|perbedaan|kepedulian sosial/i,'Toleransi berarti menghormati hak orang lain untuk menjalankan keyakinan dan kebiasaan tanpa paksaan atau penghinaan. Kepedulian sosial diwujudkan melalui bantuan, kerja sama, dan sikap adil.','toleransi; moderasi; empati; kerukunan; kepedulian sosial','Rancang kegiatan kelas yang menghormati perbedaan dan memberi kesempatan berpartisipasi secara setara.','Dengarkan sudut pandang berbeda, gunakan bahasa santun, dan tentukan bentuk kerja sama yang menghormati semua pihak.'],
   [/sumber ajaran|kitab suci|keyakinan/i,'Sumber ajaran menjadi rujukan untuk memahami keyakinan, nilai, dan pedoman hidup sesuai agama atau kepercayaan yang dipelajari. Penafsiran dilakukan dengan memperhatikan konteks dan penjelasan guru atau sumber resmi.','sumber ajaran; keyakinan; nilai; konteks; penafsiran','Pilih satu pesan dari sumber ajaran yang dibahas di kelas dan jelaskan makna serta contoh penerapannya.','Catat kutipan atau pokok ajaran dari buku yang digunakan, pahami konteksnya, dan hindari mengambil kesimpulan di luar pembahasan.']
  ],
  10:[
   [/algoritma|flowchart|berpikir komputasional/i,'Algoritma adalah urutan instruksi yang terstruktur untuk menyelesaikan masalah. Flowchart memakai simbol untuk menunjukkan proses dan keputusan. Algoritma yang baik memiliki langkah jelas, berhingga, dan dapat diuji.','algoritma; flowchart; pseudocode; dekomposisi; kondisi','Rancang algoritma peminjaman buku perpustakaan yang memeriksa ketersediaan buku dan status anggota.','Tuliskan input, proses, keputusan, dan output; uji skenario berhasil serta gagal; revisi langkah yang ambigu.'],
   [/pemrograman|program|variabel|percabangan|perulangan/i,'Pemrograman menerjemahkan algoritma ke bahasa yang dapat dijalankan komputer. Variabel menyimpan data, kondisi mengatur percabangan, dan perulangan menghindari penulisan instruksi yang sama berulang kali.','variabel; tipe data; operator; kondisi; loop; fungsi; debugging','Buat program kuis tiga pertanyaan yang menghitung skor dan menampilkan pesan berdasarkan jumlah jawaban benar.','Pisahkan input, proses, dan output; uji jawaban benar, salah, dan kosong; perbaiki kesalahan berdasarkan hasil uji.'],
   [/data|model|prediksi|kecerdasan artifisial|ai/i,'Sistem AI mempelajari pola dari data untuk menghasilkan klasifikasi, prediksi, atau keluaran lain. Kualitas hasil dipengaruhi representasi data, tujuan model, dan evaluasi. Keluaran AI tetap perlu diperiksa.','dataset; fitur; model; pelatihan; prediksi; evaluasi; bias','Bandingkan hasil klasifikasi sederhana pada dua kelompok data dan diskusikan bagaimana data tidak seimbang dapat memengaruhi hasil.','Periksa asal dan kualitas data, bandingkan keluaran dengan fakta, catat kesalahan, dan jelaskan batas kemampuan model.'],
   [/privasi|keamanan|hak cipta|bias|etika/i,'Penggunaan teknologi digital perlu memperhatikan privasi, keamanan, hak cipta, dan keadilan. Data pribadi harus dibatasi, karya orang lain perlu diakui, dan sistem otomatis dapat menghasilkan bias jika data atau desainnya tidak seimbang.','privasi; data pribadi; hak cipta; atribusi; bias; keamanan','Nilai contoh penggunaan gambar dan data dari internet untuk proyek kelas. Tentukan izin, atribusi, dan risiko privasi yang muncul.','Gunakan sumber yang jelas lisensinya, minimalkan data pribadi, periksa bias dan kesalahan, serta cantumkan sumber yang digunakan.'],
   [/proyek|prototipe|debugging/i,'Proyek digital menggabungkan identifikasi kebutuhan, perancangan, pembuatan prototipe, pengujian, dan perbaikan. Dokumentasi membantu tim memahami keputusan desain serta mengevaluasi keberhasilan produk.','kebutuhan pengguna; prototipe; iterasi; pengujian; dokumentasi','Rancang aplikasi pengingat tugas sekolah dengan fitur daftar tugas, tenggat, dan status selesai. Buat kriteria uji sederhana.','Tentukan kebutuhan, buat rancangan layar dan alur, uji dengan skenario, catat masalah, lalu revisi berdasarkan temuan.']
  ]
 };
 const specific=(topicProfiles[subject]||[]).find(item=>item[0].test(lower));
 if(specific){focus=specific[1];terms=specific[2];example=specific[3];method=specific[4];}
 if(subject===1){
  const profiles=[
   [/deskripsi/i,'Teks deskripsi melukiskan objek secara terperinci agar pembaca seolah-olah dapat mengenali objek tersebut. Informasi disusun dari gambaran umum menuju rincian bagian, dengan kata sifat, kata khusus, dan detail pancaindra.','identifikasi; deskripsi bagian; kata sifat; kata khusus; pancaindra','Deskripsikan ruang kelas dengan menyebutkan letak, bentuk, warna, suasana, dan benda yang terlihat. Pilih detail yang membantu pembaca membayangkan tempat tersebut.','Pilih objek, catat hasil pengamatan, kelompokkan detail, lalu susun paragraf dari gambaran umum ke rincian. Hindari pengulangan kata dan gunakan ejaan yang tepat.'],
   [/narasi|cerita|fiksi/i,'Teks narasi menyampaikan rangkaian peristiwa yang dialami tokoh. Cerita dibangun melalui orientasi, rangkaian peristiwa atau konflik, dan penyelesaian; unsur intrinsiknya meliputi tokoh, latar, alur, sudut pandang, dan amanat.','narator; tokoh; latar; alur; konflik; sudut pandang; amanat','Buat cerita tentang murid yang menemukan barang tertinggal. Perkenalkan tokoh dan tempat, munculkan masalah, lalu tunjukkan keputusan tokoh dan akibatnya.','Susun urutan peristiwa terlebih dahulu. Pastikan tindakan tokoh masuk akal, hubungan sebab-akibat jelas, dan penyelesaian sesuai konflik.'],
   [/prosedur/i,'Teks prosedur memberi petunjuk untuk mencapai hasil melalui langkah yang teratur. Bagian umumnya mencakup tujuan, alat atau bahan bila diperlukan, dan tahapan. Kata kerja perintah serta penanda urutan membuat instruksi mudah diikuti.','tujuan; alat dan bahan; langkah; kata imperatif; penanda urutan','Tuliskan cara meminjam buku perpustakaan: jelaskan tujuan, persyaratan, urutan tindakan, dan hal yang perlu dilakukan setelah peminjaman.','Uji petunjuk dengan meminta orang lain membacanya. Jika ada langkah yang membingungkan atau terlewat, perbaiki urutan dan pilihan katanya.'],
   [/puisi/i,'Puisi menyampaikan pengalaman, gagasan, atau perasaan melalui bahasa yang padat dan bermakna. Diksi, citraan, majas, bunyi, larik, dan bait membentuk suasana serta makna. Penafsiran perlu didukung kata atau ungkapan dalam puisi.','diksi; citraan; majas; larik; bait; rima; tema; suasana','Baca puisi bertema alam. Tandai kata yang membangun gambaran, tentukan suasana, lalu jelaskan bagaimana pilihan kata tersebut mendukung tema.','Baca puisi beberapa kali, perhatikan bunyi dan jeda, tandai ungkapan kias, kemudian tulis tafsiran dengan bukti dari larik puisi.'],
   [/berita/i,'Teks berita menyampaikan peristiwa faktual dan aktual kepada pembaca. Informasi pokok dapat diperiksa melalui unsur apa, siapa, kapan, di mana, mengapa, dan bagaimana. Judul, teras berita, isi, serta sumber perlu dinilai ketepatannya.','fakta; aktual; narasumber; 5W+1H; teras berita; verifikasi','Bandingkan dua berita tentang peristiwa yang sama. Periksa waktu, tempat, narasumber, bukti, dan apakah judul sesuai dengan isi.','Pisahkan fakta dan opini, telusuri sumber asli, cek tanggal publikasi, dan jangan menyebarkan informasi yang belum terverifikasi.'],
   [/eksplanasi/i,'Teks eksplanasi menerangkan proses terjadinya fenomena alam, sosial, atau budaya. Penjelasan biasanya diawali pengenalan fenomena, diikuti urutan proses atau hubungan sebab-akibat, dan diakhiri interpretasi bila diperlukan.','fenomena; sebab-akibat; proses; konjungsi kausalitas; kronologi','Jelaskan proses terjadinya hujan dengan urutan penguapan, kondensasi, pembentukan awan, dan presipitasi. Gunakan hubungan sebab-akibat yang tepat.','Pilih fenomena, kumpulkan informasi tepercaya, susun proses secara runtut, lalu periksa apakah setiap sebab dan akibat didukung penjelasan.'],
   [/ulasan|resensi/i,'Teks ulasan menilai suatu karya dengan menyampaikan identitas, gambaran isi, kelebihan, kekurangan, dan penilaian akhir. Pendapat harus disertai alasan atau bukti dari karya yang diulas.','identitas karya; sinopsis; evaluasi; kelebihan; kekurangan; rekomendasi','Buat ulasan buku cerita dengan menyebutkan tema, bagian yang kuat, bagian yang kurang jelas, dan alasan apakah buku itu layak direkomendasikan.','Pisahkan ringkasan isi dari penilaian. Gunakan contoh spesifik dan bahasa santun agar ulasan informatif, bukan sekadar suka atau tidak suka.'],
   [/argumentasi|persuasif|pidato|tanggapan|laporan|informasi/i,'Teks ini menyampaikan informasi atau pendapat untuk tujuan tertentu. Gagasan utama perlu didukung alasan, data, contoh, dan susunan paragraf yang koheren. Penulis harus mempertimbangkan sasaran pembaca dan keandalan sumber.','tesis; argumen; bukti; fakta; opini; kohesi; koherensi; simpulan','Tulis pendapat tentang kebiasaan membaca di sekolah. Nyatakan posisi, berikan dua alasan, sertakan contoh atau data, lalu tutup dengan simpulan yang sejalan.','Buat kerangka gagasan, cari bukti dari sumber yang dapat diperiksa, gunakan penghubung antargagasan, dan sunting agar tidak ada klaim tanpa dukungan.']
  ];
  const found=profiles.find(x=>x[0].test(lower));
  if(found){focus=found[1];terms=found[2];example=found[3];method=found[4];}
 }
 const goal=`Setelah mempelajari ${title}, murid ${gradeLabel} mampu menjelaskan konsep utama, menggunakan istilah yang tepat, menganalisis contoh, dan menerapkan pemahaman pada situasi yang relevan.`;
 const exercises=[
  `Jelaskan pengertian dan tujuan utama dari ${title}.`,
  `Sebutkan tiga istilah penting yang berkaitan dengan ${title} dan jelaskan artinya.`,
  `Analisis contoh pada bagian materi: bagian mana yang menunjukkan konsep ${title}?`,
  `Buat satu contoh baru dari lingkungan rumah, sekolah, atau masyarakat.`,
  `Tuliskan simpulan dan satu pertanyaan lanjutan tentang ${title}.`
 ];
 return `TUJUAN PEMBELAJARAN\n${goal}\n\nMATERI INTI\n${focus}\n\nISTILAH PENTING\n${terms}\n\nCONTOH PENERAPAN\n${example}\n\nCARA MEMAHAMI MATERI\n${method}\n\nFOKUS ${gradeLabel.toUpperCase()}\n${grade===7?'Bangun pemahaman dasar dan kuasai istilah utama sebelum beralih ke penerapan.':grade===8?'Hubungkan konsep dengan materi lain, bandingkan contoh, dan gunakan alasan atau bukti untuk mendukung jawaban.':'Terapkan konsep secara mandiri, evaluasi sumber dan hasil, serta integrasikan beberapa gagasan untuk menyelesaikan masalah.'}\n\nLATIHAN PEMAHAMAN\n${exercises.map((q,i)=>`${i+1}. ${q}`).join('\n')}\n\nRANGKUMAN\nBuat peta konsep khusus untuk ${title} yang memuat pengertian, unsur atau langkah, contoh, dan penerapannya. Pastikan rangkuman ini menggunakan contoh dan istilah dari bab ini, bukan menyalin rangkuman bab lain.`;
}

function renderSMP(){
 shell("smp",`<div class="book-intro"><div class="book-cover-text"><div class="book-cover-kicker">GENZIE LEARNING LIBRARY</div><div class="book-cover-title">BUKU RINGKAS PELAJARAN SMP</div><div class="book-cover-sub">KELAS VII · VIII · IX</div><p>Ringkasan materi, konsep penting, contoh, dan latihan pemahaman.</p><div class="book-cover-foot">KURIKULUM MERDEKA · FASE D</div></div><div class="book-intro-copy"><span class="eyebrow">PERPUSTAKAAN MATERI</span><h2>Belajar seperti membuka buku.</h2><p>Pilih kelas, mata pelajaran, lalu buka bab untuk membaca ringkasan, pokok penting, dan latihan pemahaman.</p><div class="notice">Acuan: Capaian Pembelajaran Fase D kelas VII–IX. Pembagian kelas di aplikasi adalah peta belajar, bukan urutan bab nasional yang wajib sama di semua sekolah. Gunakan ATP dan buku ajar sekolah sebagai penentu urutan serta kedalaman materi.</div></div></div>
 <div class="filters" id="gradeTabs">${[7,8,9].map(g=>`<button class="filter ${g===7?"active":""}" data-grade="${g}">Kelas ${g}</button>`).join("")}</div>
 <div class="result" id="gradeFocus"></div>
 <div class="book-layout"><aside class="book-sidebar"><h3>Daftar Isi</h3><div class="subject-list" id="subjectTabs"></div></aside><div class="book-content"><div class="book-toolbar"><span id="bookSubjectLabel">Pilih mata pelajaran</span><span id="chapterCount"></span></div><div id="chapterList" class="chapter-list"></div><article id="chapterReader" class="chapter-reader"><div class="reader-empty">📖<h3>Pilih bab untuk mulai membaca</h3><p>Ringkasan bab akan tampil di sini.</p></div></article><div class="btn-row"><button class="btn" id="copySummary">Salin materi mata pelajaran</button><button class="btn" id="printChapter">Cetak / Simpan PDF</button></div></div></div>
 <p class="notice">Acuan kebijakan: Permendikdasmen No. 13 Tahun 2025 dan Keputusan Kepala BSKAP No. 046/H/KR/2025 tentang Capaian Pembelajaran. Fase D mencakup kelas VII–IX; rincian pembagian per kelas dapat berbeda menurut ATP sekolah. Koding dan Kecerdasan Artifisial disediakan sebagai materi pilihan pada sekolah yang siap menyelenggarakannya; bagian ini merupakan pengantar belajar dan mengikuti modul sekolah. Gunakan buku paket dan modul guru untuk urutan serta kedalaman yang berlaku di sekolah.</p>`);
 let grade=7,subject=0,chapter=0;
 const subjectTabs=$("subjectTabs");
 subjectTabs.innerHTML=smpSubjects.map((x,i)=>`<button class="subject-tab ${i===0?"active":""}" data-subject="${i}"><span>${String(i+1).padStart(2,"0")}</span>${x[0]}</button>`).join("");
 const topicsNow=()=>subjectGradeDetails[subject][grade-7].split(";").map(x=>x.trim()).filter(Boolean);
 const renderReader=()=>{
  const topics=topicsNow();chapter=Math.max(0,Math.min(chapter,topics.length-1));
  $("gradeFocus").textContent=`KELAS ${grade} · ${gradeFocus[grade]}`;
  $("bookSubjectLabel").textContent=smpSubjects[subject][0];
  $("chapterCount").textContent=`${topics.length} bab ringkas`;
  $("chapterList").innerHTML=topics.map((t,i)=>`<button class="chapter-item ${i===chapter?"active":""}" data-chapter="${i}"><span> BAB ${String(i+1).padStart(2,"0")}</span>${esc(t)}</button>`).join("");
  document.querySelectorAll("[data-chapter]").forEach(b=>b.onclick=()=>{chapter=+b.dataset.chapter;renderReader()});
  const topic=topics[chapter];
  $("chapterReader").innerHTML=`<div class="reader-meta">GENZIE LEARNING LIBRARY　/　KELAS ${grade}　/　${esc(smpSubjects[subject][0].toUpperCase())}</div><div class="reader-page-no">BAB ${String(chapter+1).padStart(2,"0")}</div><h2>${esc(topic[0].toUpperCase()+topic.slice(1))}</h2><p class="reader-lead">${esc(chapterExplanation(subject,grade,topic,chapter))}</p><div class="reader-callout"><b>Tujuan belajar</b><p>Setelah mempelajari ${esc(topic)}, kamu diharapkan mampu menjelaskan konsep khusus bab ini, menggunakan istilah yang tepat, menganalisis contoh, dan menerapkan pemahaman sesuai konteks kelas ${grade}.</p></div><div class="reader-nav"><button class="btn" id="prevChapter" ${chapter===0?"disabled":""}>← Bab sebelumnya</button><button class="btn primary" id="nextChapter" ${chapter===topics.length-1?"disabled":""}>Bab berikutnya →</button></div>`;
  $("prevChapter").onclick=()=>{chapter--;renderReader()};
  $("nextChapter").onclick=()=>{chapter++;renderReader()};
 };
 document.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>{grade=+b.dataset.grade;chapter=0;document.querySelectorAll("[data-grade]").forEach(x=>x.classList.toggle("active",x===b));renderReader()});
 document.querySelectorAll("[data-subject]").forEach(b=>b.onclick=()=>{subject=+b.dataset.subject;chapter=0;document.querySelectorAll("[data-subject]").forEach(x=>x.classList.toggle("active",x===b));renderReader()});
 $("copySummary").onclick=()=>{const topics=topicsNow();const textOut=`${smpSubjects[subject][0]} — KELAS ${grade}\n\n`+topics.map((t,i)=>`BAB ${i+1}: ${t}\n\n${chapterExplanation(subject,grade,t,i)}`).join("\n\n--------------------\n\n");navigator.clipboard?.writeText(textOut).then(()=>alert("Materi berhasil disalin.")).catch(()=>alert(textOut))};
 $("printChapter").onclick=()=>window.print();
 renderReader();
}


function renderMiniGame(id){
 const names={"game-ttt":"Tic-Tac-Toe","game-memory":"Memory Match","game-guess":"Number Guess","game-rps":"Rock Paper Scissors","game-reaction":"Reaction Test","game-math":"Math Sprint","game-word":"Word Scramble","game-click":"Click Challenge","game-sequence":"Sequence Memory","game-typing":"Typing Challenge"};
 const title=names[id];shell(id,`<div class="notice">Mini-game berjalan lokal di browser. Tekan reset untuk memulai ronde baru.</div><div id="gameArea" class="game-area"></div><div class="btn-row"><button class="btn primary" id="restart">Mulai ulang</button></div>`);
 const area=$("gameArea");let cleanup=()=>{};function start(){cleanup();cleanup=()=>{};area.innerHTML="";
 if(id==="game-ttt"){
  let board=Array(9).fill(""),turn="X",done=false,mode="ai",busy=false;
  const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner=b=>{const line=wins.find(x=>x.every(k=>b[k]&&b[k]===b[x[0]]));return line?{mark:b[line[0]],line}:null};
  const minimax=(b,aiTurn,depth=0)=>{
   const w=winner(b);if(w)return w.mark==="O"?10-depth:depth-10;
   if(b.every(Boolean))return 0;
   let best=aiTurn?-Infinity:Infinity;
   for(let i=0;i<9;i++)if(!b[i]){b[i]=aiTurn?"O":"X";const score=minimax(b,!aiTurn,depth+1);b[i]="";best=aiTurn?Math.max(best,score):Math.min(best,score)}
   return best;
  };
  const aiMove=()=>{
   if(done||turn!=="O")return;
   busy=true;let best=-Infinity,choice=-1;
   for(let i=0;i<9;i++)if(!board[i]){board[i]="O";const score=minimax(board,false);board[i]="";if(score>best){best=score;choice=i}}
   if(choice>=0)board[choice]="O";
   finishTurn();
  };
  const finishTurn=()=>{
   const w=winner(board);if(w)done=true;else if(board.every(Boolean))done=true;
   turn=turn==="X"?"O":"X";busy=false;draw();
   const status=area.querySelector("#status");
   if(w)status.textContent=`${w.mark} menang!`;
   else if(done)status.textContent="Seri!";
   else status.textContent=mode==="ai"&&turn==="O"?"AI sedang berpikir…":`Giliran ${turn}`;
   if(mode==="ai"&&!done&&turn==="O"){busy=true;setTimeout(aiMove,280)}
  };
  const draw=()=>{
   area.innerHTML=`<div class="ttt-controls"><label for="tttMode">Mode permainan</label><select class="field" id="tttMode"><option value="ai" ${mode==="ai"?"selected":""}>Lawan AI</option><option value="friend" ${mode==="friend"?"selected":""}>2 pemain (teman)</option></select></div><p class="ttt-turn">${mode==="ai"?"Kamu (X) vs AI (O)": "Pemain X vs Pemain O"} · Giliran ${turn}</p><div class="game-board ttt-board" role="group" aria-label="Papan Tic-Tac-Toe">${board.map((v,i)=>`<button class="game-cell" data-i="${i}" aria-label="Kotak ${i+1}, ${v||"kosong"}" ${v||done||busy?"disabled":""}>${v}</button>`).join("")}</div><p id="status" aria-live="polite">${done?"Ronde selesai":mode==="ai"&&turn==="O"?"AI sedang berpikir…":`Giliran ${turn}`}</p>`;
   area.querySelector("#tttMode").onchange=e=>{mode=e.target.value;reset()};
   area.querySelectorAll("[data-i]").forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.i);if(done||busy||board[i]||(mode==="ai"&&turn==="O"))return;board[i]=turn;finishTurn()});
  };
  const reset=()=>{board=Array(9).fill("");turn="X";done=false;busy=false;draw()};
  draw();return;
 }
 if(id==="game-memory"){let vals=["A","B","C","D","E","F","A","B","C","D","E","F"].sort(()=>Math.random()-.5),open=[],matched=new Set(),locked=false;area.innerHTML=`<p>Temukan semua pasangan.</p><div class="game-board memory-board">${vals.map((v,i)=>`<button class="game-cell" data-i="${i}">?</button>`).join("")}</div><p id="status">Pasangan: 0/6</p>`;area.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{let i=+b.dataset.i;if(locked||matched.has(i)||open.includes(i))return;b.textContent=vals[i];open.push(i);if(open.length===2){locked=true;let [a,c]=open;if(vals[a]===vals[c]){matched.add(a);matched.add(c);open=[];locked=false;$("status").textContent=`Pasangan: ${matched.size/2}/6`}else setTimeout(()=>{[a,c].forEach(k=>area.querySelector(`[data-i="${k}"]`).textContent="?");open=[];locked=false},650)}});return}
 if(id==="game-guess"){let secret=1+Math.floor(Math.random()*100),tries=0;area.innerHTML=`<p>Tebak angka 1–100.</p><input class="field" id="guess" type="number" min="1" max="100"><button class="btn primary" id="go">Tebak</button><p id="status">Mulai menebak.</p>`;$("go").onclick=()=>{let n=+$("guess").value;tries++;$("status").textContent=n===secret?`Benar dalam ${tries} percobaan!`:n<secret?"Terlalu kecil.":"Terlalu besar.";};return}
 if(id==="game-rps"){area.innerHTML=`<p>Pilih gerakanmu.</p><div class="btn-row">${["Batu","Gunting","Kertas"].map(x=>`<button class="btn" data-pick="${x}">${x}</button>`).join("")}</div><p id="status"></p>`;area.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{let a=b.dataset.pick,c=["Batu","Gunting","Kertas"][Math.floor(Math.random()*3)],win=a===c?"Seri":({Batu:"Gunting",Gunting:"Kertas",Kertas:"Batu"}[a]===c?"Kamu menang":"Komputer menang");$("status").textContent=`Kamu: ${a} · Komputer: ${c} · ${win}`});return}
 if(id==="game-reaction"){let ready=false,started=0,timer;area.innerHTML=`<button class="reaction-pad" id="pad">Tekan Mulai, lalu tunggu warna berubah.</button>`;let pad=$("pad");pad.onclick=()=>{if(!ready){if(!started){$("status")?.remove();return}return}let ms=Math.round(performance.now()-started);pad.textContent=`${ms} ms`;ready=false};area.insertAdjacentHTML("beforeend",'<button class="btn primary" id="go">Mulai</button><p id="status">Jangan tekan sebelum area siap.</p>');$("go").onclick=()=>{ready=false;pad.textContent="Tunggu...";pad.classList.remove("ready");timer=setTimeout(()=>{ready=true;started=performance.now();pad.classList.add("ready");pad.textContent="TEKAN SEKARANG!"},1000+Math.random()*2500)};cleanup=()=>clearTimeout(timer);return}
 if(id==="game-math"){let score=0,n=0;const next=()=>{let a=2+Math.floor(Math.random()*20),b=2+Math.floor(Math.random()*20);n=a+b;area.innerHTML=`<h2>${a} + ${b} = ?</h2><input class="field" id="answer" type="number"><button class="btn primary" id="go">Jawab</button><p>Skor: ${score}</p>`;$("go").onclick=()=>{if(+$("answer").value===n)score++;next()}};next();return}
 if(id==="game-word"){let words=["SEKOLAH","KREATIF","KOMPUTER","SAHABAT","INDONESIA"],word=words[Math.floor(Math.random()*words.length)],scramble=word.split("").sort(()=>Math.random()-.5).join("");area.innerHTML=`<h2>${scramble}</h2><input class="field" id="answer" placeholder="Susun kata"><button class="btn primary" id="go">Periksa</button><p id="status"></p>`;$("go").onclick=()=>$("status").textContent=$("answer").value.trim().toUpperCase()===word?"Benar!":"Belum tepat, coba lagi.";return}
 if(id==="game-click"){let count=0,active=false,timer;area.innerHTML=`<h2 id="count">0</h2><button class="btn primary" id="hit">Klik secepatnya</button><button class="btn" id="go">Mulai 10 detik</button><p id="status">Siap?</p>`;$("hit").disabled=true;$("go").onclick=()=>{count=0;active=true;$("hit").disabled=false;$("status").textContent="Mulai!";timer=setTimeout(()=>{active=false;$("hit").disabled=true;$("status").textContent=`Waktu habis. Skor: ${count}`},10000)};$("hit").onclick=()=>{if(active)$("count").textContent=++count};cleanup=()=>clearTimeout(timer);return}
 if(id==="game-sequence"){let seq=Array.from({length:5},()=>1+Math.floor(Math.random()*9));area.innerHTML=`<h2>${seq.join(" · ")}</h2><p>Ingat angka selama beberapa detik.</p><input class="field" id="answer" placeholder="Ketik urutan angka"><button class="btn primary" id="go">Periksa</button><p id="status"></p>`;let shown=seq.join("");setTimeout(()=>{if($("answer"))area.querySelector("h2").textContent="•••••"},2500);$("go").onclick=()=>$("status").textContent=$("answer").value.replace(/\D/g,"")===shown?"Tepat!":"Belum tepat.";return}
 if(id==="game-typing"){let phrase="Belajar konsisten membuat kemampuan berkembang.";area.innerHTML=`<p class="result">${phrase}</p><textarea class="field" id="typed" rows="3" placeholder="Ketik kalimat di atas"></textarea><p id="status">Mulai mengetik untuk melihat akurasi.</p>`;$("typed").oninput=()=>{let v=$("typed").value,correct=0;for(let i=0;i<Math.min(v.length,phrase.length);i++)if(v[i]===phrase[i])correct++;let acc=v.length?Math.round(correct/v.length*100):0;$("status").textContent=`Akurasi karakter: ${acc}% · ${v.length}/${phrase.length}`};return}
 }
 $("restart").onclick=start;start();
}

function $(id){return document.getElementById(id)}

const protectedMenus = new Set(["prompt","paragraph","math","smp","counter","worldclock"]);
const MENU_ACCESS_KEYS = ["G53OnzYX5P", "admin12345"];
function showMenuKeyGate(menuId){
 const title = ({prompt:"AI Prompt Enhancer",paragraph:"Pendeteksi Paragraf",math:"Pemecah Soal Matematika",smp:"Ringkasan Pelajaran SMP Kelas 7–9"})[menuId];
 app.innerHTML = `<section class="tool-key-gate"><form class="tool-key-card" id="toolKeyForm"><div class="tool-icon">🔐</div><h2>Akses Menu</h2><p>Masukkan access key untuk membuka <strong>${title}</strong>.</p><input id="toolAccessKey" type="password" placeholder="Masukkan access key" autocomplete="off" required><button type="submit">BUKA MENU →</button><p class="tool-key-error" id="toolKeyError" role="alert"></p><a class="back-link" href="#/">← Kembali ke beranda</a></form></section>`;
 const form = $("toolKeyForm"), input = $("toolAccessKey"), error = $("toolKeyError");
 form.addEventListener("submit", event => {
  event.preventDefault();
  if(MENU_ACCESS_KEYS.includes(input.value.trim())){
   sessionStorage.setItem("genzie_menu_access_"+menuId,"yes");
   // Admin tetap Admin; member yang memasukkan key valid menjadi Premium.
   const currentRole = sessionStorage.getItem("genzie_current_role") || "Member";
   const newRole = currentRole === "Admin" ? "Admin" : "Premium";
   sessionStorage.setItem("genzie_current_role",newRole);
   const roleBadge = document.getElementById("genzieRoleBadge");
   if(roleBadge){
    roleBadge.textContent = "Role: " + newRole;
    roleBadge.className = "site-role-badge" + (newRole === "Admin" ? " is-admin" : " is-premium");
   }
   renderTool(menuId);
  } else {
   // Pengguna tanpa key valid tetap berstatus Member.
   if(sessionStorage.getItem("genzie_current_role") !== "Admin") sessionStorage.setItem("genzie_current_role","Member");
   error.textContent="KEY salah. Akun tetap ber-role Member. Periksa kembali lalu coba lagi.";
   input.select();
  }
 });
}

function route(){let p=location.hash.replace(/^#\/?/,"").split("?")[0];if(!p)home();else if(p==="about"){app.innerHTML=`<div class="page-head"><a class="back-link" href="#/">← Kembali</a><h1>Tentang GenZie Tools</h1><p>Toolkit digital sederhana yang dibuat dengan kode original.</p></div><section class="workspace about-card"><p><strong>GenZie Tools</strong> adalah kumpulan utilitas web yang dirancang agar tugas digital sehari-hari lebih mudah.</p><p>Tool lokal memproses data di browser. Fitur AI mengirim prompt yang kamu masukkan ke layanan Google Gemini setelah kamu memasukkan API Key. Jangan masukkan data pribadi atau rahasia.</p><p>Website ini dibuat dari nol dan tidak menyalin source code atau aset dari situs referensi.</p></section>`}else if(protectedMenus.has(p)&&sessionStorage.getItem("genzie_current_role")!=="Admin"&&sessionStorage.getItem("genzie_menu_access_"+p)!=="yes")showMenuKeyGate(p);else renderTool(p)}
// Efek gelombang saat tombol/tautan disentuh atau diklik (mouse dan layar sentuh).
document.addEventListener("pointerdown",e=>{
 const target=e.target.closest("button,a,[role=button],.tool-card");
 if(!target || target.disabled) return;
 const rect=target.getBoundingClientRect();
 const wave=document.createElement("span");
 wave.className="ripple-wave";
 wave.style.left=(e.clientX-rect.left)+"px";
 wave.style.top=(e.clientY-rect.top)+"px";
 const diameter=Math.max(rect.width,rect.height)*2.2;
 wave.style.width=wave.style.height=diameter+"px";
 target.classList.add("ripple-host");
 target.appendChild(wave);
 wave.addEventListener("animationend",()=>wave.remove(),{once:true});
});
window.addEventListener("hashchange",route);
document.getElementById("themeToggle").onclick=()=>document.body.classList.toggle("light");
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();location.hash="/";setTimeout(()=>$("searchInput")?.focus(),50)}});
document.getElementById("year").textContent=new Date().getFullYear();
route();

