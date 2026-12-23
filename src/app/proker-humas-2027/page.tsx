'use client';

import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Wallet,
  Target,
  Users,
  Download,
  FileText,
  CheckCircle2,
  Briefcase,
  ShieldCheck,
  Clock,
  FolderCheck,
  TrendingUp,
} from 'lucide-react';

interface ProkerItem {
  no: number;
  bidang: string;
  filterGroup: 'BKK' | 'Humas' | 'PKL & KI' | 'SPMB' | 'Pengabdian' | 'TKJ';
  name: string;
  goal: string;
  target: string;
  pj: string;
  period: string;
  resources: string;
  budget: number | null; // null jika "—" / "Menyesuaikan" / "Belum dihitung"
  budgetLabel: string;
  funding: string;
  output: string;
}

const PDF_DOWNLOAD_URL = '/docs/proker-humas-smk-alkaaffah-2027.pdf';

const PROKER_DATA: ProkerItem[] = [
  {
    no: 1,
    bidang: 'BKK & Kurikulum',
    filterGroup: 'BKK',
    name: 'Link and Match Kompetensi & Industri (Poin 1)',
    goal: 'Kurikulum sinkron dengan kebutuhan industri; 100% siswa terkelompok sesuai minat/kompetensi; MoU aktif ditindaklanjuti.',
    target: 'Siswa X–XII & Guru Kejuruan',
    pj: 'Waka Humas, BKK & Waka Kurikulum',
    period: 'Jan – Jun 2027',
    resources: 'Undangan rapat, draf sinkronisasi, dokumen MoU',
    budget: null,
    budgetLabel: '—',
    funding: 'BOSP / Operasional',
    output: 'Berita acara sinkronisasi, daftar kelompok siswa, dokumen tindak lanjut MoU',
  },
  {
    no: 2,
    bidang: 'BKK & Kurikulum',
    filterGroup: 'BKK',
    name: 'Program Kesiapan Kerja & Penyerapan Lulusan (Poin 2 & 8)',
    goal: '100% siswa kelas XII tiap angkatan mengikuti tes psikologi; 100% angkatan 2027 punya CV standar industri & ikut simulasi wawancara.',
    target: 'Siswa Kelas XII',
    pj: 'Ketua BKK, Guru BK & Waka Kurikulum',
    period: 'Jan – Apr 2027 (angkatan 2027); Jul – Des 2027 (angkatan 2028)',
    resources: 'Instrumen psikotes, template CV, modul pembekalan, konsumsi',
    budget: 1_000_000,
    budgetLabel: 'Rp 1.000.000',
    funding: 'BOSP',
    output: 'Hasil tes psikologi, berkas CV siswa, daftar hadir & berita acara simulasi',
  },
  {
    no: 3,
    bidang: 'BKK',
    filterGroup: 'BKK',
    name: 'Kerja Sama Rekrutmen Kerja dengan SMK Brantas Karangkates & Jejaring Industri',
    goal: 'Kesepakatan kerja sama tertulis; informasi lowongan & CV lulusan tersalurkan; target ≥ 60% lulusan 2027 bekerja dalam 6 bulan.',
    target: 'Siswa Kelas XII & Alumni',
    pj: 'Ketua BKK & Pengurus BKK',
    period: 'Penjajakan: Jan – Mar; Rekrutmen: Apr – Des 2027',
    resources: 'Surat/MoU kerja sama, berkas CV, transport koordinasi, daftar kontak industri',
    budget: null,
    budgetLabel: 'Belum dihitung',
    funding: 'BOSP',
    output: 'MoU/berita acara, daftar lowongan, daftar peserta rekrutmen, rekap diterima kerja',
  },
  {
    no: 4,
    bidang: 'BKK',
    filterGroup: 'BKK',
    name: 'Pengarsipan & Pengelolaan Arsip MoU (Poin 4)',
    goal: 'Seluruh MoU fisik & digital (Whitecret.id, Chemco, Winaros, Pama Persada & mitra baru) terarsip rapi dan mudah diakses.',
    target: 'Dokumen Kemitraan DU/DI',
    pj: 'Sekretaris BKK & Waka Humas',
    period: 'Jan – Des 2027 (Berkala)',
    resources: 'Map/ordner arsip, scanner, Google Drive sekolah',
    budget: null,
    budgetLabel: '—',
    funding: 'Operasional',
    output: 'Binder arsip fisik MoU & folder digital terindeks',
  },
  {
    no: 5,
    bidang: 'BKK',
    filterGroup: 'BKK',
    name: 'Database Penyaluran Kerja & Tracer Study Alumni (Poin 7)',
    goal: 'Database alumni ter-update rutin (melanjutkan 71 alumni 2026); seluruh alumni terlacak status kerjanya via WA & web.',
    target: 'Alumni SMK Al Kaaffah',
    pj: 'Sekretaris BKK & Staf TU',
    period: 'Jan – Des 2027 (Bulanan)',
    resources: 'Form web/Google Form, Google Sheets, kuota komunikasi',
    budget: 500_000,
    budgetLabel: 'Rp 500.000',
    funding: 'BOSP',
    output: 'Database penyaluran kerja aktif & laporan semesteran serapan alumni',
  },
  {
    no: 6,
    bidang: 'BKK',
    filterGroup: 'BKK',
    name: 'Registrasi Disnaker, Grup WA Mitra & Kunjungan Rutin DU/DI',
    goal: 'BKK terdaftar resmi di Disnaker Kab. Malang; grup WA mitra aktif; relasi industri terjaga via kunjungan rutin.',
    target: 'Disnaker & Mitra DU/DI (Malang/Jatim)',
    pj: 'Ketua BKK',
    period: 'Jan – Jun 2027',
    resources: 'Transport kunjungan, materai, ATK, profil sekolah',
    budget: 2_250_000,
    budgetLabel: 'Rp 2.250.000',
    funding: 'BOSP / Yayasan',
    output: 'Nomor registrasi Disnaker, grup WA aktif, surat tugas & foto kunjungan',
  },
  {
    no: 7,
    bidang: 'Humas',
    filterGroup: 'Humas',
    name: 'Guru Tamu / Praktisi & Wali Murid (Poin 3) — 2x Setahun',
    goal: 'Terlaksana 2x dalam setahun: Sesi 1 (Kesiapan Kerja/K3) & Sesi 2 (Owner Bisnis/Wirausaha & Wali Murid berkeahlian khusus).',
    target: 'Seluruh Siswa (X, XI, XII)',
    pj: 'Panitia Guru Tamu & Waka Humas',
    period: 'Akhir Mar (setelah Lebaran) & Okt 2027',
    resources: 'Konsumsi, sertifikat, plakat, proyektor, transport narasumber',
    budget: 2_000_000,
    budgetLabel: 'Rp 2.000.000',
    funding: 'BOSP',
    output: 'Daftar hadir, dokumentasi foto/video, rekap evaluasi siswa & LPJ',
  },
  {
    no: 8,
    bidang: 'PKL',
    filterGroup: 'PKL & KI',
    name: 'Dokumen Perencanaan, Pelaksanaan & Monitoring PKL (Poin 5)',
    goal: '100% administrasi PKL lengkap & 19 siswa kelas XI/XII terpantau tertib selama 5 bulan PKL.',
    target: 'Siswa Peserta PKL & Mitra DU/DI',
    pj: 'Ketua Panitia PKL & Guru Pembimbing',
    period: 'Jan – Sep 2027 (Persiapan Jan–Mar; PKL Apr–Sep)',
    resources: 'Buku jurnal, ATK, transport monitoring, konsumsi pembekalan',
    budget: 6_465_000,
    budgetLabel: 'Rp 6.465.000',
    funding: 'BOSP / Yayasan',
    output: 'SK, berkas MoU, jurnal harian, foto monitoring, nilai industri & LPJ',
  },
  {
    no: 9,
    bidang: 'Pengabdian Masyarakat',
    filterGroup: 'Pengabdian',
    name: 'Penyusunan Juknis & Pelaksanaan Pengabdian Masyarakat (Poin 6)',
    goal: 'Tersedia dokumen Juknis resmi; kegiatan pengabdian kelas X (3 hari 2 malam di Malang Selatan) terlaksana aman & terukur.',
    target: 'Siswa Kelas X',
    pj: 'Panitia Pengabdian & Waka Humas',
    period: 'Juknis: Jan – Mar; Pelaksanaan: 8–10 April 2027',
    resources: 'Dokumen Juknis, survei lokasi, izin orang tua, rencana darurat, BBM bus, konsumsi, P3K, kontribusi desa',
    budget: 4_435_000,
    budgetLabel: 'Rp 4.435.000',
    funding: 'Subsidi Sekolah + Iuran Siswa',
    output: 'Buku Juknis resmi, MoU desa, jurnal siswa, laporan kelompok & LPJ',
  },
  {
    no: 10,
    bidang: 'SPMB & Humas',
    filterGroup: 'SPMB',
    name: 'Jadwal Kunjungan Sekolah Feeder & Sosialisasi SPMB (Poin 9)',
    goal: 'Target siswa baru: 50 orang; minimal 5–8 SMP/MTs terunjungi; jumlah pendaftar per asal sekolah terekap.',
    target: 'Siswa Kelas IX SMP/MTs Sekitar Kepanjen',
    pj: 'Tim Promosi SPMB & Humas',
    period: 'Jan, Mar – Jun & Okt – Des 2027',
    resources: 'Daftar sasaran, brosur, transport, souvenir sekolah feeder',
    budget: 1_650_000,
    budgetLabel: 'Rp 1.650.000',
    funding: 'BOSP / SPMB',
    output: 'Tabel daftar & jadwal kunjungan, daftar hadir/dokumentasi & jumlah pendaftar',
  },
  {
    no: 11,
    bidang: 'SPMB',
    filterGroup: 'SPMB',
    name: 'Cetak Materi Promosi & Pendaftaran SPMB Gel. I–III',
    goal: '5 desain promosi 2026 tercetak (brosur, stiker, spanduk, banner, X-banner); sistem PPDB online & seleksi berjalan lancar.',
    target: 'Calon Siswa Baru TA 2027/2028',
    pj: 'Panitia SPMB',
    period: 'Jan – Jul 2027',
    resources: 'Biaya cetak 5 materi, konsumsi seleksi & wawancara',
    budget: 2_200_000,
    budgetLabel: 'Rp 2.200.000',
    funding: 'SPMB / Yayasan',
    output: 'Fisik materi promosi terpasang & data pendaftar/daftar ulang di web',
  },
  {
    no: 12,
    bidang: 'Humas',
    filterGroup: 'Humas',
    name: 'Rekap & Tindak Lanjut Masukan Anonim / Kotak Saran Web (Poin 10)',
    goal: 'Seluruh masukan di website direkap bulanan & ditindaklanjuti bersama pimpinan (termasuk 4 masukan dari 2026).',
    target: 'Warga Sekolah & Wali Murid',
    pj: 'Waka Humas & Kepala Sekolah',
    period: 'Jan – Des 2027 (Bulanan)',
    resources: 'Rekap data dari dashboard website smkalkaaffah.sch.id',
    budget: null,
    budgetLabel: '—',
    funding: 'Operasional',
    output: 'Dokumen rekap masukan anonim bulanan & catatan tindak lanjut Kepsek',
  },
  {
    no: 13,
    bidang: 'Humas / Medsos',
    filterGroup: 'Humas',
    name: 'Penguatan Medsos, Artikel Web, TikTok Live & Direktori Guru',
    goal: 'Min. 3 konten IG/minggu, artikel web rutin (kuota penulis guru), jadwal live TikTok rutin & halaman Direktori Guru live.',
    target: 'Publik, Calon Siswa & Wali Murid',
    pj: 'Waka Humas, Tim Konten Siswa & Guru',
    period: 'Jan – Des 2027 (Rutin)',
    resources: 'Ring light & tripod live (Rp300rb), foto studio guru, Meta Business Suite',
    budget: 300_000,
    budgetLabel: 'Rp 300.000',
    funding: 'BOSP / Operasional',
    output: 'Insight IG/TikTok, daftar artikel web, jadwal piket live & halaman direktori guru',
  },
  {
    no: 14,
    bidang: 'Kunjungan Industri',
    filterGroup: 'PKL & KI',
    name: 'Kunjungan Industri Kelas XI (Proker 2026/2027)',
    goal: 'Pengenalan iklim kerja industri secara langsung (1 hari penuh, area Malang/Jatim) bagi 19 siswa kelas XI.',
    target: 'Siswa Kelas XI',
    pj: 'Panitia KI & Waka Humas',
    period: '1 hari, antara 13–15 April 2027',
    resources: 'BBM bus, konsumsi, P3K, souvenir industri, dokumentasi',
    budget: 4_312_000,
    budgetLabel: 'Rp 4.312.000',
    funding: 'Iuran Siswa / Subsidi',
    output: 'Surat izin ortu, laporan kunjungan siswa, dokumentasi & LPJ',
  },
  {
    no: 15,
    bidang: 'TKJ',
    filterGroup: 'TKJ',
    name: 'Skill Passport, Mini UKK, Log Lab & Ventilasi Lab TKJ',
    goal: 'Skill Passport & Mini UKK terlaksana; log kerusakan lab tercatat tiap bulan; penggantian lantai keramik lab jaringan.',
    target: 'Siswa & Lab Jaringan TKJ',
    pj: 'Kaprodi TKJ & Ka Lab',
    period: 'Jan – Des 2027',
    resources: 'Instrumen Mini UKK, buku log lab, jaring ventilasi',
    budget: null,
    budgetLabel: 'Menyesuaikan',
    funding: 'BOSP / Sarpras',
    output: 'Dokumen Skill Passport, rubrik Mini UKK, buku log bulanan & lantai lab',
  },
  {
    no: 16,
    bidang: 'TKJ',
    filterGroup: 'TKJ',
    name: 'Persiapan & Pelaksanaan UKK TKJ Kelas XII',
    goal: 'Seluruh siswa kelas XII TKJ mengikuti UKK; bahan, alat & penguji siap sebelum ujian.',
    target: 'Siswa Kelas XII TKJ',
    pj: 'Kaprodi TKJ & Ka Lab',
    period: 'Jan – Apr 2027 (UKK perkiraan April)',
    resources: 'Perangkat jaringan, bahan habis pakai, penguji, konsumsi',
    budget: null,
    budgetLabel: 'Belum dihitung',
    funding: 'BOSP',
    output: 'Jadwal UKK, daftar hadir, lembar penilaian & sertifikat',
  },
];

