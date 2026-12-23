// Data klien: Beatrice Florensia Layen. Sumber: CV Beatrice Florensia Layen.pdf dan folder Dokumentasi Beatrice.
// Terjemahan Inggris dan judul antarmuka dibuat oleh pembuat situs dari isi CV.
export type L = { id: string; en: string }
const l = (id: string, en: string): L => ({ id, en })

export const profile = {
  name: 'Beatrice Florensia Layen',
  short: 'Beatrice F.L.',
  degree: l('Perawat | Profesi Ners', 'Nurse | Ners Professional Program'),
  affiliation: l('Perawat lulusan Profesi Ners, ITKES Wiyata Husada Samarinda', 'Nurse, graduate of the Ners Professional Program, ITKES Wiyata Husada Samarinda'),
  year: '2026',
  email: 'bflorensialayen@gmail.com',
  phone: '+62 822-5485-2584',
  phoneLink: '6282254852584',
  linkedin: 'https://www.linkedin.com/in/beatrice-florensia-layen-69511044a',
  pdfFile: '/Portofolio_Beatrice_Florensia_Layen',
  cv: '/CV_Beatrice_Florensia_Layen.pdf',
  city: 'Kutai Kartanegara, Kalimantan Timur',
  potret: 'profile.png' as string | null,
  potret2: 'profile.png' as string | null,
}

export const ui = {
  nav: [
    ['beranda', l('Beranda', 'Home')],
    ['kemampuan', l('Kemampuan', 'Skills')],
    ['pendidikan', l('Pendidikan', 'Education')],
    ['pengalaman', l('Pengalaman', 'Experience')],
    ['organisasi', l('Organisasi', 'Organization')],
    ['sertifikasi', l('Sertifikasi', 'Certification')],
    ['kontak', l('Kontak', 'Contact')],
  ] as [string, L][],
  cover: l('PORTOFOLIO', 'PORTFOLIO'),
  coverLabel: l('Portofolio', 'Portfolio'),
  start: l('Mulai di sini', 'Start here'),
  skillsTitle: l('KEMAMPUAN SAYA :', 'MY CAPABILITIES :'),
  summary: l('Profil Singkat :', 'Short Profile :'),
  soft: l('Soft Skill :', 'Soft Skills :'),
  hard: l('Hard Skill :', 'Hard Skills :'),
  langs: l('Bahasa :', 'Languages :'),
  eduTitle: l('PENDIDIKAN', 'EDUCATION'),
  eduRange: l('2020 – 2025', '2020 – 2025'),
  expTitle: l('PENGALAMAN', 'EXPERIENCE'),
  orgTitle: l('ORGANISASI', 'ORGANIZATION'),
  certTitle: l('SERTIFIKASI', 'CERTIFICATION'),
  contrib: l('Kegiatan Yang Saya Lakukan :', 'What I Did :'),
  certContrib: l('Sertifikasi & Pelatihan :', 'Certifications & Training :'),
  orgLabel: l('Pengalaman Organisasi :', 'Organization Experience :'),
  expLabel: l('Pengalaman Praktik :', 'Clinical Practice :'),
  certLabel: l('Sertifikasi & Pelatihan :', 'Certifications & Training :'),
  contactTitle: l('Hubungi Saya :', 'Contact Me :'),
  thanks: l('TERIMA KASIH', 'THANK YOU'),
  thanksNote: l('Terima kasih sudah meluangkan waktu melihat portofolio ini.', 'Thank you for taking the time to view this portfolio.'),
  pdf: l('Unduh PDF', 'Download PDF'),
  cv: l('Unduh CV', 'Download CV'),
  gpa: l('IPK', 'GPA'),
  roleIcon: l('Ikon instansi', 'Organization icon'),
}

