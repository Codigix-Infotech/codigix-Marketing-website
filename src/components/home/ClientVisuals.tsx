"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ArrowLeft, Play, Youtube, Video, Instagram } from 'lucide-react';
import Link from 'next/link';
import type { Video as VideoItem } from '@/lib/types';
import { defaultVideos } from '@/lib/defaults';
import { mediaUrl } from '@/lib/config';


/* YouTube IFrame API, loaded once, so a card can tell us when its video has finished. */
let ytApi: Promise<any> | null = null;
function loadYouTubeApi(): Promise<any> {
  if (typeof window === 'undefined') return new Promise(() => {});
  const w = window as any;
  if (w.YT && w.YT.Player) return Promise.resolve(w.YT);
  if (!ytApi) {
    ytApi = new Promise((resolve) => {
      const previous = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(w.YT);
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    });
  }
  return ytApi;
}

/** Muted autoplaying YouTube player that reports when the video ends (or fails to load). */
function YouTubePlayer({ id, title, onEnded }: { id: string; title: string; onEnded: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;

  useEffect(() => {
    let player: any;
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !holder.current) return;
      const el = document.createElement('div');
      holder.current.appendChild(el);
      player = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com',
        videoId: id,
        width: '100%',
        height: '100%',
        playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e: any) => {
            e.target.mute();
            e.target.playVideo();
            const f = holder.current?.querySelector('iframe');
            if (f) f.setAttribute('title', title);
          },
          onStateChange: (e: any) => {
            if (e.data === 0) endedRef.current(); // 0 = ended
          },
          onError: () => endedRef.current(),
        },
      });
    });
    return () => {
      cancelled = true;
      try {
        player?.destroy();
      } catch {
        /* already gone */
      }
    };
  }, [id, title]);

  return <div ref={holder} className="h-full w-full [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0" />;
}

const VideoCard = ({ video, isActive, isPlaying, onActivate, onPlay, onStop, onEnded }: any) => {
  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay();
  };

  const handleClosePlayer = (e: React.MouseEvent) => {
    e.stopPropagation();
    onStop();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onActivate}
      onClick={onActivate}
      className={`snap-center shrink-0 w-[260px] md:w-[250px] rounded-[24px] overflow-hidden transition-all duration-500 cursor-pointer flex flex-col ${isActive
        ? 'bg-white shadow-[0_20px_50px_-15px_rgba(59,130,246,0.3)] ring-2 ring-blue-500 transform -translate-y-2'
        : 'bg-white shadow-md border border-slate-100'
        }`}
    >
      {/* Video Thumbnail / Live YouTube Embed Area - Click Anywhere to Play */}
      <div
        onClick={!isPlaying ? handlePlayClick : undefined}
        className="relative h-[320px] w-full overflow-hidden p-1.5 pb-0 rounded-t-[24px] cursor-pointer group"
      >
        <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-slate-950">

          {isPlaying ? (
            <div className="relative w-full h-full bg-black">
              {video.instagram_id ? (
                <iframe
                  src={`https://www.instagram.com/reel/${video.instagram_id}/embed`}
                  title={video.title}
                  className="w-full h-full object-cover border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <YouTubePlayer id={video.youtube_id} title={video.title} onEnded={onEnded} />
              )}
              {/* Floating Close / Minimize Button */}
              <button
                onClick={handleClosePlayer}
                className="absolute top-2 right-2 z-30 bg-black/70 hover:bg-black text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border border-white/20 shadow-lg transition-transform hover:scale-105"
              >
                ✕ Close
              </button>
            </div>
          ) : (
            <>
              {/* High-res YouTube Thumbnail */}
              {video.instagram_id && !video.thumbnail ? (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1a1053] via-indigo-600 to-[#e20b27] transition-transform duration-700 group-hover:scale-105">
                  <Instagram size={54} className="text-white/25" />
                </div>
              ) : (
                <img width="800" height="1000" loading="lazy" decoding="async"
                  src={mediaUrl(video.thumbnail) || `https://img.youtube.com/vi/${video.youtube_id}/hqdefault.jpg`}
                  alt={video.title}
                  className="object-cover w-full h-full opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
              )}

              {/* Subtle Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* YouTube Shorts Indicator Badge */}
              <div className="absolute top-3 left-3 bg-[#e20b27]/90 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                {video.instagram_id ? <Instagram size={10} /> : <Youtube size={10} fill="white" />}
                <span>{video.instagram_id ? 'Reel' : 'Shorts'}</span>
              </div>

              {/* Duration Badge */}
              {video.duration && (
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-normal px-2 py-0.5 rounded-full border border-white/10">
                  {video.duration}
                </div>
              )}

              {/* Subtle, Compact Play Icon in Center (Non-intrusive) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-black/60 shadow-lg">
                  <Play fill="white" className="text-white ml-0.5" size={15} />
                </div>
              </div>

              {/* Text content over image (bottom) */}
              <div className="absolute left-0 bottom-3 w-full px-4 pointer-events-none">
                <p className="text-pink-300 text-[10px] font-medium mb-0.5 tracking-wider uppercase">{video.category}</p>
                <h3 className="text-white text-sm font-semibold leading-tight drop-shadow-sm">{video.title}</h3>
              </div>
            </>
          )}

        </div>
      </div>

      {/* Bottom Card Content */}
      <div className="p-4 bg-white rounded-b-[24px] flex-1">
        <h4 className="text-[#1a1053] font-semibold text-[13px] mb-0.5">{video.subtitle}</h4>
        <p className="text-slate-500 text-[11px] font-light">{video.description}</p>
      </div>

    </motion.div>
  );
};

