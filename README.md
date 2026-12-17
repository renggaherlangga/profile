# Portofolio Rengga Herlangga

Website portofolio satu halaman, dibuat dengan Angular 21. Tersedia dalam bahasa Inggris (bahasa awal) dan Indonesia.

## Menjalankan

```
npm start        # buka http://localhost:4200
npm test         # unit test
npm run build    # hasil siap unggah di dist/portofolio-rengga/browser
```

Kalau `npm install` gagal dengan pesan `Cannot read properties of null (reading 'edgesOut')`,
pakai npm versi 11, misalnya dari Node 24. Versi 10.9.2 gagal memasang paket proyek ini.

## Mengubah isi

Semua teks ada di `src/app/content.ts`.

- `profile`: foto (`public/rengga.jpg`), email, WhatsApp, GitHub, LinkedIn, dan file CV. Tautan yang masih `null` tidak ditampilkan.
- `cases`: studi kasus. Urutannya mengikuti urutan di file.
- `images`: gambar overview studi kasus, dari folder `public/proyek/`. Lebih dari satu gambar
  otomatis menjadi slider. Yang sekarang masih ilustrasi; ganti nama filenya dengan gambar Anda.

## Sebelum dipublikasikan

- Isi tautan GitHub dan LinkedIn, atau biarkan `null` supaya tidak tampil.
- Kalau mengganti PDF CV di `public/`, pakai versi tanpa nomor telepon.