export const summary = l(
  'Perawat lulusan Profesi Ners dari Institut Teknologi Kesehatan dengan pengalaman praktik klinis di berbagai fasilitas pelayanan kesehatan, meliputi rumah sakit, klinik, dan puskesmas. Memiliki kompetensi dalam pelaksanaan asuhan keperawatan, pengkajian dan pemantauan kondisi pasien, penanganan kegawatdaruratan, perawatan luka, serta edukasi kesehatan. Berkomitmen memberikan pelayanan keperawatan yang profesional dan berorientasi pada pasien.',
  'Nurse who graduated from the Ners Professional Program of an Institute of Health Technology, with clinical practice experience in various health care facilities, including hospitals, clinics, and community health centers. Competent in nursing care, patient assessment and monitoring, emergency management, wound care, and health education. Committed to professional, patient-oriented nursing care.',
)

export const soft = [
  l('Komunikasi Efektif', 'Effective Communication'),
  l('Kerja Sama Tim Multidisiplin', 'Multidisciplinary Teamwork'),
  l('Manajemen Waktu', 'Time Management'),
  l('Disiplin', 'Discipline'),
  l('Adaptasi Cepat', 'Quick Adaptation'),
  l('Bertanggung Jawab', 'Responsible'),
]

export const hard = [
  l('Asuhan Keperawatan', 'Nursing Care'),
  l('Pengkajian Pasien', 'Patient Assessment'),
  l('Pemeriksaan Tanda-Tanda Vital (TTV)', 'Vital Signs Examination'),
  l('Monitoring Kondisi Pasien', 'Patient Condition Monitoring'),
  l('Pemasangan Infus', 'IV Insertion'),
  l('Perawatan Luka', 'Wound Care'),
  l('Pemberian Terapi', 'Therapy Administration'),
  l('Bantuan Hidup Dasar (BLS)', 'Basic Life Support (BLS)'),
  l('Penanganan Kegawatdaruratan', 'Emergency Management'),
  l('Perekaman EKG', 'ECG Recording'),
  l('Komunikasi Terapeutik', 'Therapeutic Communication'),
  l('Edukasi Kesehatan', 'Health Education'),
  l('Dokumentasi Keperawatan', 'Nursing Documentation'),
  l('Higiene Perusahaan, Kesehatan dan Keselamatan Kerja (K3)', 'Industrial Hygiene, Occupational Health and Safety (OHS)'),
  l('Pencegahan dan Pengendalian Infeksi (PPI)', 'Infection Prevention and Control (IPC)'),
]

export const languages: L[] = []

export const education: { title: L; campus: string; period: string; gpa?: string }[] = [
  {
    title: l('PENDIDIKAN PROFESI NERS (NS)', 'NERS PROFESSIONAL PROGRAM (NS)'),
    campus: 'Institut Teknologi Kesehatan dan Sains Wiyata Husada Samarinda',
    period: '2024 | 2025',
  },
  {
    title: l('S1 ILMU KEPERAWATAN', 'BACHELOR OF NURSING'),
    campus: 'Institut Teknologi Kesehatan dan Sains Wiyata Husada Samarinda',
    period: '2020 | 2024',
  },
]

export type Sub = { role: L; points: L[] }
export type Item = {
  tag?: L
  role: L
  org: string
  meta: string
  points: L[]
  subs?: Sub[]
  photos: string[]
}

const ners = l('Praktik Klinik Profesi Ners', 'Ners Professional Clinical Practice')