export default function ClientVisuals({ videos = defaultVideos }: { videos?: VideoItem[] }) {
  const videosData = videos;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState(videos[0]?.id ?? 0);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const stoppedByUser = useRef(false);

  // Only YouTube videos can report that they have finished, so those form the auto-play queue.
  const queue = videosData.filter((v) => v.youtube_id && !v.instagram_id);

  const centreCard = (id: number) => {
    const box = scrollRef.current;
    const idx = videosData.findIndex((v) => v.id === id);
    const card = box?.children[idx] as HTMLElement | undefined;
    if (box && card) box.scrollTo({ left: card.offsetLeft - (box.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
  };

  const playVideo = (id: number) => {
    stoppedByUser.current = false;
    setActiveVideo(id);
    setPlayingId(id);
    centreCard(id);
  };

  // Plays the next video in the queue (and wraps to the first after the last one).
  const playNext = (fromId: number) => {
    if (!queue.length) return;
    const i = queue.findIndex((v) => v.id === fromId);
    playVideo(queue[(i + 1) % queue.length].id);
  };

  // Start playing (muted) when the section scrolls into view; stop when it leaves.
  useEffect(() => {
    if (inView) {
      if (playingId === null && !stoppedByUser.current && queue.length) playVideo(queue[0].id);
    } else {
      stoppedByUser.current = false;
      if (playingId !== null) setPlayingId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="py-16 bg-[#f8f9ff] overflow-visible relative">
      {/* Background abstract shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-white rounded-full opacity-60 blur-3xl mix-blend-overlay" />
        <div className="absolute top-20 -right-20 w-[600px] h-[600px] bg-blue-100/50 rounded-full opacity-40 blur-3xl mix-blend-overlay" />
      </div>

      <div className=" mx-auto px-4 lg:px-8 2xl:px-16 relative z-10 max-w-[1808px]">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-stretch">

          {/* Left Content */}
          <div className="lg:w-1/3 shrink-0 flex flex-col justify-center relative z-10">
            <motion.div
              initial={{ opacity: 0, transform: "translate(0px, 20px)" }}
              whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs mb-3.5">
                <Video size={13} className="text-[#e20b27] animate-pulse" />
                <span className="text-xs font-semibold text-[#1a1053] tracking-wide">
                  Video &amp; Content Production
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1053] tracking-tight leading-[1.15] mb-4">
                Clear, Engaging <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
                  Business Video
                </span>
              </h2>

              <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed mb-4 max-w-md">
                Video can help explain a product, introduce a service, document an event or communicate a business update. We support planning and production of platform-appropriate video content.
              </p>

              <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed mb-8 max-w-md">
                Interview and founder-led content is produced with consent, and AI-assisted media is disclosed where required.
              </p>

              <div className="flex items-center gap-4">
                <Link href="/video-production" className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a1053] hover:bg-[#25186f] text-white rounded-full font-medium text-sm transition-all shadow-md">
                  <span>Explore Video Services</span> <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Carousel */}
          <div className="lg:w-2/3 w-full relative pt-4 pb-8">

            {/* Top Navigation Controls */}
            <div className="flex justify-between items-center mb-6 pl-2 pr-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-light text-slate-500">Videos play one by one, muted. Click a card to play it.</span>
              </div>

              <div className="flex gap-2 relative z-20">
                <button onClick={() => scroll('left')} aria-label="Previous video" className="w-10 h-10 rounded-full bg-white text-slate-700 shadow-xs flex items-center justify-center hover:bg-blue-50 transition-colors border border-slate-200">
                  <ArrowLeft size={16} />
                </button>
                <button onClick={() => scroll('right')} aria-label="Next video" className="w-10 h-10 rounded-full bg-[#1a1053] text-white shadow-sm flex items-center justify-center hover:bg-[#25186f] transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              // Extra padding gives the lifted active card's ring + shadow room inside the scroll clip; negative margins keep the layout in place
              className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-4 pt-5 pb-10 px-4 -mt-3 -mb-4 -mx-3 [&>:first-child]:ml-auto [&>:last-child]:mr-auto"
            >
              {videosData.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  isActive={activeVideo === video.id}
                  isPlaying={playingId === video.id}
                  onActivate={() => setActiveVideo(video.id)}
                  onPlay={() => playVideo(video.id)}
                  onStop={() => {
                    stoppedByUser.current = true;
                    setPlayingId(null);
                  }}
                  onEnded={() => playNext(video.id)}
                />
              ))}
            </div>

            {/* Bottom Indicators */}
            <div className="flex items-center justify-between mt-4 px-2">
              <div className="flex items-center gap-1.5">
                {videosData.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => playVideo(v.id)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${activeVideo === v.id ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                    aria-label={`Go to video ${v.id}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
                <Youtube size={15} />
                <span>Video &amp; marketing content</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
