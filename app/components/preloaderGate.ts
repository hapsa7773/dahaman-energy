/**
 * Preloader gate: decides, per document load, whether the preloader plays.
 *
 * It is an inline <script> in the root layout's <head>, so it runs while the
 * HTML is being parsed: before React, and even if React never hydrates.
 * That matters because a page that fails to hydrate turns every next/link
 * into a plain <a>, so each internal click becomes a full document load.
 * (This happened with `next dev` opened from 127.0.0.1 or a LAN IP that was
 * not in allowedDevOrigins: Next blocked its dev scripts, the page never
 * hydrated, and every navbar click replayed the preloader.)
 *
 * The browser itself reports how the current document was loaded
 * (Navigation Timing API), so nothing is stored between loads:
 *   reload        (F5 / Ctrl+R / refresh button)          -> play
 *   navigate      from another site, typed URL, bookmark  -> play
 *   navigate      from a page of this same site           -> skip
 *   back_forward  (browser back / forward buttons)        -> skip
 *
 * Normal internal navigation is client-side (next/link) and never reloads
 * the document, so the preloader (mounted once in the root layout) is not
 * shown again in the first place; this gate is the safety net for any
 * full-document load that does happen.
 *
 * On "skip" it adds `dh-skip-preloader` to <html> (CSS below hides the frame
 * before first paint), sets window.__dahamanSkipPreloader for the React
 * component, and points the frame at about:blank so the 700 KB animation is
 * not loaded in the background.
 */
export const PRELOADER_GATE_STYLE =
  "html.dh-skip-preloader iframe.dh-preloader{display:none!important}";

export const PRELOADER_GATE_SCRIPT = `(function(){try{
var type="navigate";
var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
if(nav&&nav.type){type=nav.type;}
else if(performance.navigation){var t=performance.navigation.type;type=t===1?"reload":t===2?"back_forward":"navigate";}
var fromThisSite=false;
try{fromThisSite=!!document.referrer&&new URL(document.referrer).origin===location.origin;}catch(e){}
var skip=type==="back_forward"||(type==="navigate"&&fromThisSite);
if(!skip)return;
window.__dahamanSkipPreloader=true;
var root=document.documentElement;
root.classList.add("dh-skip-preloader");
var stop=function(){var f=document.querySelector("iframe.dh-preloader");if(f&&f.getAttribute("src")!=="about:blank"){f.setAttribute("src","about:blank");}return !!f;};
if(window.MutationObserver){var mo=new MutationObserver(function(){if(stop())mo.disconnect();});mo.observe(root,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",function(){stop();mo.disconnect();});}
}catch(e){}})();`;
