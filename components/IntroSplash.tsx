import IntroController from "./IntroController";
import { INTRO_ENABLED, INTRO_SEEN_KEY } from "@/lib/site";

const INTRO_LOGO = "/intro/logo-intro.webp";

/**
 * Runs before first paint. The overlay is hidden by default (CSS) and only shown when this
 * script adds `fg-intro-active` to <html>, so if JS is off or this fails, nobody is stuck
 * behind a black screen.
 *
 * When it plays:
 * - Home page: every time the visitor arrives from outside – a link from Google/Instagram/
 *   WhatsApp, a typed address, or a refresh (reload).
 * - Other pages: only the first page of the browser session (as before).
 * - Never while browsing inside the site: clicking "Home" or the logo on another page (a full
 *   page load here, because home has its own root layout – same-origin referrer) or going
 *   back/forward.
 * - `?intro` in the URL always forces it.
 */
const BOOT = `(function(){try{var d=document.documentElement,l=location;
var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0],t=nav?nav.type:"navigate";
var inside=t==="back_forward"||(t==="navigate"&&!!document.referrer&&document.referrer.indexOf(l.origin+"/")===0);
var home=l.pathname==="/";
var seen=!!sessionStorage.getItem(${JSON.stringify(INTRO_SEEN_KEY)});
if(/[?&]intro\\b/.test(l.search)||(!inside&&(home||!seen))){d.classList.add("fg-intro-active");window.__fgIntroT0=performance.now();}
}catch(e){}})();`;

/**
 * Runs right after the overlay markup. The black overlay already covers the page, but the
 * choreography stays paused until the logo is downloaded AND decoded: the GPU animates the
 * logo layer on its own, and an image that arrives later would only be painted into that layer
 * once the busy main thread gets to it (the logo stayed invisible). Starts anyway after 2.5 s.
 */
const GO = `(function(){var d=document.documentElement;if(!d.classList.contains("fg-intro-active"))return;var done=0;function go(){if(done)return;done=1;d.classList.add("fg-intro-go");}var i=document.querySelector(".fg-intro__logo img");setTimeout(go,2500);if(!i)return go();var ready=function(){i.decode?i.decode().then(go,go):go();};if(i.complete)ready();else{i.addEventListener("load",ready);i.addEventListener("error",go);}})();`;

/**
 * Luxury intro: a scissors cuts the black screen in half, the halves part, the logo rises
 * out of the dark with a silver shine and hairline ornaments, then everything fades to the
 * (already loaded) site. No buttons, no interaction. Toggle with INTRO_ENABLED in lib/site.ts.
 */
export default function IntroSplash() {
  if (!INTRO_ENABLED) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <div id="fg-intro" className="fg-intro" aria-hidden="true">
        {/* stage: revealed when the halves part */}
        <div className="fg-intro__stage">
          <div className="fg-intro__glow" />
          <svg className="fg-intro__rings" viewBox="0 0 200 200">
            <circle className="fg-intro__ring fg-intro__ring--outer" cx="100" cy="100" r="96" pathLength={1} />
            <circle className="fg-intro__ring fg-intro__ring--dots" cx="100" cy="100" r="88" />
          </svg>
          <span className="fg-intro__hair fg-intro__hair--top" />
          <span className="fg-intro__hair fg-intro__hair--bottom" />
          <div className="fg-intro__logo">
            <img src={INTRO_LOGO} alt="" width={1100} height={560} />
            <span className="fg-intro__shine" style={{ ["--fg-logo" as string]: `url(${INTRO_LOGO})` }}>
              <span className="fg-intro__shine-band" />
            </span>
            <svg className="fg-intro__corners" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 14V0H14" />
              <path d="M86 0H100V14" />
              <path d="M100 86V100H86" />
              <path d="M14 100H0V86" />
            </svg>
          </div>
        </div>

        {/* the two halves of the screen that get cut apart */}
        <div className="fg-intro__half fg-intro__half--top" />
        <div className="fg-intro__half fg-intro__half--bottom" />

        {/* the cut: a hairline that trails behind the scissors */}
        <div className="fg-intro__cut">
          <div className="fg-intro__runner">
            <span className="fg-intro__line" />
            <svg className="fg-intro__scissors" viewBox="0 0 124 60">
              <g className="fg-intro__blade fg-intro__blade--a">
                <circle cx="22" cy="16" r="10" pathLength={1} />
                <path d="M30.5 20.5 L68 30" pathLength={1} />
                <path d="M68 29 C86 28 104 30 120 35 C102 35.5 86 34 68 32 Z" pathLength={1} />
              </g>
              <g className="fg-intro__blade fg-intro__blade--b">
                <circle cx="22" cy="44" r="10" pathLength={1} />
                <path d="M30.5 39.5 L68 30" pathLength={1} />
                <path d="M68 31 C86 32 104 30 120 25 C102 24.5 86 26 68 28 Z" pathLength={1} />
              </g>
              <circle className="fg-intro__pivot" cx="68" cy="30" r="2.2" />
            </svg>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: GO }} />
      <IntroController />
    </>
  );
}