const FILTER_TABS = ['Semua', 'BKK', 'Humas', 'PKL & KI', 'SPMB', 'Pengabdian', 'TKJ'] as const;
type FilterTab = (typeof FILTER_TABS)[number];

const formatRupiah = (val: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val);

export default function ProkerHumas2027Page() {
  const [activeTab, setActiveTab] = useState<FilterTab>('Semua');

  const totalBudget = useMemo(
    () => PROKER_DATA.reduce((sum, item) => sum + (item.budget ?? 0), 0),
    []
  );

  const budgetByGroup = useMemo(() => {
    const map: Record<string, number> = {};
    PROKER_DATA.forEach((item) => {
      if (item.budget) {
        map[item.filterGroup] = (map[item.filterGroup] || 0) + item.budget;
      }
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const filteredData = useMemo(() => {
    if (activeTab === 'Semua') return PROKER_DATA;
    return PROKER_DATA.filter((item) => item.filterGroup === activeTab);
  }, [activeTab]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20 space-y-10">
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
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* 1. HERO HEADER */}
      <header className="animate-fade-up relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <FileText className="h-3.5 w-3.5" />
              <span>Rencana Strategis • Januari – Desember 2027</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Program Kerja Tahun 2027
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Bidang Humas, BKK, PKL, SPMB & TKJ • SMK Al Kaaffah Kepanjen • Penyusun:{' '}
              <span className="font-semibold text-white">Fandyk Aziz Lukmana</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <p className="text-[11px] text-slate-300 uppercase tracking-wider">Estimasi Anggaran</p>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-300">
                {formatRupiah(totalBudget)}
              </p>
            </div>

            <a
              href={PDF_DOWNLOAD_URL}
              download="Program-Kerja-2027-Humas-SMK-Al-Kaaffah.pdf"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-emerald-500 text-slate-950 hover:text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Unduh Proker PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. KPI TARGET 2027 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Program Kerja',
            value: `${PROKER_DATA.length} Program`,
            sub: 'Humas, BKK, PKL, SPMB & TKJ',
            icon: Target,
            color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
          },
          {
            label: 'Target Siswa Baru SPMB',
            value: '50 Siswa',
            sub: 'Min. 5–8 SMP/MTs feeder',
            icon: Users,
            color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
          },
          {
            label: 'Target Serapan Alumni',
            value: '≥ 60%',
            sub: 'Bekerja dlm 6 bulan pasca lulus',
            icon: TrendingUp,
            color: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
          },
          {
            label: 'Estimasi Biaya Terdata',
            value: 'Rp 25,1 Jt',
            sub: 'Di luar item belum dihitung',
            icon: Wallet,
            color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
          },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-fade-up rounded-2xl border bg-card p-5 shadow-sm hover:border-amber-500/40 transition-all flex items-start gap-4"
            >
              <div className={`p-3 rounded-xl border shrink-0 ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{card.label}</p>
                <p className="text-xl sm:text-2xl font-extrabold text-foreground mt-0.5">{card.value}</p>
                <p className="text-[11px] text-muted-foreground mt-1">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. DISTRIBUSI ANGGARAN PER BIDANG */}
      <section className="animate-fade-up rounded-3xl border bg-card p-6 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-foreground">Distribusi Estimasi Anggaran per Bidang</h2>
            <p className="text-xs text-muted-foreground">
              Total teridentifikasi: <strong className="text-foreground">{formatRupiah(totalBudget)}</strong> (bersumber dari BOSP, Yayasan, SPMB, & Iuran Siswa)
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 self-start sm:self-auto">
            RAB 2027
          </span>
        </div>

        <div className="space-y-3.5">
          {budgetByGroup.map(([group, amount]) => {
            const pct = Math.round((amount / totalBudget) * 100);
            return (
              <div key={group} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{group}</span>
                  <span className="text-muted-foreground tabular-nums">
                    <strong className="text-foreground">{formatRupiah(amount)}</strong> ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-1000"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. DAFTAR 16 PROGRAM KERJA INTERAKTIF */}
      <section className="rounded-3xl border bg-card shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b bg-secondary/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Rincian 16 Program Kerja 2027</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Filter berdasarkan bidang untuk meninjau indikator, pelaksana, dan estimasi biaya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const count =
                tab === 'Semua'
                  ? PROKER_DATA.length
                  : PROKER_DATA.filter((p) => p.filterGroup === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${
                    activeTab === tab
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background hover:bg-secondary hover:border-amber-500/40 text-muted-foreground'
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div key={activeTab} className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredData.map((item, idx) => (
            <div
              key={item.no}
              style={{ animationDelay: `${Math.min(idx * 40, 400)}ms` }}
              className="animate-fade-up rounded-2xl border bg-background p-5 flex flex-col justify-between gap-4 hover:border-amber-500/40 hover:shadow-md transition-all duration-300"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground">
                    #{item.no} • {item.bidang}
                  </span>
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${
                      item.budget
                        ? 'text-amber-500 bg-amber-500/10 border-amber-500/20'
                        : 'text-muted-foreground bg-muted/40 border-border'
                    }`}
                  >
                    {item.budgetLabel}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.goal}</p>
              </div>

              <div className="space-y-2 pt-3 border-t border-border/50 text-[11px] text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Waktu:</strong> {item.period}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Briefcase className="h-3.5 w-3.5 text-sky-500 shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">PJ:</strong> {item.pj} • <strong className="text-foreground">Dana:</strong> {item.funding}</span>
                </div>
                <div className="flex items-start gap-2">
                  <FolderCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Output:</strong> {item.output}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PENGESAHAN */}
      <footer className="animate-fade-up rounded-3xl border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Mengetahui,</p>
          <p className="text-sm font-bold text-foreground">Kepala SMK Al Kaaffah Kepanjen</p>
          <p className="text-sm font-extrabold text-primary pt-4">Maya Dian Rosita, S.A.P</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="space-y-1 sm:text-right">
            <p className="text-xs text-muted-foreground">Kepanjen, Desember 2026</p>
            <p className="text-sm font-bold text-foreground">Waka Humas / Penyusun</p>
            <p className="text-sm font-extrabold text-foreground pt-4">Fandyk Aziz Lukmana</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border bg-secondary/40 text-xs text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>Draft 2027</span>
          </div>
        </div>
      </footer>
    </main>
  );
}