import { useEffect, useRef, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import {
  isMediaConfigured,
  MODEL_GLB_URL,
  VIDEO_POSTER,
  VIDEO_URL,
} from "@/config/media";
import type { ModelViewerElement } from "@/types/model-viewer";

const INITIAL_ORBIT = "18deg 78deg auto";

export function Showcase() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          RAVANAHATHA
        </a>
        <nav className="nav" aria-label="Page">
          <a href="#performance">Watch</a>
          <a href="#model">Model</a>
          <a href="#story">Story</a>
        </nav>
      </header>

      <main>
        <Hero />
        <Performance />
        <ModelStage />
        <Story />
      </main>

      <footer className="site-footer">
        <FooterRule />
        <p className="footer-name">RAVANAHATHA</p>
        <p>Voice of the Thar — coconut shell, bamboo, and horsehair.</p>
      </footer>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="dust" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-frame">
        <div className="hero-copy">
          <p className="eyebrow">Rajasthan · The Thar</p>
          <h1 id="hero-title">The Ravanahatha: Voice of the Thar Desert</h1>
          <p className="lede">
            A bowed fiddle of coconut shell, bamboo, and horsehair. Legend places it in
            Ravana’s hands. The desert still plays it in the open air — at fairs, weddings,
            and through the long night of an epic.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#performance">
              Watch Performance
            </a>
            <a className="btn btn-ghost" href="#model">
              Explore 3D Model
            </a>
          </div>
        </div>
        <InstrumentMark />
      </div>
    </section>
  );
}

function Performance() {
  const ready = isMediaConfigured(VIDEO_URL);
  const [broken, setBroken] = useState(false);
  const showPlayer = ready && !broken;

  return (
    <section className="section sheet" id="performance" aria-labelledby="performance-title">
      <div className="wrap">
        <p className="eyebrow">Jaisalmer</p>
        <h2 id="performance-title">A player of the desert</h2>
        <p className="section-lead">
          Horsehair on steel, bells on the bow, and a voice made to carry across sandstone.
          The film is the instrument as it is actually played — upright, outdoors, unhurried.
        </p>
        <figure className="jharokha">
          <div className="jharokha-opening">
            {showPlayer ? (
              <video
                className="stage-video"
                controls
                preload="metadata"
                playsInline
                poster={VIDEO_POSTER}
                src={VIDEO_URL}
                onError={() => setBroken(true)}
              >
                This browser cannot play the performance film.
              </video>
            ) : (
              <div className="media-fallback">
                <div>
                  <p>The performance film is not linked yet.</p>
                  <p>
                    Paste a direct .mp4 address into <code>VIDEO_URL</code> at the top of the
                    media config — or replace the placeholder{" "}
                    <code>YOUR_VIDEO_URL_HERE.mp4</code>.
                  </p>
                </div>
              </div>
            )}
          </div>
        </figure>
        {showPlayer ? (
          <div className="actions">
            <a className="btn btn-gold" href={VIDEO_URL} download="ravanahatha-jaisalmer.mp4">
              <Download aria-hidden="true" />
              Download Video
            </a>
          </div>
        ) : null}
        <p className="caption">
          Ravanahatha player, Jaisalmer, Rajasthan. The little bells on the bow keep time with
          the stroke.
        </p>
      </div>
    </section>
  );
}

