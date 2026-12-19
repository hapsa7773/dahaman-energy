'use client';
import { useEffect, useState } from 'react';

/** Message posted by public/dhaman-preloader.html when its animation ends. */
const DONE_MESSAGE = 'dhaman:preloader-done';
/** Must match the iframe's CSS opacity transition below. */
const FADE_MS = 1000;
/**
 * Last-resort limit: reveal the site even if the preloader frame never
 * reports back (failed to load, script error...). The frame itself already
 * gives up after 12s, so this only matters if the frame is broken.
 */
const MAX_WAIT_MS = 20000;

/**
 * True once the preloader has finished in the current document. Module
 * state lives exactly as long as the page: a browser refresh or a fresh
 * visit reloads the JS and resets it (so the preloader plays again), while
 * client-side navigation with next/link keeps it. This is a guard on top of
 * the root layout (which already stays mounted across navigations): if this
 * component is ever re-mounted in the same document, it will not replay.
 * Deliberately not sessionStorage, which would survive a refresh.
 */
let playedInThisDocument = false;

declare global {
  interface Window {
    /** Set by the preloader frame when it finishes (see finish() in the HTML). */
    __dahamanPreloaderDone?: boolean;
    /** Set by the gate script in <head> (see preloaderGate.ts). */
    __dahamanSkipPreloader?: boolean;
  }
}

export default function Preloader() {
  // Server render and hydration always see `false` here (fresh document), so
  // this initializer cannot cause a hydration mismatch. It is only `true` on a
  // client-side re-mount, where the overlay must not be shown again.
  const [show, setShow] = useState(() => !playedInThisDocument);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    if (!show) return;
    // This document load came from back/forward or from another page of this
    // site: the gate script already hid the frame, so just remove it.
    if (window.__dahamanSkipPreloader) {
      playedInThisDocument = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from a pre-hydration global
      setShow(false);
      return;
    }
    let revealed = false;
    let removeTimer: number | undefined;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      playedInThisDocument = true;
      document.body.style.overflow = '';
      setFade(true);
      removeTimer = window.setTimeout(() => setShow(false), FADE_MS + 100);
    };

    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data !== DONE_MESSAGE) return;
      reveal();
    };
    window.addEventListener('message', onMsg);

    // The frame can finish before this component hydrates (slow network or
    // device), in which case its postMessage was sent before anyone listened.
    const alreadyDone = window.__dahamanPreloaderDone === true;
    if (!alreadyDone) document.body.style.overflow = 'hidden';
    const earlyTimer = alreadyDone ? window.setTimeout(reveal, 0) : undefined;
    const maxTimer = window.setTimeout(reveal, MAX_WAIT_MS);

    return () => {
      window.removeEventListener('message', onMsg);
      window.clearTimeout(earlyTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
    // Runs once per mount; `show` is read only for its initial value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;
  return (
    <iframe
      src="/dhaman-preloader.html"
      className="dh-preloader"
      title="Loading"
      // The gate script may set src to about:blank before hydration.
      suppressHydrationWarning
      style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0,
        zIndex: 9999, background: '#050505',
        opacity: fade ? 0 : 1, transition: `opacity ${FADE_MS}ms ease`,
        pointerEvents: fade ? 'none' : 'auto',
      }}
    />
  );
}
