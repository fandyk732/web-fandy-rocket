'use client';

import React, { useState } from 'react';
import {
  Play,
  ExternalLink,
  PictureInPicture2,
  X,
  Video,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export interface VideoMateriItem {
  id: string;
  youtubeId: string;
  pertemuan: string;
  title: string;
  lecturer: string;
  description: string;
}

const VIDEO_MATERI_LIST: VideoMateriItem[] = [
  {
    id: 'filsafat-pendidikan-1',
    youtubeId: 'L9ocdplEhbk',
    pertemuan: 'Materi Video',
    title: 'Kuliah Filsafat Pendidikan Islam: Pendidikan dan Pengajaran',
    lecturer: 'R. Ahmad Nur Kholis',
    description:
      'Penjelasan konsep dasar belajar, pengajaran (teaching), pembelajaran (learning), serta karakteristik manusia dewasa.',
  },
  {
    id: 'filsafat-pendidikan-2',
    youtubeId: 'SB9XYiMJe1g',
    pertemuan: 'Rekaman Google Meet',
    title: 'Hubungan Nilai dan Moral dalam Tujuan Pendidikan',
    lecturer: 'R. Ahmad Nur Kholis',
    description:
      'Presentasi tentang hubungan nilai dan moral dalam tujuan pendidikan oleh Kelompok 5.',
  },
];

export default function VideoMateriSection() {
  const [activeVideo, setActiveVideo] = useState<VideoMateriItem>(VIDEO_MATERI_LIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMiniPlayer, setIsMiniPlayer] = useState(false);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);

  const handlePlay = () => {
    setIsPlaying(true);
    if (!watchedIds.includes(activeVideo.id)) {
      setWatchedIds((prev) => [...prev, activeVideo.id]);
    }
  };

  const handleSelectVideo = (video: VideoMateriItem) => {
    setActiveVideo(video);
    setIsPlaying(true);
    if (!watchedIds.includes(video.id)) {
      setWatchedIds((prev) => [...prev, video.id]);
    }
  };

  const thumbnailUrl = `https://i.ytimg.com/vi/${activeVideo.youtubeId}/maxresdefault.jpg`;
  const fallbackThumbUrl = `https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`;
  const youtubeDirectUrl = `https://www.youtube.com/watch?v=${activeVideo.youtubeId}`;

  return (
    <section className="w-full max-w-full rounded-3xl border bg-card shadow-sm overflow-hidden">
      {/* Header Section */}
      <div className="p-4 sm:p-5 md:p-6 border-b bg-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3 min-w-0">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-rose-500/10 text-rose-600 border border-rose-500/20 shrink-0">
            <Video className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 border border-rose-500/20">
                {activeVideo.pertemuan}
              </span>
              {watchedIds.includes(activeVideo.id) && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Diputar
                </span>
              )}
            </div>
            <h2 className="text-sm sm:text-base md:text-lg font-bold text-foreground mt-1 break-words leading-snug">
              {activeVideo.title}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              Dosen: <span className="font-semibold text-foreground">{activeVideo.lecturer}</span>
            </p>
          </div>
        </div>

        {/* Tombol Kontrol */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {isPlaying && (
            <button
              type="button"
              onClick={() => setIsMiniPlayer((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition ${
                isMiniPlayer
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background hover:bg-secondary text-foreground'
              }`}
            >
              <PictureInPicture2 className="h-3.5 w-3.5 shrink-0" />
              <span>{isMiniPlayer ? 'Kembalikan' : 'Mini Player'}</span>
            </button>
          )}

          <a
            href={youtubeDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border bg-background hover:bg-secondary text-foreground text-xs font-semibold transition"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>YouTube</span>
          </a>
        </div>
      </div>

      {/* Body Video Player */}
      <div className="p-4 sm:p-5 md:p-6 space-y-4">
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border shadow-inner">
          {!isPlaying ? (
            /* LITE FACADE THUMBNAIL */
            <button
              type="button"
              onClick={handlePlay}
              aria-label={`Putar video ${activeVideo.title}`}
              className="group relative block w-full h-full overflow-hidden focus:outline-none"
            >
              <img
                src={thumbnailUrl}
                onError={(e) => {
                  e.currentTarget.src = fallbackThumbUrl;
                }}
                alt={activeVideo.title}
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.02] transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

              {/* Tombol Play Center Presisi */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 px-4 text-center">
                <span className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-full bg-rose-600 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-2xl shadow-rose-600/40 group-hover:scale-110 transition-transform">
                  <Play className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 fill-current ml-0.5" />
                </span>
                <span className="max-w-full px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold border border-white/15">
                  Putar penjelasan dosen
                </span>
              </div>
            </button>
          ) : isMiniPlayer ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-slate-300 p-4 text-center">
              <PictureInPicture2 className="h-7 w-7 text-primary" />
              <p className="text-xs sm:text-sm font-medium">
                Video diputar dalam mode Mini-Player di pojok kanan bawah.
              </p>
              <button
                type="button"
                onClick={() => setIsMiniPlayer(false)}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
              >
                Tampilkan Kembali
              </button>
            </div>
          ) : (
            <iframe
              src={embedUrl}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}
        </div>

        {/* Ringkasan Singkat Materi Video */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-secondary/40 border text-xs text-muted-foreground leading-relaxed">
          <BookOpen className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <p className="min-w-0 break-words">{activeVideo.description}</p>
        </div>

        {/* Daftar Video Kuliah (Responsive Grid Mobile -> Desktop) */}
        {VIDEO_MATERI_LIST.length > 1 && (
          <div className="pt-1 space-y-2.5">
            <p className="text-xs font-bold text-foreground">Daftar Video Kuliah:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VIDEO_MATERI_LIST.map((item) => {
                const selected = item.id === activeVideo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectVideo(item)}
                    className={`w-full min-w-0 p-3 rounded-xl border text-left transition flex items-center justify-between gap-2.5 overflow-hidden ${
                      selected
                        ? 'bg-primary/10 border-primary text-foreground'
                        : 'bg-background hover:bg-secondary/50 text-muted-foreground'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-primary truncate">
                        {item.pertemuan}
                      </p>
                      <p className="text-xs font-semibold line-clamp-2 text-foreground leading-snug mt-0.5">
                        {item.title}
                      </p>
                    </div>
                    <Play className="h-4 w-4 shrink-0 text-primary" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* FLOATING MINI-PLAYER (Aman di layar HP kecil) */}
      {isPlaying && isMiniPlayer && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-96 rounded-2xl overflow-hidden border bg-slate-950 shadow-2xl">
          <div className="px-3 py-2 bg-slate-900 text-white flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold truncate">{activeVideo.title}</span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsMiniPlayer(false)}
                title="Perbesar kembali"
                className="p-1 rounded hover:bg-white/10 text-slate-300 hover:text-white"
              >
                <PictureInPicture2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMiniPlayer(false);
                  setIsPlaying(false);
                }}
                title="Tutup video"
                className="p-1 rounded hover:bg-white/10 text-slate-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="aspect-video w-full">
            <iframe
              src={embedUrl}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}