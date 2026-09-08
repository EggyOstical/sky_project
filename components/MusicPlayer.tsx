'use client';

import { useState, useEffect, useRef } from 'react';
import { Music, X, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ChevronDown } from 'lucide-react';

interface Track {
  title: string;
  artist: string;
  src: string;       
  color: string;
}

const TRACKS: Track[] = [
  {
    title:  'Lofi Study Beats',
    artist: 'ChillHop Essentials',
    src:    'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
    color:  'oklch(0.48 0.22 255)',
  },
  {
    title:  'Coffee Shop Vibes',
    artist: 'Ambient Works',
    src:    'https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8a73467.mp3',
    color:  'oklch(0.55 0.18 220)',
  },
  {
    title:  'Focus Flow',
    artist: 'Deep Work Sessions',
    src:    'https://cdn.pixabay.com/audio/2022/01/18/audio_d0c6ff1bdb.mp3',
    color:  'oklch(0.52 0.2 240)',
  },
];

/* Animated vinyl disc */
function Disc({ playing, color }: { playing: boolean; color: string }) {
  return (
    <div
      className="relative w-14 h-14 rounded-full shrink-0"
      style={{
        background: `conic-gradient(from 0deg, #1a1a2e, #16213e, #0f3460, ${color}, #0f3460, #16213e, #1a1a2e)`,
        animation: playing ? 'spin 4s linear infinite' : 'none',
        boxShadow: playing ? `0 0 16px ${color}60` : 'none',
        transition: 'box-shadow 0.4s ease',
      }}
    >
      {/* Center hole */}
      <div className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-background border-2"
           style={{ borderColor: color, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', position: 'absolute' }} />
    </div>
  );
}

/* Progress bar */
function ProgressBar({
  current, duration, onChange,
}: { current: number; duration: number; onChange: (v: number) => void }) {
  const pct = duration > 0 ? (current / duration) * 100 : 0;
  const fmt  = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  return (
    <div className="w-full">
      <input
        type="range" min={0} max={duration || 100} value={current} step={0.5}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1 rounded-full cursor-pointer accent-primary"
        style={{ accentColor: TRACKS[0].color }}
      />
      <div className="flex justify-between mt-1">
        <span className="text-[10px] font-mono text-muted-foreground">{fmt(current)}</span>
        <span className="text-[10px] font-mono text-muted-foreground">{fmt(duration)}</span>
      </div>
    </div>
  );
}

export default function MusicPlayer() {
  const audioRef             = useRef<HTMLAudioElement>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [open, setOpen]     = useState(false);
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration,   setDuration]   = useState(0);
  const [volume,     setVolume]     = useState(0.6);
  const [muted,      setMuted]      = useState(false);
  const [mounted,    setMounted]    = useState(false);

  const track = TRACKS[trackIdx];

  /* Show intro popup after 1.2s */
  useEffect(() => {
    const t = setTimeout(() => setShowIntro(true), 1200);
    return () => clearTimeout(t);
  }, []);

  /* Sync volume */
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  /* When track changes, reload and maybe autoplay */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    if (playing) audio.play().catch(() => {});
  }, [trackIdx]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else         { audio.play().catch(() => {}); setPlaying(true); }
  };

  const prev = () => setTrackIdx(i => (i - 1 + TRACKS.length) % TRACKS.length);
  const next = () => setTrackIdx(i => (i + 1) % TRACKS.length);

  const handleAccept = () => {
    setShowIntro(false);
    setOpen(true);
    setTimeout(() => {
      audioRef.current?.play().catch(() => {});
      setPlaying(true);
    }, 300);
  };

  const handleDecline = () => setShowIntro(false);

  if (!mounted) return null;

  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={track.src}
        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
        onEnded={next}
        preload="none"
      />

      {/* Intro Popup */}
      {showIntro && (
        <div
          className="fixed inset-0 z-100 flex items-end sm:items-center justify-center sm:justify-end p-6 sm:pr-8 sm:pb-8"
          style={{ backdropFilter: 'blur(2px)', background: 'oklch(0 0 0 / 0.15)' }}
        >
          <div
            className="glass rounded-2xl p-6 w-80 shadow-2xl"
            style={{
              borderColor: `${track.color}40`,
              animation: 'fade-up 0.45s cubic-bezier(0.22,1,0.36,1) both',
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${track.color}20`, border: `1px solid ${track.color}40` }}
                >
                  <Music className="w-5 h-5" style={{ color: track.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Soundtrack</p>
                  <p className="text-xs text-muted-foreground">for better experience</p>
                </div>
              </div>
              <button onClick={handleDecline} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Track preview */}
            <div
              className="rounded-xl p-4 mb-4 flex items-center gap-3"
              style={{ background: `${track.color}10`, border: `1px solid ${track.color}20` }}
            >
              <Disc playing={false} color={track.color} />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
                <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                <div className="flex gap-0.5 mt-2">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="w-0.5 rounded-full"
                      style={{
                        height: `${8 + Math.sin(i * 1.3) * 6}px`,
                        background: track.color,
                        opacity: 0.6,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              Muốn bật nhạc nền trong khi xem portfolio không?
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.02]"
                style={{ background: track.color, boxShadow: `0 4px 16px ${track.color}50` }}
              >
                Bật nhạc 🎵
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 py-2.5 rounded-lg text-sm font-medium border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
              >
                Bỏ qua
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Mini Player button */}
      {!showIntro && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

          {/* Expanded Player Panel */}
          {open && (
            <div
              className="glass rounded-2xl p-5 w-72 shadow-2xl"
              style={{
                borderColor: `${track.color}40`,
                animation: 'fade-up 0.35s cubic-bezier(0.22,1,0.36,1) both',
              }}
            >
              {/* Top row */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Now Playing</span>
                <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Track info + disc */}
              <div className="flex items-center gap-4 mb-5">
                <Disc playing={playing} color={track.color} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{track.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                  {/* Playlist indicator */}
                  <div className="flex gap-1 mt-2">
                    {TRACKS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setTrackIdx(i); }}
                        className="w-5 h-1 rounded-full transition-all"
                        style={{ background: i === trackIdx ? track.color : 'oklch(0.8 0 0)' }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Progress */}
              <ProgressBar current={currentTime} duration={duration} onChange={v => {
                if (audioRef.current) audioRef.current.currentTime = v;
                setCurrentTime(v);
              }} />

              {/* Controls */}
              <div className="flex items-center justify-between mt-4">
                {/* Volume */}
                <button onClick={() => setMuted(m => !m)} className="text-muted-foreground hover:text-foreground transition-colors">
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Prev Play Next */}
                <div className="flex items-center gap-3">
                  <button onClick={prev} className="text-muted-foreground hover:text-foreground transition-colors">
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button
                    onClick={togglePlay}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
                    style={{ background: track.color, boxShadow: `0 4px 16px ${track.color}50` }}
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-0.5" />}
                  </button>
                  <button onClick={next} className="text-muted-foreground hover:text-foreground transition-colors">
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>

                {/* Volume slider */}
                <input
                  type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume}
                  onChange={e => { setVolume(Number(e.target.value)); setMuted(false); }}
                  className="w-14 h-1 rounded-full cursor-pointer"
                  style={{ accentColor: track.color }}
                />
              </div>
            </div>
          )}

          {/* FAB Button */}
          <button
            onClick={() => setOpen(o => !o)}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110 relative"
            style={{
              background: track.color,
              boxShadow: playing
                ? `0 0 0 0 ${track.color}60, 0 4px 20px ${track.color}60`
                : `0 4px 16px ${track.color}50`,
              animation: playing ? 'pulse-ring 2s ease-out infinite' : 'none',
            }}
            aria-label="Music player"
          >
            <Music className="w-5 h-5" />
            {/* Playing indicator dot */}
            {playing && (
              <span
                className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                style={{ background: 'oklch(0.7 0.2 145)' }}
              />
            )}
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 ${track.color}60, 0 4px 20px ${track.color}60; }
          70%  { box-shadow: 0 0 0 10px ${track.color}00, 0 4px 20px ${track.color}60; }
          100% { box-shadow: 0 0 0 0  ${track.color}00, 0 4px 20px ${track.color}60; }
        }
      `}</style>
    </>
  );
}
