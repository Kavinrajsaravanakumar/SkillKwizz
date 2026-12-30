"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(true);

  return (
    <div className="relative">
      <video
        ref={videoRef}
        aria-label="SkillKwiz company introduction"
        className="block w-full aspect-video rounded-lg"
        controls
        playsInline
        preload="metadata"
        poster="/images/aboutpage/about_video-poster.jpg"
        onPlay={() => setShowPlay(false)}
        onEnded={() => setShowPlay(true)}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {showPlay && (
        <button
          type="button"
          aria-label="Play SkillKwiz introduction"
          className="absolute inset-0 m-auto flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#00418d] text-white shadow-lg hover:bg-[#335f92] focus-visible:ring-4 focus-visible:ring-white"
          onClick={() => {
            const video = videoRef.current;
            video?.focus();
            video?.play().catch(() => setShowPlay(true));
          }}
        >
          <Play className="w-1/2 h-1/2 ml-1" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
