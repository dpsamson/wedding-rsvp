import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

interface FloatingPlayerProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  hasVideo: boolean;
  isVideoMuted: boolean;
  onToggleVideoMute: () => void;
}

export default function FloatingPlayer({
  isOpen,
  onToggleOpen,
  hasVideo,
  isVideoMuted,
  onToggleVideoMute,
}: FloatingPlayerProps) {
  return (
    <div className="fixed z-50 bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col items-end gap-2.5 font-sans">
      {/* Prenup Video Mute/Unmute Toggle (only shown when a prenup video URL is set) */}
      {hasVideo && (
        <button
          type="button"
          onClick={onToggleVideoMute}
          aria-label={isVideoMuted ? 'Unmute prenup video' : 'Mute prenup video'}
          className="flex items-center gap-2 px-3.5 h-11 rounded-full bg-[#FAFAF5]/95 backdrop-blur-md text-[#3E5340] text-xs tracking-widest uppercase shadow-lg border border-[#D4AF37]/50 hover:bg-[#f2f1e8] transition-colors"
        >
          {isVideoMuted ? (
            <>
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
              <span className="hidden sm:inline">Video Muted</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4 shrink-0 text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
              <span className="hidden sm:inline">Video Sound On</span>
            </>
          )}
        </button>
      )}

      {/* Expandable Spotify Playlist Player (48px header + 352px embed = 400px, no clipping) */}
      <motion.div
        animate={{
          height: isOpen ? 400 : 48,
          width: isOpen ? 300 : 48,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="max-w-[calc(100vw-2rem)] overflow-hidden bg-[#FAFAF5]/95 backdrop-blur-md rounded-2xl shadow-2xl border border-[#D4AF37]/50 flex flex-col"
      >
        <button
          type="button"
          onClick={onToggleOpen}
          aria-label={isOpen ? 'Close wedding playlist' : 'Open wedding playlist'}
          className="flex items-center justify-between w-full h-12 px-3.5 shrink-0 text-[#3E5340] transition-colors hover:bg-[#e6e6df]/60"
        >
          {isOpen ? (
            <>
              <span className="text-xs font-medium tracking-widest uppercase">Wedding Playlist</span>
              <span className="text-base leading-none">✕</span>
            </>
          ) : (
            <span className="mx-auto text-lg leading-none" aria-hidden="true">🎵</span>
          )}
        </button>

        <div className="w-full h-[352px] shrink-0">
          <iframe
            title="Wedding Spotify Playlist"
            src={weddingConfig.media.spotifyEmbedUrl}
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="border-none"
          />
        </div>
      </motion.div>
    </div>
  );
}
