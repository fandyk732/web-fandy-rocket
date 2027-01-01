'use client';

import React, { useState } from 'react';
import { Flame, Play, RotateCcw, Cpu, Hash, Info } from 'lucide-react';

type AlgoType = 'hash' | 'prime';
type LoadLevel = 'light' | 'medium' | 'heavy';

interface BenchResult {
  bloodMs: number;
  jsMs: number;
  speedup: number;
  outputValue: number;
  iterations: number;
}

const ALGO_CONFIG = {
  hash: {
    title: '32-Bit FNV-1a Bitwise Hash',
    badge: 'Kontras Tinggi (Native u32 vs JS Float64)',
    desc: 'Menguji 4 operasi XOR & perkalian 32-bit per iterasi. Blood mengeksekusi instruksi u32 CPU secara langsung, sedangkan JS terbebani konversi Float64 & Math.imul.',
    unitLabel: 'Hash Output (u32)',
    loads: {
      light: { label: 'Ringan (25 Juta)', count: 25_000_000 },
      medium: { label: 'Standar (100 Juta)', count: 100_000_000 },
      heavy: { label: 'Berat (250 Juta)', count: 250_000_000 },
    },
  },
  prime: {
    title: 'Prime Trial Division',
    badge: 'Aritmatika Dasar (V8 JIT Optimal)',
    desc: 'Pencarian bilangan prima dengan pembagian berulang. Pada loop aritmatika sederhana ini, V8 TurboFan JS mampu mendekati kecepatan Wasm.',
    unitLabel: 'Jumlah Bilangan Prima',
    loads: {
      light: { label: 'Ringan (250 Ribu)', count: 250_000 },
      medium: { label: 'Standar (1 Juta)', count: 1_000_000 },
      heavy: { label: 'Berat (3 Juta)', count: 3_000_000 },
    },
  },
};

