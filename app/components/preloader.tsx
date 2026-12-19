'use client';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data !== 'dhaman:preloader-done') return;
      setFade(true);
      document.body.style.overflow = '';
      setTimeout(() => setShow(false), 1100);
    };
    window.addEventListener('message', onMsg);
    return () => {
      window.removeEventListener('message', onMsg);
      document.body.style.overflow = '';
    };
  }, []);

  if (!show) return null;
  return (
    <iframe
      src="/dhaman-preloader.html"
      title="Loading"
      style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0,
        zIndex: 9999, background: '#050505',
        opacity: fade ? 0 : 1, transition: 'opacity 1s ease',
        pointerEvents: fade ? 'none' : 'auto',
      }}
    />
  );
}