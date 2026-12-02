'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';

export function VideoBackground({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  async function togglePlayback() {
    const element = video.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    if (!element.hasAttribute('src')) element.src = src;
    try {
      await element.play();
    } catch {
      setUnavailable(true);
    }
  }

  return (
    <figure className="hero-media">
      <div className="hero-media-visual">
        <Image src={poster} alt="Islamabad at dusk with an illustrative market chart" fill priority unoptimized sizes="100vw" />
        <video ref={video} className={`hero-video${playing ? ' is-playing' : ''}`} muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => { setPlaying(false); setUnavailable(true); }} />
      </div>
      <figcaption className="site-width">
        <span>Islamabad · Market illustration</span>
        {unavailable ? <span role="status">Motion unavailable</span> : (
          <button type="button" onClick={togglePlayback}>
            {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Pause motion' : 'Play motion'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
