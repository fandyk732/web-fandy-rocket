'use client';

import React, { useState, useEffect } from 'react';
import { Sun, Moon, Type } from 'lucide-react';
import VideoMateriSection from '@/components/absen/VideoMateriSection';
import MateriSection from '@/components/MateriSection';
import AbsenHeader from '@/components/absen/AbsenHeader';
import FormAbsen from '@/components/absen/FormAbsen';
import TabelRekapAbsen, { AbsenData } from '@/components/absen/TabelRekapAbsen';
import FormUploadTugas from '@/components/absen/FormUploadTugas';
import TabelRekapTugas, { TugasData } from '@/components/absen/TabelRekapTugas';

const APPS_SCRIPT_ABSEN_URL =
  'https://script.google.com/macros/s/AKfycbzl-dJ67vYAGtuA13tUodzNiMbes9G8F0UXAp9lgGUSd-Bn3u1p16n02APn5orJDdAI/exec';

const APPS_SCRIPT_TUGAS_URL =
  'https://script.google.com/macros/s/AKfycbzo5KEovudb-e7di62EvwZuUuWaZVcuU6iawkRu0CDb7tPLL0aWp6wnstTFWvj6-MPhWA/exec';

export default function AbsensiPage() {
  // --- STATE ABSENSI ---
  const [isOpen, setIsOpen] = useState(false);
  const [timeMessage, setTimeMessage] = useState('Memeriksa status sesi absensi...');
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [rekapList, setRekapList] = useState<AbsenData[]>([]);
  const [loadingRekap, setLoadingRekap] = useState(false);

  // --- STATE TUGAS PRESENTASI ---
  const [tugasList, setTugasList] = useState<TugasData[]>([]);
  const [loadingTugas, setLoadingTugas] = useState(false);

  // --- STATE AKSESIBILITAS (KHUSUS /absen) ---
  const [isLightMode, setIsLightMode] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);

  // Muat preferensi user dari browser
  useEffect(() => {
    const savedTheme = localStorage.getItem('absen_theme');
    const savedFont = localStorage.getItem('absen_large_text');
    if (savedTheme === 'light') setIsLightMode(true);
    if (savedFont === 'true') setIsLargeText(true);
  }, []);

  const toggleLightMode = () => {
    setIsLightMode((prev) => {
      const next = !prev;
      localStorage.setItem('absen_theme', next ? 'light' : 'dark');
      return next;
    });
  };

  const toggleLargeText = () => {
    setIsLargeText((prev) => {
      const next = !prev;
      localStorage.setItem('absen_large_text', String(next));
      return next;
    });
  };

  const fetchAbsensiStatus = async () => {
    setCheckingStatus(true);
    try {
      const res = await fetch(`${APPS_SCRIPT_ABSEN_URL}?action=getStatus`);
      const json = await res.json();

      if (json.success && json.status === 'BUKA') {
        setIsOpen(true);
        setTimeMessage('🟢 Absensi Sedang Dibuka oleh Dosen');
      } else {
        setIsOpen(false);
        setTimeMessage('🔴 Absensi Ditutup. Silakan tunggu hingga sesi dibuka oleh dosen.');
      }
    } catch (err) {
      console.error('Gagal mengambil status absensi:', err);
      setIsOpen(false);
      setTimeMessage('🔴 Gagal terhubung ke server absensi.');
    } finally {
      setCheckingStatus(false);
    }
  };

  const fetchRekapAbsen = async () => {
    setLoadingRekap(true);
    try {
      const res = await fetch(APPS_SCRIPT_ABSEN_URL);
      const json = await res.json();
      if (json.success) {
        setRekapList(json.data || []);
      }
    } catch (err) {
      console.error('Gagal mengambil rekap absen:', err);
    } finally {
      setLoadingRekap(false);
    }
  };

  const fetchRekapTugas = async () => {
    setLoadingTugas(true);
    try {
      const res = await fetch(APPS_SCRIPT_TUGAS_URL);
      const json = await res.json();
      if (json.success) {
        setTugasList(json.data || []);
      }
    } catch (err) {
      console.error('Gagal mengambil rekap tugas:', err);
    } finally {
      setLoadingTugas(false);
    }
  };

  useEffect(() => {
    fetchAbsensiStatus();
    fetchRekapAbsen();
    fetchRekapTugas();

    const timer = setInterval(fetchAbsensiStatus, 15000);
    return () => clearInterval(timer);
  }, []);

  // Override variabel warna khusus wrapper ini saat Mode Terang aktif
  const themeStyle = isLightMode
    ? ({
        '--background': '#f8fafc',
        '--foreground': '#0f172a',
        '--card': '#ffffff',
        '--card-foreground': '#0f172a',
        '--muted': '#e2e8f0',
        '--muted-foreground': '#475569',
        '--border': '#cbd5e1',
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      style={themeStyle}
      className={`min-h-screen transition-colors duration-300 ${
        isLightMode ? 'bg-slate-50 text-slate-900' : ''
      } ${isLargeText ? 'text-[17px] leading-relaxed' : ''}`}
    >
      <div className="max-w-4xl mx-auto px-6 pt-28 pb-16 space-y-12">
        {/* 🔆 BAR KONTROL RAMAH MATA (KHUSUS /absen) */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-card border border-border shadow-sm">
          <p className="text-xs sm:text-sm font-medium text-muted-foreground">
            Tampilan halaman absensi:
          </p>
          <div className="flex items-center gap-2">
            {/* Tombol Perbesar Teks */}
            <button
              type="button"
              onClick={toggleLargeText}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${
                isLargeText
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-foreground border-border hover:bg-muted/50'
              }`}
            >
              <Type className="h-3.5 w-3.5" />
              <span>{isLargeText ? 'Teks Besar: ON' : 'Perbesar Teks'}</span>
            </button>

            {/* Tombol Mode Terang / Gelap */}
            <button
              type="button"
              onClick={toggleLightMode}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${
                isLightMode
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                  : 'bg-background text-foreground border-border hover:bg-muted/50'
              }`}
            >
              {isLightMode ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Mode Gelap</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 📍 SECTION 1: Header & Status Absensi */}
        <AbsenHeader
          isOpen={isOpen}
          timeMessage={timeMessage}
          checkingStatus={checkingStatus}
          onRefreshStatus={fetchAbsensiStatus}
        />

        {/* 📍 SECTION 2: Form Kehadiran Mahasiswa */}
        <FormAbsen
          appsScriptUrl={APPS_SCRIPT_ABSEN_URL}
          isOpen={isOpen}
          onSuccess={fetchRekapAbsen}
        />

        {/* 📍 SECTION 3: Video Penjelasan Dosen */}
        <VideoMateriSection />

        {/* 📍 SECTION 4: Materi Perkuliahan (Google Drive) */}
        <MateriSection />

        {/* 📍 SECTION 5: Upload Tugas Presentasi Kelompok */}
        <FormUploadTugas
          appsScriptUrl={APPS_SCRIPT_TUGAS_URL}
          onUploadSuccess={fetchRekapTugas}
        />

        {/* 📍 SECTION 6: Tabel Rekap Berkas Tugas Presentasi */}
        <TabelRekapTugas
          tugasList={tugasList}
          loading={loadingTugas}
          onRefresh={fetchRekapTugas}
        />

        {/* 📍 SECTION 7: Rekapitulasi Presensi Dosen */}
        <TabelRekapAbsen
          rekapList={rekapList}
          loadingRekap={loadingRekap}
          onRefresh={fetchRekapAbsen}
        />
      </div>
    </div>
  );
}