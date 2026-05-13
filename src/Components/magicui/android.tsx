import { HTMLAttributes, useEffect, useRef } from "react";

export interface AndroidProps extends HTMLAttributes<HTMLDivElement> {
  src?: string; // Image src
  videoSrc?: string;
  youtubeSrc?: string;
}

function getYoutubeEmbedUrl(url: string) {
  if (!url) return '';
  let videoId = '';
  if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1].split('?')[0];
  } else if (url.includes('youtube.com/watch')) {
    const urlParams = new URLSearchParams(new URL(url).search);
    videoId = urlParams.get('v') || '';
  } else if (url.includes('youtube.com/embed/')) {
    return url; 
  }
  return videoId ? `https://www.youtube.com/embed/${videoId}?mute=1&controls=1&rel=0` : url;
}

export default function Android({
  src,
  videoSrc,
  youtubeSrc,
  className = "",
  ...props
}: AndroidProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  const parsedYoutubeSrc = getYoutubeEmbedUrl(youtubeSrc || "");

  return (
    <div
      className={`relative aspect-[280/580] bg-[#E5E5E5] dark:bg-[#404040] rounded-[2.5rem] p-3 shadow-2xl border border-zinc-300 dark:border-zinc-700 flex-shrink-0 ${className}`}
      {...props}
    >
      {/* Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[35%] h-5 bg-[#E5E5E5] dark:bg-[#404040] rounded-b-2xl z-10 flex justify-center items-center">
        <div className="w-12 h-1.5 bg-zinc-300 dark:bg-[#262626] rounded-full mt-1"></div>
      </div>

      {/* Screen Area */}
      <div className="relative w-full h-full bg-black rounded-[1.8rem] overflow-hidden">
        {parsedYoutubeSrc ? (
          <iframe
            src={parsedYoutubeSrc}
            className="absolute top-0 left-0 w-full h-full object-cover"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Video Player"
          ></iframe>
        ) : videoSrc ? (
          <video
            ref={videoRef}
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={videoSrc}
            loop
            muted
            playsInline
          />
        ) : src ? (
          <img
            src={src}
            className="absolute top-0 left-0 w-full h-full object-cover"
            alt="Mobile Content"
          />
        ) : (
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-zinc-500">
            No Content
          </div>
        )}
      </div>
    </div>
  );
}