export default function BloodLabSimulator() {
  const [algo, setAlgo] = useState<AlgoType>('hash');
  const [load, setLoad] = useState<LoadLevel>('medium');
  const [running, setRunning] = useState(false);
  const [statusText, setStatusText] = useState('Siap menguji engine');
  const [result, setResult] = useState<BenchResult | null>(null);

  // Implementasi JS untuk FNV-1a 32-bit hash (harus pakai Math.imul agar hasil 32-bit akurat)
  const benchmarkHashJS = (iterasi: number): number => {
    let hash = 2166136261 >>> 0;
    for (let i = 0; i < iterasi; i++) {
      hash = Math.imul(hash ^ (i & 255), 16777619) >>> 0;
      hash = Math.imul(hash ^ ((i >>> 8) & 255), 16777619) >>> 0;
      hash = Math.imul(hash ^ ((i >>> 16) & 255), 16777619) >>> 0;
      hash = Math.imul(hash ^ ((i >>> 24) & 255), 16777619) >>> 0;
    }
    return hash >>> 0;
  };

  // Implementasi JS untuk Prime Trial Division
  const hitungPrimaJS = (batas: number): number => {
    let jumlah = 0;
    for (let n = 2; n <= batas; n++) {
      let prima = true;
      for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
          prima = false;
          break;
        }
      }
      if (prima) jumlah++;
    }
    return jumlah;
  };

  const getMedian = (arr: number[]) => {
    const sorted = [...arr].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  };

  const runBenchmark = async () => {
    setRunning(true);
    setResult(null);
    setStatusText('Memuat modul WebAssembly Blood...');

    await new Promise((r) => setTimeout(r, 60));

    try {
      const wasm = await WebAssembly.instantiateStreaming(fetch('/blood_bench.wasm'));
      const exports = wasm.instance.exports as {
        hitung_prima: (b: number) => number;
        benchmark_hash: (i: number) => number;
      };

      const targetCount = ALGO_CONFIG[algo].loads[load].count;
      const runBlood = algo === 'hash' ? exports.benchmark_hash : exports.hitung_prima;
      const runJS = algo === 'hash' ? benchmarkHashJS : hitungPrimaJS;

      // Warm-up 1x agar JIT & Wasm siap
      setStatusText('Warm-up V8 JIT & Wasm...');
      await new Promise((r) => setTimeout(r, 40));
      const warmBlood = runBlood(10_000) >>> 0;
      const warmJS = runJS(10_000) >>> 0;

      if (warmBlood !== warmJS) {
        throw new Error(`Validasi gagal: hasil Blood (${warmBlood}) != JS (${warmJS})`);
      }

      const bloodTimes: number[] = [];
      const jsTimes: number[] = [];
      let finalOut = 0;

      // Jalankan 5 putaran dan ambil median agar akurat
      for (let r = 1; r <= 5; r++) {
        setStatusText(`Menguji putaran ${r} dari 5...`);
        await new Promise((res) => setTimeout(res, 20));

        const t0 = performance.now();
        finalOut = runBlood(targetCount) >>> 0;
        const t1 = performance.now();
        bloodTimes.push(t1 - t0);

        const t2 = performance.now();
        runJS(targetCount);
        const t3 = performance.now();
        jsTimes.push(t3 - t2);
      }

      const medianBlood = Math.max(getMedian(bloodTimes), 0.1);
      const medianJS = Math.max(getMedian(jsTimes), 0.1);
      const ratio = Number((medianJS / medianBlood).toFixed(2));

      setResult({
        bloodMs: Number(medianBlood.toFixed(1)),
        jsMs: Number(medianJS.toFixed(1)),
        speedup: ratio,
        outputValue: finalOut,
        iterations: targetCount,
      });
      setStatusText('Benchmark selesai • median dari 5 run');
    } catch (err: any) {
      console.error(err);
      setStatusText(err?.message || 'Gagal menjalankan benchmark Wasm');
    } finally {
      setRunning(false);
    }
  };

  const maxMs = result ? Math.max(result.bloodMs, result.jsMs) : 100;
  const bloodBarPct = result ? Math.max((result.bloodMs / maxMs) * 100, 6) : 0;
  const jsBarPct = result ? Math.max((result.jsMs / maxMs) * 100, 6) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-foreground">
      {/* Main Card */}
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        {/* Top Badge */}
        <div className="flex flex-col items-center text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-rose-500 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full">
            <Flame className="h-3.5 w-3.5" /> BLOOD LANG • REAL WASM BENCHMARK
          </span>

          {/* Big Multiplier Display */}
          <div className="pt-2">
            <div className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums">
              {result ? `${result.speedup}×` : '—'}
            </div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mt-1">
              {result
                ? result.speedup >= 1
                  ? 'LEBIH CEPAT DARI JAVASCRIPT'
                  : 'RASIO KECEPATAN VS JS'
                : 'PILIH ALGORITMA & MULAI UJI'}
            </p>
          </div>
        </div>

        {/* Algorithm Switcher Tabs */}
        <div className="grid sm:grid-cols-2 gap-2.5">
          {(Object.keys(ALGO_CONFIG) as AlgoType[]).map((key) => {
            const item = ALGO_CONFIG[key];
            const active = algo === key;
            const Icon = key === 'hash' ? Hash : Cpu;
            return (
              <button
                key={key}
                type="button"
                disabled={running}
                onClick={() => {
                  setAlgo(key);
                  setResult(null);
                  setStatusText('Siap menguji engine');
                }}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-rose-500 bg-rose-500/10'
                    : 'border-border bg-muted/20 hover:bg-muted/40'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs">
                  <Icon className={`h-4 w-4 ${active ? 'text-rose-500' : 'text-muted-foreground'}`} />
                  <span>{item.title}</span>
                </div>
                <p className="text-[11px] text-rose-400 font-mono mt-1">{item.badge}</p>
              </button>
            );
          })}
        </div>

        {/* Comparison Bars */}
        <div className="space-y-4 pt-2">
          {/* Blood Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-rose-500 flex items-center gap-1.5">
                🩸 Blood (WebAssembly u32)
              </span>
              <span className="font-mono">{result ? `${result.bloodMs} ms` : '—'}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-muted/50 overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${bloodBarPct}%` }}
              />
            </div>
          </div>

          {/* JS Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-amber-400 flex items-center gap-1.5">
                ⚡ JavaScript (V8 Engine)
              </span>
              <span className="font-mono">{result ? `${result.jsMs} ms` : '—'}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-muted/50 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${jsBarPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Status & Workload Selector */}
        <div className="flex flex-col items-center space-y-4 pt-2">
          <p className="text-xs text-muted-foreground font-mono">{statusText}</p>

          <div className="flex flex-wrap justify-center gap-2">
            {(Object.keys(ALGO_CONFIG[algo].loads) as LoadLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                disabled={running}
                onClick={() => {
                  setLoad(lvl);
                  setResult(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  load === lvl
                    ? 'border-rose-500 bg-rose-500/15 text-rose-400'
                    : 'border-border text-muted-foreground hover:bg-muted/40'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {ALGO_CONFIG[algo].loads[lvl].label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={runBenchmark}
              disabled={running}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold transition-colors disabled:opacity-60 disabled:cursor-wait"
            >
              <Play className="h-4 w-4" />
              {running ? 'Sedang menguji…' : 'Mulai uji'}
            </button>
            {result && (
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setStatusText('Siap menguji engine');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted/40 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Detail hasil */}
        {result && (
          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-5 text-center">
            <div>
              <dt className="text-[11px] text-muted-foreground">{ALGO_CONFIG[algo].unitLabel}</dt>
              <dd className="font-mono text-lg font-bold tabular-nums">
                {result.outputValue.toLocaleString('id-ID')}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-muted-foreground">
                {algo === 'hash' ? 'Jumlah iterasi' : 'Batas bilangan'}
              </dt>
              <dd className="font-mono text-lg font-bold tabular-nums">
                {result.iterations.toLocaleString('id-ID')}
              </dd>
            </div>
          </dl>
        )}
      </div>

      {/* Penjelasan */}
      <div className="flex gap-3 rounded-xl border border-border bg-muted/20 p-4">
        <Info className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
        <div className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
          <p>{ALGO_CONFIG[algo].desc}</p>
          <p>
            Angka diambil dari median 5 putaran di browser ini. Hasil bisa berbeda tergantung
            perangkat, browser, dan beban sistem. Halaman mungkin tidak merespons selama pengujian.
          </p>
        </div>
      </div>
    </div>
  );
}