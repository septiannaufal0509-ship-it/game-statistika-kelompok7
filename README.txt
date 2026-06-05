GAME MAKAN SERABI STATISTIKA - VERSI KARAKTER MANUSIA
======================================================

Isi folder:
1. index.html  -> file utama game
2. style.css   -> tampilan game ala Scratch + karakter manusia duduk
3. app.js      -> logika game, timer, nyawa, soal acak, animasi makan/tersedak
4. README.txt  -> penjelasan fitur

Cara menjalankan:
- Buka file index.html di browser Chrome/Edge/Firefox.
- Klik tombol "Mulai".

Fitur:
- Game makan serabi.
- Karakter manusia duduk di meja.
- Saat jawaban benar, tangan kanan bergerak mengambil serabi.
- Serabi kecil terbang ke arah mulut.
- Saat jawaban salah, karakter tersedak dan area karakter goyang.
- Soal Statistika.
- Bank soal 30 soal.
- Soal tampil acak.
- Ada 4 serabi sebagai pilihan jawaban.
- Pemain menang kalau benar 5 soal.
- Nyawa cuma 1.
- Kalau jawaban salah, langsung game over.
- Waktu 2 menit.
- Kalau waktu habis, game over.
- Hati, score, dan progress berada sejajar di kiri atas.

Cara edit soal:
- Buka app.js.
- Cari bagian QUESTION_BANK.
- Ubah q untuk pertanyaan.
- Ubah options untuk 4 pilihan.
- Ubah answer dengan index jawaban benar:
  0 = pilihan A
  1 = pilihan B
  2 = pilihan C
  3 = pilihan D


UPDATE 1 - 5 SERABI BERKURANG
=============================
- Piring sekarang berisi 5 serabi kecil.
- Setiap jawaban benar, 1 serabi di piring hilang/berkurang.
- Serabi terbang tetap diarahkan ke mulut karakter.
- Saat benar 5, piring kosong dan game menang.
