# Portofolio Kadek Adika Ananda Aryana

    npm install
    npm run dev      # lihat di laptop
    npm run build    # hasil siap deploy ada di folder dist

## Aset

Semua gambar ada di `public`. Background, mockup, dan foto dari website lama sudah terpasang dalam format webp supaya cepat dibuka.
Untuk mengganti gambar, timpa filenya dengan nama yang sama. Kalau formatnya berbeda, hapus file webp yang lama.

Yang belum ada: `certificates/nuva-cert`, `certificates/forbisda-pitching-cert`, `documentation/pkm-1`, `documentation/bmc-1`.

## Robot Spline

Robotnya `public/scene-robot.splinecode`. Untuk mengganti, timpa file itu dengan nama yang sama.
Lama tampilnya diatur lewat `HOLD` di `src/components/RobotIntro.jsx`.
Folder `public/spline` adalah file pendukung pemutarnya, jangan dihapus.

## Mengubah isi

Semua teks, project, prestasi, skill, dan foto galeri ada di `src/data/site.js`. Jawaban asisten mengikuti file yang sama.
Repo GitHub diambil otomatis dari akun `adikaananda`. Hanya repo di daftar `repos` (`src/data/site.js`) yang tampil. Repo baru tidak muncul sampai kamu menambahkannya ke situ.

## CV

Ganti `public/profile/Kadek-Adika-Ananda-Aryana.pdf`, nama file tetap sama.

## Deploy

Di Vercel atau Netlify: hubungkan repo, pilih Vite, lalu Deploy. Perintah build `npm run build`, folder hasil `dist`.
Untuk hosting lain: `SITE_URL=https://domainmu.com npm run build`, lalu unggah isi `dist`.
