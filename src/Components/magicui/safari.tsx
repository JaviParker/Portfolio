import { HTMLAttributes, useEffect, useRef } from "react";

export interface SafariProps extends HTMLAttributes<HTMLDivElement> {
  url?: string;
  imageSrc?: string;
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

export function Safari({
  url,
  imageSrc,
  videoSrc,
  youtubeSrc,
  className = "",
  ...props
}: SafariProps) {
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
      className={`relative flex flex-col bg-[#E5E5E5] dark:bg-[#404040] rounded-xl overflow-hidden shadow-2xl border border-zinc-300 dark:border-zinc-700 ${className}`}
      {...props}
    >
      {/* Top Bar */}
      <div className="flex items-center px-4 py-2 bg-[#E5E5E5] dark:bg-[#404040] space-x-2">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        {/* Address Bar */}
        <div className="mx-4 flex-grow flex items-center justify-center h-6 bg-white dark:bg-[#262626] rounded text-xs text-zinc-500 max-w-md overflow-hidden text-ellipsis whitespace-nowrap px-2">
          {url || "https://example.com"}
        </div>
      </div>

      {/* Content Area */}
      <div className="relative w-full flex-grow bg-black pb-[56.25%] overflow-hidden">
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
        ) : imageSrc ? (
          <img
            src={imageSrc}
            className="absolute top-0 left-0 w-full h-full object-cover"
            alt="Browser content"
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