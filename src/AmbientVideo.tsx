import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from './config/wedding';

interface AmbientVideoProps {
  isMuted: boolean;
}

export default function AmbientVideo({ isMuted }: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const { prenupVideoUrl, prenupPoster } = weddingConfig.media;
  const hasVideo = Boolean(prenupVideoUrl) && !videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay with sound may be blocked; ensure muted fallback plays
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, [hasVideo, isMuted]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#FAFAF5]"
    >
      {hasVideo ? (
        <video
          ref={videoRef}
          src={prenupVideoUrl}
          poster={prenupPoster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="object-cover w-full h-full opacity-45"
        />
      ) : (
        <img
          src={prenupPoster}
          alt=""
          className="object-cover w-full h-full opacity-40"
        />
      )}

      {/* Soft ivory gradient overlay for crisp text legibility across Hero & Story */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF5]/50 via-[#FAFAF5]/35 to-[#FAFAF5]/85" />
    </div>
  );
}
