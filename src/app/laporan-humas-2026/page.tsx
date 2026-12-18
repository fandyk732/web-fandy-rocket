'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Globe,
  Camera,
  Handshake,
  Users,
  FileText,
  TrendingUp,
  Download,
  ShieldCheck,
  Target,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';

type StatusFilter = 'ALL' | 'DONE' | 'PROGRESS' | 'PENDING';

interface ProgramItem {
  no: number;
  name: string;
  goal: string;
  period: string;
  progress: number;
  budget?: string;
  note: string;
  category: 'Program Sekolah' | 'Digital & Media' | 'BKK & Industri' | 'PKL & Lab' | 'SPMB 2027';
}

const PDF_DOWNLOAD_URL = '/docs/laporan-humas-smk-alkaaffah-2026.pdf';

const PROGRAMS: ProgramItem[] = [
  { no: 1, name: 'Student Speak Community (SSC)', goal: 'Melatih public speaking siswa & promosi sekolah', period: 'Februari 2026', progress: 100, note: 'Konten info SSC di MTs Al Khalifah Kepanjen', category: 'Program Sekolah' },
  { no: 2, name: 'Kunjungan Industri (Proker 2025/2026)', goal: 'Pengenalan iklim kerja nyata siswa kelas XI', period: 'April 2026', progress: 100, note: 'PT Yakult Indonesia Persada, Ngoro Mojokerto', category: 'Program Sekolah' },
  { no: 3, name: 'Pengabdian Masyarakat (Proker 2025/2026)', goal: 'Penguatan karakter, softskill, dan wirausaha', period: 'Mei 2026', progress: 100, note: 'Terlaksana di Desa Wates Blitar', category: 'Program Sekolah' },
  { no: 4, name: 'Guru Tamu (Proker 2025/2026)', goal: 'Wawasan karier dari praktisi industri', period: 'April 2026', progress: 100, note: 'HRD Hotel Luminor Surabaya (Erelya Restu Wahyudi)', category: 'Program Sekolah' },
  { no: 5, name: 'Silaturahmi & Presentasi Sekolah (30 SMP/MTs)', goal: 'Promosi SPMB & branding sekolah', period: 'Jan – Mei 2026', progress: 27, note: '8 sekolah terlaksana (MTs Al Khalifah, MTsN 6, dll.)', category: 'Program Sekolah' },
  { no: 6, name: 'Psikotes & Konseling Karier (BK)', goal: 'Pemetaan minat & bakat pra-kelulusan', period: '2x / semester', progress: 50, note: 'Terdata di database bkk.smkalkaaffah.sch.id', category: 'Program Sekolah' },
  { no: 7, name: 'Pengisian PDSS & Beasiswa (BK)', goal: 'Fasilitasi siswa eligible SNBP & Bidik Misi', period: 'Januari 2026', progress: 100, note: 'Tercatat di pdss.snpmb.id', category: 'Program Sekolah' },
  { no: 8, name: 'Family Gathering & Raker (Proker 2025/2026)', goal: 'Silaturahmi & koordinasi guru', period: 'Mei 2026', progress: 0, note: 'Tidak terlaksana', category: 'Program Sekolah' },
  { no: 9, name: 'Konten Instagram (Format Lama)', goal: 'Publikasi kegiatan, hari besar & testimoni', period: 'Jan – Jun 2026', progress: 100, note: 'PIC: Nurul & Asfa (Jan–Mar); Rubika (Apr–Jun)', category: 'Digital & Media' },
  { no: 10, name: 'Publikasi Instagram (Format Baru)', goal: 'Brand awareness terukur via Meta Business Suite', period: 'Jul – Nov 2026', progress: 100, note: 'Puncak Nov: 36 konten, 11K reach, 23K views', category: 'Digital & Media' },
  { no: 11, name: 'Pengembangan Website Resmi Sekolah', goal: 'Portal info, BKK, Kotak Saran & Galeri Event', period: 'Jul – Nov 2026', progress: 100, note: 'Live + Kotak Saran (4 masukan) & Galeri Kontes', category: 'Digital & Media' },
  { no: 12, name: 'Publikasi Artikel Berita & Edukasi Web', goal: 'Meningkatkan visibilitas SEO sekolah', period: 'Jul – Nov 2026', progress: 75, note: '85 artikel (2.579 views); target 1/hari belum tercapai', category: 'Digital & Media' },
  { no: 13, name: 'WhatsApp Komunitas Wali Murid', goal: 'Komunikasi langsung orang tua kelas X–XII', period: 'Jul – Nov 2026', progress: 100, note: '120 anggota aktif, 47 konten di Nov, 0 komplain', category: 'Digital & Media' },
  { no: 14, name: 'Aktivasi & Live TikTok Sekolah', goal: 'Perluas jangkauan promosi ke audiens muda', period: 'Nov 2026', progress: 30, note: 'Akun aktif & 1x live; piket live belum terjadwal', category: 'Digital & Media' },
  { no: 15, name: 'Fitur Direktori Guru & Staf', goal: 'Profil profesional pendidik di website', period: 'Nov 2026', progress: 50, note: 'Dalam pengembangan, menunggu foto kualitas studio', category: 'Digital & Media' },
  { no: 16, name: 'Penjajakan & MoU Industri (BKK)', goal: 'Perluas jejaring DU/DI untuk PKL & kerja', period: 'Jul – Okt 2026', progress: 100, note: '4 MoU baru: Whitecret.id, Chemco, Winaros, Pama', category: 'BKK & Industri' },
  { no: 17, name: 'Kunjungan Kolaborasi Vokasi / OSTC UMM', goal: 'Peluang magang & karier internasional (Jepang)', period: 'Agustus 2026', progress: 100, note: 'Dokumentasi & artikel berita live di website', category: 'BKK & Industri' },
  { no: 18, name: 'Penyaluran Kerja Alumni (BKK)', goal: 'Keterserapan lulusan di dunia industri', period: 'Jul – Nov 2026', progress: 67, note: '67% alumni bekerja (spreadsheet rekap BKK)', category: 'BKK & Industri' },
  { no: 19, name: 'Pendataan Tracer Study Internal Alumni', goal: 'Database evaluasi karier & akreditasi', period: 'Jul – Nov 2026', progress: 60, note: '71 alumni terdata (Okt: 68, Nov: +3)', category: 'BKK & Industri' },
  { no: 20, name: 'Registrasi BKK ke Disnaker & Grup WA Mitra', goal: 'Legalitas penyaluran kerja & info lowongan', period: 'Ags – Nov 2026', progress: 100, note: 'Terdaftar di fbkksmkjawatimur.com (No. 3507.0012)', category: 'BKK & Industri' },
  { no: 21, name: 'Kunjungan Rutin ke Mitra DU/DI (BKK)', goal: 'Menjaga keberlanjutan kerja sama industri', period: '2026', progress: 0, budget: 'Rp 250rb – 1jt / semester', note: 'Menunggu persetujuan anggaran kunjungan', category: 'BKK & Industri' },
  { no: 22, name: 'Survei Minat & Plotting PKL Kelas XI', goal: 'Pemetaan tempat magang sesuai jurusan', period: 'Ags – Nov 2026', progress: 100, note: '100% siswa kelas XI selesai isi survei & plotting', category: 'PKL & Lab' },
  { no: 23, name: 'Monitoring & Administrasi PKL', goal: 'Ketertiban nilai & berkas PKL periode 2027', period: 'Apr – Nov 2026', progress: 90, note: 'Berkas sudah didistribusikan ke DU/DI', category: 'PKL & Lab' },
  { no: 24, name: 'Monitoring Fasilitas & Kebersihan Lab TKJ', goal: 'Kesiapan alat praktik & pengawasan lab', period: 'Ags – Nov 2026', progress: 75, note: 'Perbaikan roller printer selesai; log belum rapi', category: 'PKL & Lab' },
  { no: 25, name: 'Skill Passport & Mini UKK (TKJ)', goal: 'Standarisasi kompetensi praktik TKJ', period: 'Sep – Nov 2026', progress: 0, note: 'Tertunda ke Desember 2026', category: 'PKL & Lab' },
  { no: 26, name: 'Sistem Pendaftaran SPMB Online', goal: 'Pendaftaran mandiri via website sekolah', period: 'Jul – Nov 2026', progress: 100, note: 'Live di smkalkaaffah.sch.id/ppdb (2 pendaftar Gel. 1)', category: 'SPMB 2027' },
  { no: 27, name: 'Desain & Cetak Promosi SPMB 2027', goal: 'Publikasi penerimaan siswa baru 2027/2028', period: 'Ags – Nov 2026', progress: 50, note: 'Kalender 2027 cetak; 5 desain lain tunggu biaya', category: 'SPMB 2027' },
  { no: 28, name: 'Guru Tamu – Keg. 1 (Proker 2026/2027)', goal: 'Motivasi kewirausahaan teknik lintas jurusan', period: 'Okt – Nov 2026', progress: 0, note: 'Belum terlaksana (melewati jadwal target)', category: 'SPMB 2027' },
  { no: 29, name: 'Pengabdian Masyarakat Kelas X', goal: 'Service learning di Malang Selatan', period: 'Desember 2026', progress: 0, note: 'Belum terlaksana (melewati jadwal target)', category: 'SPMB 2027' },
  { no: 30, name: 'Kunjungan Sekolah Feeder SPMB (5–8 SMP)', goal: 'Sosialisasi awal SPMB TA 2027/2028', period: 'Okt – Nov 2026', progress: 0, note: 'Belum terlaksana', category: 'SPMB 2027' },
];

  export default function LaporanHumas2026Page() {
  const [filter, setFilter] = useState<StatusFilter>('ALL');
const counts = useMemo(() => {
    const done = PROGRAMS.filter((p) => p.progress === 100).length;
    const inProgress = PROGRAMS.filter((p) => p.progress > 0 && p.progress < 100).length;
    const pending = PROGRAMS.filter((p) => p.progress === 0).length;
    const avg = Math.round(PROGRAMS.reduce((acc, p) => acc + p.progress, 0) / PROGRAMS.length);
    const donePercent = ((done / PROGRAMS.length) * 100).toFixed(1).replace('.', ',');
    return { done, inProgress, pending, avg, donePercent };
  }, []);

  // 🟢 Pindahkan ke sini agar nilainya selalu sinkron otomatis dengan array PROGRAMS
  const kpiCards = [
    {
      label: 'Program Tuntas 100%',
      value: `${counts.done} / ${PROGRAMS.length}`,
      sub: `${counts.donePercent}% selesai penuh`,
      icon: CheckCircle2,
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      label: 'Performa IG (Puncak Nov)',
      value: '23.000',
      sub: 'Views • 11.000 Reach • 36 Konten',
      icon: Camera,
      color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    },
    {
      label: 'Artikel Website Resmi',
      value: '85',
      sub: '2.579 Total Views (smkalkaaffah.sch.id)',
      icon: Globe,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Kemitraan Industri Baru',
      value: '4 MoU',
      sub: 'Whitecret, Chemco, Winaros, Pama',
      icon: Handshake,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Komunitas WA Wali Murid',
      value: '120',
      sub: 'Anggota aktif • 0 Komplain',
      icon: Users,
      color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    },
    {
      label: 'Serapan Alumni & Tracer',
      value: '67%',
      sub: 'Alumni bekerja • 71 terdata tracer',
      icon: TrendingUp,
      color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    },
  ];
  

  const filteredPrograms = useMemo(() => {
    if (filter === 'DONE') return PROGRAMS.filter((p) => p.progress === 100);
    if (filter === 'PROGRESS') return PROGRAMS.filter((p) => p.progress > 0 && p.progress < 100);
    if (filter === 'PENDING') return PROGRAMS.filter((p) => p.progress === 0);
    return PROGRAMS;
  }, [filter]);

  const getProgressColor = (val: number) => {
    if (val === 100) return 'bg-emerald-500';
    if (val > 0) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20 space-y-10">
      {/* Animasi CSS murni tanpa library tambahan */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
            animation: fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* 1. HERO HEADER */}
      <header className="animate-fade-up relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <FileText className="h-3.5 w-3.5" />
              <span>Executive Summary • Januari – November 2026</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Laporan Akhir Tahun Bidang Humas
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              SMK Al Kaaffah Kepanjen • Disusun oleh{' '}
              <span className="font-semibold text-white">Fandyk Aziz Lukmana</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <p className="text-[11px] text-slate-300 uppercase tracking-wider">Rata-rata Realisasi</p>
              <p className="text-2xl font-extrabold text-amber-300">{counts.avg}%</p>
            </div>

            {/* 🟢 Tombol Langsung Unduh PDF dengan Hover & Touch Feedback */}
            <a
              href={PDF_DOWNLOAD_URL}
              download="Laporan-Akhir-Tahun-Humas-SMK-Al-Kaaffah-2026.pdf"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-emerald-500 active:bg-emerald-600 text-slate-950 hover:text-white active:text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 hover:shadow-emerald-500/30 transition-all duration-500 ease-out hover:-translate-y-0.5 active:scale-95"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Unduh Laporan PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. KPI HIGHLIGHT CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              style={{ animationDelay: `${index * 120}ms` }}
              className="animate-fade-up rounded-2xl border bg-card p-5 shadow-sm hover:shadow-md hover:border-amber-500/40 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-500 flex items-start gap-4"
            >
              <div className={`p-3 rounded-xl border shrink-0 ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                <p className="text-2xl font-extrabold text-foreground mt-0.5">{card.value}</p>
                <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. RINGKASAN EVALUASI & ACTION PLAN */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {[
          {
            title: 'Capaian Utama 2026',
            icon: Target,
            titleColor: 'text-emerald-600',
            cardStyle: 'bg-card',
            items: [
              'Instagram konsisten 11 bulan (puncak Nov: 36 konten, 11K reach, 23K views).',
              'Peluncuran website resmi, Portal SPMB Online, BKK, Kotak Saran & Galeri Event.',
              '4 MoU industri baru + kolaborasi peluang karier Jepang bersama Vokasi/OSTC UMM.',
              'WA Komunitas Wali Murid (120 anggota) berjalan solid dengan 0 komplain.',
            ],
          },
          {
            title: 'Kendala / Hambatan',
            icon: AlertTriangle,
            titleColor: 'text-amber-600',
            cardStyle: 'bg-card',
            items: [
              'Role overload & keterbatasan SDM sehingga sebagian agenda tertunda.',
              'Anggaran operasional khusus (kunjungan DU/DI, cetak SPMB, alat live TikTok) tertahan.',
              '3 agenda besar Okt–Nov (Guru Tamu 1, Pengmas Kelas X, Feeder SPMB) melewati jadwal.',
              'Partisipasi kolektif guru (artikel, live TikTok, tracer study) belum terikat penugasan resmi.',
            ],
          },
          {
            title: 'Usulan Tindak Lanjut (Kepsek)',
            icon: ArrowRight,
            titleColor: 'text-primary',
            cardStyle: 'bg-primary/5 border-primary/20',
            items: [
              'Penerbitan SK/Surat Tugas pembagian penulis artikel, piket live TikTok & tracer study.',
              'Persetujuan anggaran prioritas kunjungan DU/DI & cetak 5 materi SPMB 2027.',
              'Penjadwalan ulang Feeder SPMB (Jan–Feb 2027), Guru Tamu & Pengmas.',
              'Standarisasi laporan 5 poin & tuntaskan agenda tertunda di Desember 2026.',
            ],
          },
        ].map((block, index) => {
          const Icon = block.icon;
          return (
            <div
              key={block.title}
              style={{ animationDelay: `${index * 150}ms` }}
              className={`animate-fade-up rounded-3xl border p-6 space-y-3 shadow-sm hover:border-amber-500/30 transition-all duration-200 ${block.cardStyle}`}
            >
              <div className={`flex items-center gap-2 font-bold text-sm ${block.titleColor}`}>
                <Icon className="h-4 w-4" />
                <h3>{block.title}</h3>
              </div>
              <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed list-disc pl-4">
                {block.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {/* 4. REALISASI 30 PROGRAM KERJA */}
      <section className="rounded-3xl border bg-card shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b bg-secondary/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Realisasi 30 Program Kerja</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Klik filter status di samping untuk memantau program yang tuntas maupun tertunda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'ALL', label: `Semua (${PROGRAMS.length})` },
              { id: 'DONE', label: `Tuntas 100% (${counts.done})` },
              { id: 'PROGRESS', label: `Berjalan (${counts.inProgress})` },
              { id: 'PENDING', label: `Belum/0% (${counts.pending})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as StatusFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 active:scale-95 ${
                  filter === tab.id
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-background hover:bg-secondary hover:border-amber-500/40 text-muted-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* key={filter} bikin grid otomatis fade-up ulang dengan mulus tiap ganti filter */}
        <div key={filter} className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredPrograms.map((item, idx) => (
            <div
              key={item.no}
              style={{ animationDelay: `${Math.min(idx * 60, 600)}ms` }}
              className="animate-fade-up rounded-2xl border bg-background p-4 flex flex-col justify-between gap-3 hover:border-amber-500/40 hover:shadow-sm transition-all duration-200"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground">
                    #{item.no} • {item.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      item.progress === 100
                        ? 'text-emerald-600'
                        : item.progress > 0
                        ? 'text-amber-600'
                        : 'text-rose-600'
                    }`}
                  >
                    {item.progress === 100 ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : item.progress > 0 ? (
                      <Clock className="h-3.5 w-3.5" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5" />
                    )}
                    {item.progress}%
                  </span>
                </div>

                <h3 className="text-sm font-bold text-foreground leading-snug">{item.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.goal}</p>
              </div>

              <div className="space-y-2 pt-1">
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${getProgressColor(
                      item.progress
                    )}`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="truncate">{item.period}</span>
                  {item.budget && (
                    <span className="font-semibold text-amber-600 shrink-0">{item.budget}</span>
                  )}
                </div>
                <p className="text-[11px] text-foreground/80 bg-secondary/40 rounded-lg px-2.5 py-1.5 leading-snug">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. VALIDASI & PENGESAHAN */}
      <footer className="animate-fade-up rounded-3xl border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Mengetahui,</p>
          <p className="text-sm font-bold text-foreground">Kepala SMK Al Kaaffah Kepanjen</p>
          <p className="text-sm font-extrabold text-primary pt-4">Maya Dian Rosita, S.A.P</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="space-y-1 sm:text-right">
            <p className="text-xs text-muted-foreground">Kepanjen, 18 Desember 2026</p>
            <p className="text-sm font-bold text-foreground">Waka Humas / Penyusun</p>
            <p className="text-sm font-extrabold text-foreground pt-4">Fandyk Aziz Lukmana</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border bg-secondary/40 text-xs text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>Terverifikasi</span>
          </div>
        </div>
      </footer>
    </main>
  );
}