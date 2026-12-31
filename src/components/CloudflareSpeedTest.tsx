'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Play,
  RotateCcw,
  Wifi,
  Gauge,
} from 'lucide-react';

type TestStatus = 'idle' | 'running' | 'finished' | 'error';

interface SpeedResults {
  download: number | null; // Mbps
  upload: number | null; // Mbps
  ping: number | null; // ms
  jitter: number | null; // ms
}

export default function CloudflareSpeedTest() {
  const [status, setStatus] = useState<TestStatus>('idle');
  const [liveSpeed, setLiveSpeed] = useState<number>(0);
  const [phase, setPhase] = useState<string>('Siap menguji');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [results, setResults] = useState<SpeedResults>({
    download: null,
    upload: null,
    ping: null,
    jitter: null,
  });

  const engineRef = useRef<any>(null);

  // Bersihkan instance saat komponen ditutup / modal di-unmount
  useEffect(() => {
    return () => {
      if (engineRef.current?.pause) {
        engineRef.current.pause();
      }
    };
  }, []);

  const startTest = async () => {
    setStatus('running');
    setErrorMsg('');
    setLiveSpeed(0);
    setPhase('Menghubungkan ke server Cloudflare...');
    setResults({
      download: null,
      upload: null,
      ping: null,
      jitter: null,
    });

    try {
      // Dynamic import agar aman dari SSR Next.js
      const { default: SpeedTest } = await import('@cloudflare/speedtest');

      const engine = new SpeedTest({
        autoStart: false,
      });

      engineRef.current = engine;

      engine.onResultsChange = () => {
        const raw = engine.results;
        const downBps = raw.getDownloadBandwidth?.();
        const upBps = raw.getUploadBandwidth?.();
        const latency = raw.getUnloadedLatency?.();
        const jitter = raw.getUnloadedJitter?.();

        const downMbps = downBps ? Number((downBps / 1_000_000).toFixed(2)) : null;
        const upMbps = upBps ? Number((upBps / 1_000_000).toFixed(2)) : null;

        setResults({
          download: downMbps,
          upload: upMbps,
          ping: latency ? Number(latency.toFixed(0)) : null,
          jitter: jitter ? Number(jitter.toFixed(1)) : null,
        });

        // Update angka besar & status fase di gauge
        if (upMbps !== null) {
          setLiveSpeed(upMbps);
          setPhase('Menguji kecepatan Upload...');
        } else if (downMbps !== null) {
          setLiveSpeed(downMbps);
          setPhase('Menguji kecepatan Download...');
        } else if (latency) {
          setPhase('Mengukur Ping & Jitter...');
        }
      };

      engine.onFinish = (finalResults: any) => {
        const downBps = finalResults.getDownloadBandwidth?.();
        const upBps = finalResults.getUploadBandwidth?.();
        const latency = finalResults.getUnloadedLatency?.();
        const jitter = finalResults.getUnloadedJitter?.();

        const downMbps = downBps ? Number((downBps / 1_000_000).toFixed(2)) : 0;
        const upMbps = upBps ? Number((upBps / 1_000_000).toFixed(2)) : 0;

        setResults({
          download: downMbps,
          upload: upMbps,
          ping: latency ? Number(latency.toFixed(0)) : 0,
          jitter: jitter ? Number(jitter.toFixed(1)) : 0,
        });

        setLiveSpeed(downMbps);
        setPhase('Pengujian selesai');
        setStatus('finished');
      };

      engine.onError = (err: string) => {
        console.error('SpeedTest error:', err);
        setErrorMsg('Koneksi ditolak server Cloudflare. Coba ganti jaringan (misal dari WiFi ke data seluler) atau matikan VPN/AdBlocker.');
        setPhase('Gagal menguji');
        setStatus('error');
      };

      engine.play();
    } catch (err) {
      console.error(err);
      setErrorMsg('Gagal memuat engine @cloudflare/speedtest.');
      setPhase('Error');
      setStatus('error');
    }
  };

  // Hitung persentase progress lingkaran SVG (skala visual maks 100 Mbps)
  const maxScale = 100;
  const clamped = Math.min(liveSpeed, maxScale);
  const radius = 84;
  const circumference = Math.PI * radius; // setengah lingkaran
  const strokeDashoffset = circumference - (clamped / maxScale) * circumference;

  return (
    <div className="space-y-6">
      {/* MAIN GAUGE CARD */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-sm">
        {/* Glow halus di belakang gauge */}
        <div
          className={`pointer-events-none absolute -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-700 ${
            status === 'running'
              ? 'bg-amber-500/20 opacity-100'
              : status === 'finished'
              ? 'bg-emerald-500/15 opacity-100'
              : 'bg-primary/10 opacity-50'
          }`}
        />

        {/* SVG Half-Circle Speedometer */}
        <div className="relative w-64 h-36 flex items-end justify-center">
          <svg viewBox="0 0 200 115" className="w-full h-full overflow-visible">
            {/* Track belakang */}
            <path
              d="M 16 100 A 84 84 0 0 1 184 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-muted/40"
            />
            {/* Progress arc */}
            <path
              d="M 16 100 A 84 84 0 0 1 184 100"
              fill="none"
              stroke={status === 'finished' ? '#10b981' : '#f59e0b'}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>

          {/* Angka Utama di Tengah */}
          <div className="absolute bottom-1 flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground tabular-nums">
              {liveSpeed.toFixed(1)}
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-0.5">
              Mbps
            </span>
          </div>
        </div>

        {/* Status Text */}
        <p className="mt-4 text-xs sm:text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Gauge
            className={`h-4 w-4 ${
              status === 'running' ? 'text-amber-500 animate-pulse' : 'text-primary'
            }`}
          />
          <span>{phase}</span>
        </p>

        {errorMsg && (
          <p className="mt-2 text-xs text-rose-500 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-lg">
            {errorMsg}
          </p>
        )}

        {/* Action Button */}
        <button
          type="button"
          onClick={startTest}
          disabled={status === 'running'}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all duration-200"
        >
          {status === 'running' ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-slate-950/30 border-t-slate-950 animate-spin" />
              <span>Sedang Menguji...</span>
            </>
          ) : status === 'finished' ? (
            <>
              <RotateCcw className="h-4 w-4" />
              <span>Uji Ulang</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" />
              <span>Mulai Speed Test</span>
            </>
          )}
        </button>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: 'Download',
            desc: 'Kecepatan menerima data (buka web, streaming, unduh file).',
            value: results.download !== null ? `${results.download}` : '—',
            unit: 'Mbps',
            icon: ArrowDown,
            accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
          },
          {
            label: 'Upload',
            desc: 'Kecepatan mengirim data (kirim tugas, video call, unggah foto).',
            value: results.upload !== null ? `${results.upload}` : '—',
            unit: 'Mbps',
            icon: ArrowUp,
            accent: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
          },
          {
            label: 'Ping',
            desc: 'Waktu respon ke server. Makin kecil angkanya, makin cepat.',
            value: results.ping !== null ? `${results.ping}` : '—',
            unit: 'ms',
            icon: Wifi,
            accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
          },
          {
            label: 'Jitter',
            desc: 'Kestabilan ping. Makin kecil makin stabil (anti lag/patah-patah).',
            value: results.jitter !== null ? `${results.jitter}` : '—',
            unit: 'ms',
            icon: Activity,
            accent: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-card p-4 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                  <div className={`p-1.5 rounded-lg border ${item.accent}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-foreground tabular-nums">
                    {item.value}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.unit}</span>
                </div>
              </div>
              <p className="text-[10px] leading-snug text-muted-foreground/80 pt-1 border-t border-border/40">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* PETUNJUK & PANDUAN SISWA */}
      <div className="p-4 bg-muted/20 border border-border rounded-xl space-y-2 text-xs text-muted-foreground">
        <p className="font-semibold text-foreground">⚡ Powered by Cloudflare Edge Network</p>
        <p>
          Pengujian dilakukan langsung dari browser ke server edge Cloudflare terdekat (biasanya memakan waktu 15–30 detik) tanpa membebani server website.
        </p>
        <div className="pt-2 border-t border-border/40 grid sm:grid-cols-2 gap-1.5 text-[11px]">
          <p>• <strong className="text-foreground">Download / Upload:</strong> Makin tinggi (Mbps), makin cepat.</p>
          <p>• <strong className="text-foreground">Ping / Jitter:</strong> Makin kecil (ms), makin responsif & stabil.</p>
        </div>
      </div>
    </div>
  );
}