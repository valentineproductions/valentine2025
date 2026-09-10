'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

function prepareVideo(video) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.controls = false;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', 'true');
}

function tryPlay(video) {
  if (!video) return Promise.resolve();
  prepareVideo(video);
  return video.play().catch(() => {});
}

function HomeVideo({ homePageData }) {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const fadedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return undefined;

    prepareVideo(video);
    gsap.set(video, { opacity: 0 });

    const fadeIn = (delay = 0) => {
      if (fadedRef.current) return;
      fadedRef.current = true;
      section.classList.add('videoReady');
      gsap.to(video, {
        opacity: 1,
        delay,
        duration: 7,
        ease: 'power1.inOut',
      });
    };

    const startPlayback = (fromGesture = false) => {
      tryPlay(video).then(() => {
        if (!video.paused) fadeIn(fromGesture ? 0 : 4);
      });
    };

    const unlock = () => {
      startPlayback(true);
      if (!video.paused) detachUnlock();
    };

    const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown', 'wheel'];
    const scrollRoots = [window, document.querySelector('.homePage .container')].filter(Boolean);

    const attachUnlock = () => {
      unlockEvents.forEach((type) => {
        window.addEventListener(type, unlock, { capture: true, passive: true });
      });
      scrollRoots.forEach((root) => {
        root.addEventListener('scroll', unlock, { capture: true, passive: true });
      });
    };

    const detachUnlock = () => {
      unlockEvents.forEach((type) => {
        window.removeEventListener(type, unlock, { capture: true });
      });
      scrollRoots.forEach((root) => {
        root.removeEventListener('scroll', unlock, { capture: true });
      });
    };

    const handleReady = () => {
      startPlayback(false);
      if (video.readyState >= 2) fadeIn(4);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') startPlayback(false);
    };

    if (video.readyState >= 2) {
      handleReady();
    } else {
      video.addEventListener('loadeddata', handleReady);
      video.addEventListener('canplay', handleReady);
    }

    video.addEventListener('playing', () => {
      fadeIn(0);
      detachUnlock();
    });

    document.addEventListener('visibilitychange', handleVisibility);
    attachUnlock();
    startPlayback(false);

    return () => {
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('canplay', handleReady);
      document.removeEventListener('visibilitychange', handleVisibility);
      detachUnlock();
    };
  }, [homePageData]);

  // Use the asset URL as-is from Sanity - don't construct .webm (Sanity only stores the uploaded format)
  const defaultVideoUrl = "https://cdn.sanity.io/files/m2vd2mbt/production/553b5f5b07875eee33eea3f5988c241b00237e50.mp4";
  const videoUrl = homePageData?.homeVideo1?.asset?.url || defaultVideoUrl;

  return (
    <section ref={sectionRef} className="homeVideo">
      <video
        ref={videoRef}
        className="videos"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        style={{ opacity: 0 }}
      >
        <source src={videoUrl} type={videoUrl.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
      </video>
    </section>
  );
}

export default HomeVideo;