export const experience: Item[] = [
  {
    tag: ners,
    role: l('Stase Keperawatan Jiwa', 'Mental Health Nursing Rotation'),
    org: 'RSJD Atma Husada Mahakam Samarinda',
    meta: '2025',
    points: [
      l('Melaksanakan pengkajian status mental dan asuhan keperawatan jiwa yang komprehensif.', 'Carried out mental status assessments and comprehensive mental health nursing care.'),
      l('Melakukan komunikasi terapeutik serta terapi aktivitas kelompok (TAK) bagi pasien.', 'Used therapeutic communication and group activity therapy (TAK) with patients.'),
      l('Memberikan edukasi kepatuhan minum obat bagi pasien dan keluarga.', 'Gave medication adherence education to patients and families.'),
    ],
    photos: ['jiwa-1'],
  },
  {
    tag: ners,
    role: l('Stase Keperawatan Maternitas', 'Maternity Nursing Rotation'),
    org: 'RSIA Jimmy Medika Borneo, Klinik Umum & Bersalin Kusuma, dan Klinik Kartika Jaya Samarinda',
    meta: '2025',
    points: [
      l('Melaksanakan asuhan keperawatan maternitas: pemeriksaan antenatal (ANC) dan pendampingan persalinan.', 'Provided maternity nursing care: antenatal examinations (ANC) and labor assistance.'),
      l('Memantau dan merawat ibu pada masa nifas (post-partum) serta merawat bayi baru lahir.', 'Monitored and cared for mothers in the post-partum period and cared for newborns.'),
      l('Memberikan edukasi kesehatan ibu dan anak.', 'Gave maternal and child health education.'),
    ],
    photos: ['mat-1'],
  },
  {
    tag: ners,
    role: l('Stase Keperawatan Komunitas dan Keluarga', 'Community and Family Nursing Rotation'),
    org: 'Puskesmas Segiri Kota Samarinda',
    meta: '2025',
    points: [
      l('Melaksanakan pengkajian kesehatan keluarga dan masyarakat serta memberikan asuhan keperawatan komunitas.', 'Assessed family and community health and provided community nursing care.'),
      l('Memberikan penyuluhan dan edukasi kesehatan terkait pencegahan penyakit serta perawatan mandiri.', 'Gave health counseling and education on disease prevention and self-care.'),
      l('Mencatat dokumentasi pelayanan puskesmas.', 'Recorded health center service documentation.'),
    ],
    photos: ['pkm-1', 'pkm-2', 'pkm-3'],
  },
  {
    tag: ners,
    role: l('Stase Manajemen, Keperawatan Dasar, Anak, Medikal Bedah, dan Gawat Darurat', 'Management, Fundamental, Pediatric, Medical-Surgical, and Emergency Rotations'),
    org: 'RSUD Abdoel Wahab Sjahranie Samarinda',
    meta: '2024',
    points: [
      l('Melakukan pengkajian pasien secara menyeluruh, pemeriksaan tanda-tanda vital (TTV), dan pemantauan perubahan kondisi klinis pasien di unit Keperawatan Dasar, Anak, Medikal Bedah, serta IGD.', 'Performed comprehensive patient assessments, vital signs checks, and monitoring of clinical changes in the Fundamental, Pediatric, Medical-Surgical, and Emergency units.'),
      l('Memberikan tindakan keperawatan dasar dan lanjutan sesuai SOP rumah sakit: CPR/RJP, pemasangan infus, perekaman EKG, dan perawatan luka.', 'Gave basic and advanced nursing interventions per hospital SOP: CPR, IV insertion, ECG recording, and wound care.'),
      l('Menerapkan tata kelola Manajemen Keperawatan ruangan.', 'Applied ward nursing management governance.'),
      l('Memberikan edukasi kesehatan kepada pasien dan keluarga terkait penyakit, obat, dan perawatan mandiri.', 'Gave health education to patients and families about illness, medication, and self-care.'),
    ],
    photos: ['aws-1', 'aws-2', 'aws-3'],
  },
  {
    tag: l('Praktik Kerja Lapangan', 'Field Practice'),
    role: l('Stase Keperawatan Medikal Bedah', 'Medical-Surgical Nursing Rotation'),
    org: 'RSUD Dr. Kanujoso Djatiwibowo Balikpapan',
    meta: '2 Jan – 3 Feb 2024',
    points: [
      l('Melaksanakan pengkajian klinis dan pemantauan tanda-tanda vital.', 'Carried out clinical assessments and vital signs monitoring.'),
      l('Merawat pasien pra dan pasca bedah, termasuk perawatan luka, serta memberikan terapi medis sesuai SOP.', 'Cared for pre- and post-operative patients, including wound care, and gave medical therapy per SOP.'),
      l('Memberikan edukasi pasien dan keluarga serta menyusun dokumentasi asuhan keperawatan medikal bedah.', 'Educated patients and families and prepared medical-surgical nursing care documentation.'),
    ],
    photos: ['kan-1', 'kan-2', 'kan-3'],
  },
]

