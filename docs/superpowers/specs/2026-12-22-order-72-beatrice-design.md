# Order 72: Beatrice Florensia Layen (Template 12)

## Tujuan
Portofolio perawat (lulusan Profesi Ners) untuk perekrut rumah sakit/klinik. Permintaan: Template 12, Indonesia + Inggris,
tombol Unduh CV, gaya "Modern", LinkedIn ditampilkan.

## Keputusan desain
- Kerangka Template 12 (slide gelap, Anton + Manrope). **Palet bawaan template dipertahankan** (hitam hangat, krem, taupe)
  karena klien hanya menulis "Modern", bukan warna.
- Komponen diambil dari Order 70 (kartu dengan 0 sampai 3 foto, sub-peran, pendidikan dua kartu); bagian Prestasi diganti
  **Sertifikasi** (CV memuat 5 sertifikasi tetapi tidak ada gambar sertifikatnya; dua foto pelatihan BLS dan BTCLS dipakai).
- Tombol "Unduh PDF" (cetak halaman) diganti **Unduh CV**: berkas `public/CV_Beatrice_Florensia_Layen.pdf` = CV klien apa adanya
  (tidak memuat alamat rumah).
- Foto profil: `Persiapan untuk foto profesi ners.jpg` (latar jingga, seragam scrub), latar dipotong (rembg birefnet-portrait),
  dipotong dari pinggang ke atas. **Tidak dikirim ke Gemini** (sudah tajam dan terang).
- Kontak: WhatsApp, Gmail, LinkedIn (tautan dibersihkan dari parameter `utm_*`).
- Organisasi (HIMA, koordinator divisi kemahasiswaan 2022 - 2023): CV tidak memuat uraian tugas, jadi kartu tanpa daftar tugas dan tanpa foto.
- Tidak ada kartu "Bahasa" (CV tidak memuat bahasa) dan tidak ada IPK (tidak ada di CV).

## Pemetaan foto
| Slot | Berkas sumber |
|---|---|
| RSJD Atma Husada (jiwa) | PKL di rsjd atma Husada stase jiwa |
| Maternitas | Membantu menolong persalinan stase maternitas |
| Puskesmas Segiri | Kunjungan keluarga stase gerontik dan keluarga; Memberikan edukasi tentang DM di puskesmas segiri; Kunjungan keluarga |
| RSUD Abdoel Wahab | Stase anak profesi ners; Dinas di ruang kemo stase kmb; Stase anak memberikan edukasi (kejang) |
| RSUD Kanujoso | Dinas di ruang operasi stase kmb; pkl di RSUD kanujoso stase KMB di ruang ICU; Praktek stase KMB membersihkan luka pasien DM |
| Sertifikasi | Pelatihan BLS; Pelatihan BTCLS |

## Teks buatan pembuat situs
Judul bagian, label antarmuka, pemecahan kalimat CV menjadi poin-poin, dan seluruh versi Inggris. Isi tugas diturunkan dari CV.

## Perbedaan CV dan berkas
1. Dua foto ruang kemoterapi (`Praktek stase KMB profesi ners di ruang kemoterapi.png`, `Stase KMB di ruang kemoterapi.png`) memiliki
   lambang bintang Gemini di sudut kanan bawah: gambar buatan/ubahan AI. **Tidak dipasang** (bukan dokumentasi asli).
2. Tanggal EXIF foto PKL (RSJD Atma Husada: Feb 2023; RSUD Kanujoso anak: Des 2022; rumah singgah kanker: Jan 2023; perawatan luka DM: Apr 2023)
   lebih awal dari tahun di CV (2024 - 2025). Tampaknya praktik masa S1; tahun di situs mengikuti CV.
3. "PKL di RSUD Kanujoso stase anak" tidak cocok dengan CV (Kanujoso hanya stase Medikal Bedah): tidak dipasang.
4. "PKL di rumah singgah kanker" tidak ada di CV: tidak dipasang.
5. Foto ruang kemoterapi, ruang operasi, ICU: rumah sakitnya tidak tertulis di nama berkas. Dipasangkan ke RSUD Abdoel Wahab (kemoterapi, anak)
   dan RSUD Kanujoso (operasi, ICU, perawatan luka KMB) menurut stasenya; perlu konfirmasi klien.
6. Foto "Terapi aktivitas kelompok stase gerontik" (puskesmas) tidak dipasang karena CV menyebut TAK pada stase jiwa; foto jiwa hanya satu.
7. Pasien dan keluarga pasien tampak jelas di banyak foto (wajah, perawatan luka): perlu izin; belum diburamkan.
8. Foto yang tidak dipakai: Kunjungan keluarga stase gerontik, Edukasi senam kaki, Kunjungan rutin (2), Pengkajian pasien kemoterapi, Stase anak
   terapi bermain (wajah anak-anak), Stase gerontik di pkm segiri, Stase KMB merawat luka pasien DM, dua foto TAK, dan foto di koridor.

## Revisi 1 (22 Des 2026), dari jawaban klien
- **Foto pasien diburamkan** (wajah pasien dan keluarga pasien di foto Puskesmas Segiri, ruang rawat, perawatan luka, dan bayi baru lahir).
  Foto anak di stase anak sudah berpiksel dari sumbernya. Perawat dan mahasiswa tidak diburamkan.
- Klien: ruang kemoterapi = Kencana Ungu RSUD Abdoel Wahab Sjahranie; foto berseragam putih = ICU RSUD Kanujoso saat PKL S1;
  perawatan luka = PKL dari kampus ITKES WHS. Penempatan foto tidak berubah.
- Folder `sertifikat` (11 berkas) dipasang sebagai **galeri sertifikat** (8 gambar: kompetensi Ners, STR, Hiperkes, BTCLS, EKG,
  perawatan luka, BLS/ACLS, PKL Kanujoso). 3 lampiran (kurikulum Hiperkes, materi perawatan luka, materi BLS) tidak dipasang.
- Diburamkan di sertifikat: nomor sertifikat dan registrasi, tanggal lahir, NIK/NIP, NIM, kode QR, NIP pejabat penandatangan.
- Periode PKL Kanujoso diisi dari sertifikat: 2 Januari - 3 Februari 2024 (CV: 2024).
- Tiga dokumen baru tidak ada di CV (kompetensi Ners, STR, sertifikat PKL) dan dipasang sebagai kartu galeri.

## Perbedaan baru (sertifikat vs CV)
1. Sertifikat Hiperkes dan perawatan luka menulis nama "Ns. Beatrice Florensia Layen, S.Kep" / "Beatrice Florensia Layen, S.Kep"; CV tanpa gelar.
2. Sertifikat perawatan luka (WOCARE, Des 2022) tidak menyebut "CWCCA" seperti di CV; judulnya mengikuti sertifikat.
3. Hiperkes: Makassar, 10 - 14 November 2025 (CV hanya "2025").
