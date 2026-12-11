# BOLALERR — Football Motion

Animasi recap bola bergaya karikatur (kepala besar, badan kecil) menggunakan Remotion.

## Recap yang sedang dibuat
Arsenal 2–4 Real Madrid — enam momen gol di babak pertama. Data gol, pencetak gol, assist, dan dialog komentator berada di `public/commentary-id.txt`.

## Jalankan di MacBook
Pastikan Node.js versi LTS sudah terpasang, lalu buka Terminal di folder repository:

```bash
npm install
npm run dev
```

Remotion Studio akan menampilkan preview komposisi. Untuk render MP4 Full HD:

```bash
npm run render
```

Hasil render disimpan sebagai `out/bolalerr-recap.mp4`.

## Audio komentator
Naskah dua karakter sudah disiapkan di `public/commentary-id.txt`. File audio belum tersedia karena kuota text-to-speech akun HeyGen Free habis saat proses generasi. Setelah audio dibuat, letakkan file audio di folder `public/audio/`, lalu integrasikan ke timeline Remotion. Jangan menganggap video final sudah memiliki voice-over sebelum file audio benar-benar ditambahkan.

## Catatan produksi
- Video: 1920×1080, 30 fps.
- Visual: animasi vektor orisinal, karakter karikatur, papan skor, assist, dan punchline.
- Gunakan musik dan efek suara yang lisensinya mengizinkan publikasi YouTube.
- Periksa kembali data pertandingan dan hak penggunaan nama/logo/rekaman sebelum publikasi.
