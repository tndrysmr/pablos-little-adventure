# Pablo's Little Adventure

*Our Pekanbaru Days ♡ — December 11–13, 2026*

A small personal website: welcome page with countdown, travel wallet, pre-arrival questionnaire, 3-day itinerary, a quest checklist, and a letter. Supervised by Pablo.

Stack: React + Vite + TypeScript + Tailwind CSS v4 + Lucide icons. No backend, no database, no login.

---

## 1. Jalankan di laptop

Butuh Node.js 20 ke atas.

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build ada di folder dist/
npm run preview    # cek hasil build
```

## 2. Yang perlu diisi (semua tanpa menyentuh kode komponen)

| Apa | File | Catatan |
|---|---|---|
| Link tiket pesawat & voucher hotel | `src/data/config.ts` → `documents` | Kosong = tampil "Coming soon" |
| Detail tiket/hotel (maskapai, jam, nama hotel) | `src/data/config.ts` → `details` | Jangan isi kode booking / PNR |
| Tempat kirim jawaban kuesioner | `src/data/config.ts` → `questionnaire` | Minimal isi satu opsi |
| Nama dia (sapaan surat) | `src/data/config.ts` → `people.her` | Kosong = "Hey you," |
| Isi surat | `src/data/config.ts` → `message.paragraphs` | Draf, silakan ditulis ulang |
| Itinerary | `src/data/itinerary.ts` | Ganti semua bagian `[...]` |
| Daftar quest & badge | `src/data/quests.ts` | |
| Pilihan jawaban kuesioner | `src/data/questionnaire.ts` | |

## 3. Tiket & voucher (privasi)

Website ini bisa dibuka siapa saja yang punya link-nya. Karena itu:

1. **Jangan** taruh PDF tiket/voucher di folder project (termasuk `public/`). File di sana ikut ter-publish.
2. Upload PDF ke Google Drive → **Share** → General access: **Restricted** → tambahkan email dia saja.
3. Copy link (`https://drive.google.com/file/d/.../view`) ke `openUrl`.
4. `downloadUrl` boleh dikosongkan — link download Google Drive dibuat otomatis.

Dengan setting "Restricted", orang lain yang membuka website tetap tidak bisa membuka file-nya.

## 4. Sambungkan kuesioner

Kuesioner berjalan di website, lalu jawabannya dikirim lewat salah satu (atau beberapa) jalur di `config.questionnaire`. Website tidak pernah menampilkan "berhasil terkirim" palsu — dia tetap harus menekan Submit/Send di Google Form atau WhatsApp.

### Opsi A — Google Form dengan jawaban terisi otomatis (disarankan)

Jawaban masuk ke Google Form/Sheets Anda.

1. Buat Google Form dengan 4 pertanyaan:
   - Mood → *Multiple choice*, opsinya **persis** sama dengan `moodQuestion` di `src/data/questionnaire.ts`
   - Food → *Multiple choice*, opsinya persis sama dengan `foodQuestion`
   - Three things → *Checkboxes*, opsinya persis sama dengan `activitiesQuestion`
   - Anything else → *Paragraph*
2. Menu ⋮ → **Get pre-filled link** → isi semua pertanyaan sembarang → **Get link** → copy.
3. Dari link itu ambil:
   - bagian sebelum `?` → `viewUrl` (contoh: `https://docs.google.com/forms/d/e/XXXX/viewform`)
   - setiap `entry.123456789` → masukkan ke `entries.mood`, `food`, `activities`, `extra` sesuai urutan pertanyaan.

### Opsi B — WhatsApp

Isi `whatsappNumber` dengan format internasional tanpa `+`, contoh `6281234567890`. Jawaban terkirim sebagai chat yang sudah terisi.

### Opsi C — Form lain (Tally, dll.)

Isi `externalFormUrl`. Website menampilkan tombol "Open the form" + "Copy my answers".
Untuk menampilkan form langsung di halaman, isi juga `embedUrl` (link embed Tally, atau link Google Form ditambah `?embedded=true`).

## 5. Deploy (GitHub Pages)

Website ini terbit otomatis lewat GitHub Pages setiap ada push ke branch `main`
(lihat `.github/workflows/deploy.yml`).

Setup sekali saja:
1. Repo GitHub → **Settings → Pages** → *Build and deployment* → Source: **GitHub Actions**.
2. Push ke `main`. Progres build bisa dilihat di tab **Actions**.
3. Link website: `https://<username>.github.io/<nama-repo>/`

Catatan: di akun GitHub gratis, Pages hanya untuk repo **public**, jadi seluruh isi
project (termasuk teks surat di `config.ts`) bisa dibaca orang yang membuka repo.

Alternatif: Vercel (Add New → Project → import repo → Deploy). Setting Vite terdeteksi otomatis.

## 6. Catatan teknis

- Progress quest dan draf kuesioner disimpan di `localStorage` HP dia (tidak sinkron antar perangkat).
- Countdown memakai waktu Pekanbaru (WIB). Sebelum trip: hitung mundur. Saat trip: "Day X of 3". Setelah trip: status "Mission complete" (tidak pernah negatif).
- Tab itinerary otomatis membuka hari yang sedang berjalan saat trip.
- Animasi otomatis dimatikan untuk perangkat dengan setting *reduce motion*.
- Halaman diberi `noindex` supaya tidak muncul di Google.