function ModelStage() {
  const ready = isMediaConfigured(MODEL_GLB_URL);
  const viewerRef = useRef<ModelViewerElement>(null);
  const [broken, setBroken] = useState(false);
  const [spin, setSpin] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setSpin(!motion.matches);
    apply();
    motion.addEventListener("change", apply);
    let cancelled = false;
    void import("@google/model-viewer").catch(() => {
      if (!cancelled) setBroken(true);
    });
    return () => {
      cancelled = true;
      motion.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !ready) return;
    const onError = () => setBroken(true);
    el.addEventListener("error", onError);
    return () => el.removeEventListener("error", onError);
  }, [ready]);

  function resetView() {
    const el = viewerRef.current;
    if (!el) return;
    el.cameraTarget = "auto auto auto";
    el.fieldOfView = "auto";
    el.cameraOrbit = INITIAL_ORBIT;
  }

  const showViewer = ready && !broken;

  return (
    <section className="section sheet" id="model" aria-labelledby="model-title">
      <div className="wrap">
        <p className="eyebrow">The instrument in the hand</p>
        <h2 id="model-title">Turn the ravanahatha</h2>
        <p className="section-lead">
          Drag to orbit, scroll or pinch to zoom. Neck, coconut shell, bow, and the hanging
          tassels are all in the scan. The wood tone is a studio finish — the file carried
          shape, not pigment.
        </p>
        <div className="jharokha">
          <div className="jharokha-opening">
            {showViewer ? (
              <model-viewer
                ref={viewerRef}
                className="stage-viewer"
                src={MODEL_GLB_URL}
                alt="Interactive 3D model of a ravanahatha, with neck, coconut resonator, bow, and tassels"
                camera-controls
                auto-rotate={spin}
                auto-rotate-delay="400"
                rotation-per-second="16deg"
                camera-orbit={INITIAL_ORBIT}
                shadow-intensity="1"
                shadow-softness="0.85"
                exposure="1.08"
                interaction-prompt="auto"
                touch-action="pan-y"
                loading="eager"
                interpolation-decay="80"
              />
            ) : (
              <div className="media-fallback">
                <div>
                  <p>The 3D model is not available yet.</p>
                  <p>
                    Point <code>MODEL_GLB_URL</code> at a .glb file — a path such as{" "}
                    <code>./ravanahatha.glb</code>, or a hosted link.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        {ready ? (
          <div className="actions">
            {showViewer ? (
              <button className="btn btn-line" type="button" onClick={resetView}>
                <RotateCcw aria-hidden="true" />
                Reset View
              </button>
            ) : null}
            <a className="btn btn-gold" href={MODEL_GLB_URL} download="ravanahatha.glb">
              <Download aria-hidden="true" />
              Download 3D Model (.glb)
            </a>
          </div>
        ) : null}
        <p className="hint">Drag to turn · scroll or pinch to come closer.</p>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section sheet" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <p className="eyebrow">What it carries</p>
        <h2 id="story-title">Three things the desert still remembers</h2>
        <p className="section-lead">
          Not a court relic. A working voice — small enough to walk with, loud enough for a
          courtyard.
        </p>
        <div className="story-grid">
          <article className="story-card">
            <p className="index">01</p>
            <h3>History & Legend</h3>
            <p>
              The name holds a story: Ravana’s hand. He is said to have drawn a bow across a
              stringed coconut shell to please Shiva. Players treat the ravanahatha as one of
              the oldest bowed lutes of the subcontinent, a desert ancestor of the violin that
              travelled west along trade routes. In Rajasthan it never retired indoors.
            </p>
          </article>
          <article className="story-card">
            <p className="index">02</p>
            <h3>Anatomy</h3>
            <p>
              A half coconut shell, skinned with hide, is the resonator. A long bamboo neck
              rises from it, fretless under the fingers. Melody strings run the stick, with
              sympathetic strings beneath that bloom when the note is true. The bow is wood and
              horsehair, often hung with tiny bells, so every stroke keeps time.
            </p>
          </article>
          <article className="story-card">
            <p className="index">03</p>
            <h3>Musical Role</h3>
            <p>
              This is the instrument of the Bhopas, priest-singers who unroll Pabuji ki Phad and
              recite that epic through the night. The ravanahatha is the thread the painting is
              read along — a grainy, singing drone, bow-bells ticking like anklets. Beyond the
              phad it leads weddings, cattle fairs, and street circles across the Thar.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function InstrumentMark() {
  return (
    <svg className="instrument-mark" viewBox="0 0 240 560" aria-hidden="true">
      <path className="wood" d="M176 62 C214 170 208 360 148 512" />
      <path className="hair" d="M168 74 C200 176 194 352 144 492" />
      <circle className="tassel-soft" cx="198" cy="168" r="5" />
      <circle className="tassel" cx="204" cy="248" r="5" />
      <circle className="tassel-soft" cx="196" cy="332" r="4.5" />
      <circle className="tassel" cx="176" cy="412" r="4.5" />
      <path
        className="shell"
        d="M118 36 C128 36 136 46 136 62 L146 418 C148 452 136 478 118 486 C100 478 90 452 92 418 L102 62 C102 46 108 36 118 36 Z"
      />
      <path className="wood" d="M104 48 H132" />
      <path className="wood" d="M108 78 H86" />
      <circle className="wood" cx="78" cy="78" r="7" />
      <path className="wood" d="M110 112 H84" />
      <circle className="wood" cx="76" cy="112" r="6.5" />
      <path className="wood" d="M110 146 H88" />
      <circle className="wood" cx="80" cy="146" r="6" />
      <path className="hair" d="M118 58 L118 452" />
      <path className="wood" d="M96 168 C78 210 70 300 74 390" />
      <circle className="tassel" cx="86" cy="196" r="7" />
      <circle className="tassel-soft" cx="78" cy="232" r="6.5" />
      <circle className="tassel" cx="74" cy="270" r="7" />
      <circle className="tassel-soft" cx="72" cy="310" r="6" />
      <circle className="tassel" cx="74" cy="348" r="6.5" />
      <circle className="tassel-soft" cx="78" cy="384" r="5.5" />
      <ellipse className="shell" cx="118" cy="508" rx="48" ry="36" />
      <ellipse className="wood" cx="118" cy="500" rx="22" ry="14" />
      <path className="wood" d="M104 492 H132" />
    </svg>
  );
}

function FooterRule() {
  return (
    <svg className="footer-rule" viewBox="0 0 640 32" aria-hidden="true">
      <path d="M8 16 H268" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M372 16 H632" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M320 4 L332 16 L320 28 L308 16 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="286" cy="16" r="2.2" fill="currentColor" />
      <circle cx="354" cy="16" r="2.2" fill="currentColor" />
      <path d="M300 16 L308 12 L308 20 Z" fill="var(--color-saffron)" />
      <path d="M340 16 L332 12 L332 20 Z" fill="var(--color-saffron)" />
    </svg>
  );
}