export const organization: Item[] = [
  {
    tag: l('Koordinator Divisi', 'Division Coordinator'),
    role: l('Divisi Kemahasiswaan', 'Student Affairs Division'),
    org: 'Himpunan Mahasiswa Keperawatan ITKES Wiyata Husada Samarinda',
    meta: '2022 – 2023',
    points: [],
    photos: [],
  },
]

export const certifications: Item[] = [
  {
    role: l('Sertifikasi & Pelatihan', 'Certifications & Training'),
    org: 'Kegawatdaruratan, EKG, perawatan luka, dan K3',
    meta: '2022 – 2025',
    points: [
      l('Pelatihan Hiperkes Paramedis: Sertifikasi Higiene Perusahaan, Kesehatan dan Keselamatan Kerja (2025).', 'Paramedic Hiperkes Training: Industrial Hygiene, Occupational Health and Safety Certification (2025).'),
      l('Basic Trauma Cardiac Life Support (BTCLS): Pelatihan Penanganan Kegawatdaruratan Trauma & Kardiovaskular (2024).', 'Basic Trauma Cardiac Life Support (BTCLS): Trauma & Cardiovascular Emergency Management Training (2024).'),
      l('Seminar Elektrokardiogram (EKG) Dasar: Pelatihan Interpretasi & Pemasangan EKG (2024).', 'Basic Electrocardiogram (ECG) Seminar: ECG Interpretation & Placement Training (2024).'),
      l('Basic Life Support (BLS): Pelatihan Bantuan Hidup Dasar (2023).', 'Basic Life Support (BLS): Basic Life Support Training (2023).'),
      l('Certified Wound Care Clinician Associate Program (CWCCA): Sertifikasi Perawatan Luka Modern (2022).', 'Certified Wound Care Clinician Associate Program (CWCCA): Modern Wound Care Certification (2022).'),
    ],
    photos: ['sert-1', 'sert-2'],
  },
]

export type Cert = { title: L; by: string; year: string; img: string }

// Gambar dari folder "sertifikat" klien. Nomor sertifikat, tanggal lahir, NIK/NIM, dan kode QR diburamkan.
export const certificates: Cert[] = [
  { title: l('Sertifikat Kompetensi Profesi Ners', 'Ners Professional Competency Certificate'), by: 'Kolegium Keperawatan', year: '2025', img: 'cert-1' },
  { title: l('Surat Tanda Registrasi (STR) Ners', 'Ners Registration Certificate (STR)'), by: 'Konsil Kesehatan Indonesia', year: '2025', img: 'cert-2' },
  { title: l('Pelatihan Hiperkes bagi Paramedis Perusahaan', 'Hiperkes Training for Company Paramedics'), by: 'Kementerian Ketenagakerjaan RI', year: '2025', img: 'cert-3' },
  { title: l('Basic Trauma Cardiac Life Support (BTCLS)', 'Basic Trauma Cardiac Life Support (BTCLS)'), by: 'PT Medical Service & Training 119', year: '2024', img: 'cert-4' },
  { title: l('Seminar EKG Dasar bagi Perawat', 'Basic ECG Seminar for Nurses'), by: 'PT Medical Service & Training 119', year: '2024', img: 'cert-5' },
  { title: l('Pelatihan Perawatan Luka', 'Wound Care Training'), by: 'WOCARE Indonesia', year: '2022', img: 'cert-6' },
  { title: l('Basic Life Support Update ACLS 2021', 'Basic Life Support Update ACLS 2021'), by: 'PERKI Cabang Samarinda', year: '2023', img: 'cert-7' },
  { title: l('Sertifikat Kompetensi PKL', 'Clinical Practice Competency Certificate'), by: 'RSUD Dr. Kanujoso Djatiwibowo', year: '2024', img: 'cert-8' },
]
