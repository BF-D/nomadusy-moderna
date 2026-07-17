'use client';

import { useEffect, useState } from 'react';

function Mark({ stroke = '#23524A', bar = '#23524A', width = 120, sw = 5.5, cls = { arc: '', bar: '' } }) {
  const x = 100 - sw / 2;
  const y = sw === 5.5 ? 24 : 24;
  return (
    <svg viewBox="0 0 200 200" width={width} aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth={sw}>
        <path className={cls.arc} d="M100,32 A68,68 0 0 0 61,155.7" />
        <path className={cls.arc} d="M100,168 A68,68 0 0 0 139,44.3" />
      </g>
      <rect className={cls.bar} x={x} y={y} width={sw} height={152} fill={bar} />
    </svg>
  );
}

const COLORS = [
  { hex: '#F6F3EE', cls: 'c-latte', name: 'Latte', spec: '#F6F3EE · C3 M3 Y7 K0', use: 'Ground — 55%' },
  { hex: '#E8E0D2', cls: 'c-sabbia', name: 'Sabbia', spec: '#E8E0D2 · C9 M10 Y20 K0', use: 'Panels & cards — 15%' },
  { hex: '#23524A', cls: 'c-verde', name: 'Verde Milano', spec: '#23524A · C82 M45 Y60 K35', use: 'Ink & logo — 18%' },
  { hex: '#98948A', cls: 'c-grigio', name: 'Grigio', spec: '#98948A · C42 M35 Y42 K5', use: 'Support text — 6%' },
  { hex: '#C4674A', cls: 'c-terra', name: 'Terracotta', spec: '#C4674A · C18 M68 Y70 K5', use: 'Accent — 4%' },
  { hex: '#C0A36E', cls: 'c-ottone', name: 'Ottone', spec: '#C0A36E · C25 M32 Y62 K3', use: 'Hardware only — 2%' },
];

export default function Page() {
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const links = document.querySelectorAll('.bar nav a');
    const map = {};
    links.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      (map[id] = map[id] || []).push(a);
    });
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((a) => a.classList.remove('active'));
            (map[e.target.id] || []).forEach((a) => a.classList.add('active'));
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    document.querySelectorAll('section.chapter').forEach((s) => spy.observe(s));

    const rev = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            rev.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => rev.observe(el));

    return () => {
      spy.disconnect();
      rev.disconnect();
    };
  }, []);

  const copyHex = (hex) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).then(
        () => setCopied(hex + ' copied to clipboard'),
        () => setCopied(hex)
      );
    } else {
      setCopied(hex);
    }
  };

  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">
          <Mark width={26} sw={10} />
          <span>Nomadusy</span>
        </a>
        <nav aria-label="Sections">
          <a href="#house">01 House</a>
          <a href="#colour">02 Colour</a>
          <a href="#type">03 Type</a>
          <a href="#mark">04 Mark</a>
          <a href="#image">05 Image</a>
          <a href="#use">06 In Use</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>
              Italian craft,
              <br />
              packed <i>light.</i>
            </h1>
            <p className="sub">
              Nomadusy makes carry goods with the warmth of Italian making and the discipline of
              modern design — bags engineered to disappear on your shoulder and age beautifully in
              your hands.
            </p>
            <div className="meta">
              <span>Designed in Milano</span>
              <span>Carried everywhere</span>
              <span>Est. 2026</span>
            </div>
          </div>
          <div className="hero-panel">
            <svg
              viewBox="0 0 200 200"
              role="img"
              aria-label="Nomadusy mark — one circle broken at two points, crossed by a vertical line"
            >
              <g fill="none" stroke="#23524A" strokeWidth="5.5">
                <path className="arc" d="M100,32 A68,68 0 0 0 61,155.7" />
                <path className="arc" d="M100,168 A68,68 0 0 0 139,44.3" />
              </g>
              <rect className="bmar" x="97.25" y="24" width="5.5" height="152" fill="#23524A" />
            </svg>
            <div className="spec">
              <b>Fig. 01</b> — The mark · Ø 68 · stroke 5.5
            </div>
          </div>
        </section>

        <section className="chapter" id="house">
          <div className="ch-head">
            <span className="n">01</span>
            <span className="t">The House</span>
          </div>
          <div className="split reveal">
            <h2>
              Warm hands, <i>clean lines</i>
            </h2>
            <div>
              <p className="lede">
                Nomadusy sits deliberately between two worlds. From Italy it takes the hand:
                full-grain leather, saddle stitching, the belief that objects should improve with
                use. From modern design it takes the head: honest materials, nothing decorative,
                every gram accounted for.
              </p>
              <p className="lede mt1">
                The result is quiet luxury you can actually travel with — premium without ceremony,
                minimal without coldness.
              </p>
            </div>
          </div>
          <div className="principles reveal">
            <div className="principle">
              <b>Essential</b>
              <span>If it doesn&apos;t earn its weight, it doesn&apos;t board. Features are removed, not added.</span>
            </div>
            <div className="principle">
              <b>Crafted</b>
              <span>Italian materials and stitching — the warmth stays even when the lines are clean.</span>
            </div>
            <div className="principle">
              <b>Engineered</b>
              <span>Specs are part of the beauty: litres, grams, and guarantees printed proudly.</span>
            </div>
          </div>
        </section>

        <section className="chapter" id="colour">
          <div className="ch-head">
            <span className="n">02</span>
            <span className="t">Colour</span>
          </div>
          <h2 className="reveal">
            Verde Milano, warmed by <i>terracotta</i>
          </h2>
          <p className="lede reveal">
            A modern palette with Italian roots: warm neutrals instead of stark white, one deep
            green carrying the brand, terracotta as the human accent, and brass reserved for
            hardware. Tap a chip to copy its hex.
          </p>
          <div className="chips reveal" id="fobs">
            {COLORS.map((c) => (
              <button key={c.hex} className="chip2" onClick={() => copyHex(c.hex)}>
                <span className={'c ' + c.cls} />
                <span className="m">
                  <span className="nm">{c.name}</span>
                  <span className="hx">{c.spec}</span>
                  <span className="use">{c.use}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="copied-note" role="status" aria-live="polite">
            {copied}
          </p>
          <div className="ratio reveal" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="chapter" id="type">
          <div className="ch-head">
            <span className="n">03</span>
            <span className="t">Typography</span>
          </div>
          <h2 className="reveal">
            A serif with character,
            <br />a sans that <i>works</i>
          </h2>
          <p className="lede reveal">
            Fraunces brings the Italian warmth — soft, slightly old-style, confident at display
            sizes. Albert Sans runs the operation: labels, body, specs. The pairing is the brand in
            miniature: craft up front, engineering underneath.
          </p>
          <div className="spec-table reveal">
            <div className="spec-row">
              <div className="spec-role">
                Display<small>Fraunces 420</small>
              </div>
              <div className="s-display">Pack once, wander twice</div>
            </div>
            <div className="spec-row">
              <div className="spec-role">
                Quote<small>Fraunces Italic 420</small>
              </div>
              <div className="s-quote">&ldquo;The best bag is the one you forget you&apos;re carrying.&rdquo;</div>
            </div>
            <div className="spec-row">
              <div className="spec-role">
                Label<small>Albert Sans 600 · tracked +260</small>
              </div>
              <div className="s-label">Collection 01 — Milano</div>
            </div>
            <div className="spec-row">
              <div className="spec-role">
                Body<small>Albert Sans 300 · 17/30</small>
              </div>
              <div className="s-body">
                Body copy is direct and warm — it explains, it never performs. Materials get named,
                weights get stated, and promises stay short enough to keep.
              </div>
            </div>
            <div className="spec-row">
              <div className="spec-role">
                Spec<small>Albert Sans 500/600 · data callouts</small>
              </div>
              <div className="s-spec">
                <b>18 L</b> · 1.2 KG · VACHETTA + CANVAS · <b>LIFETIME REPAIR</b>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter" id="mark">
          <div className="ch-head">
            <span className="n">04</span>
            <span className="t">The Mark</span>
          </div>
          <h2 className="reveal">
            One circle, <i>unchanged</i>
          </h2>
          <p className="lede reveal">
            One true circle crossed by the traveler&apos;s line. In the modern identity it runs
            single-colour by default — Verde Milano on warm neutrals — with terracotta and reversed
            versions for accents and dark surfaces.
          </p>
          <div className="mark-grid reveal">
            <figure>
              <div className="mark-tile mk-latte">
                <Mark stroke="#23524A" bar="#23524A" />
              </div>
              <figcaption className="mark-cap">Primary — Verde Milano on Latte</figcaption>
            </figure>
            <figure>
              <div className="mark-tile mk-sabbia">
                <Mark stroke="#C4674A" bar="#C4674A" />
              </div>
              <figcaption className="mark-cap">Accent — Terracotta on Sabbia</figcaption>
            </figure>
            <figure>
              <div className="mark-tile mk-verde">
                <Mark stroke="#F6F3EE" bar="#F6F3EE" />
              </div>
              <figcaption className="mark-cap">Reversed — Latte on Verde Milano</figcaption>
            </figure>
            <figure>
              <div className="mark-tile mk-terra">
                <Mark stroke="#F6F3EE" bar="#F6F3EE" />
              </div>
              <figcaption className="mark-cap">Campaign — Latte on Terracotta</figcaption>
            </figure>
          </div>
        </section>

        <section className="chapter" id="image">
          <div className="ch-head">
            <span className="n">05</span>
            <span className="t">Image</span>
          </div>
          <h2 className="reveal">
            Daylight, materials, <i>motion</i>
          </h2>
          <p className="lede reveal">
            Photography is shot in natural daylight with honest shadows: material close-ups that
            show grain and stitch, products in real transit — train platforms, apartment doorways,
            cafe floors — and one warm terracotta frame per story. No studios, no staging, no
            filters.
          </p>
          <div className="frames reveal">
            <figure className="frame im1">
              <figcaption>Material close-up · daylight</figcaption>
            </figure>
            <figure className="frame im2">
              <figcaption>In transit · platform 3</figcaption>
            </figure>
            <figure className="frame im3">
              <figcaption>The warm frame · one per story</figcaption>
            </figure>
          </div>
        </section>

        <section className="chapter last" id="use">
          <div className="ch-head">
            <span className="n">06</span>
            <span className="t">In Use</span>
          </div>
          <h2 className="reveal">
            From product page to <i>parcel</i>
          </h2>
          <div className="apps reveal">
            <figure className="app">
              <div className="visual pcard-bg">
                <div className="pcard">
                  <Mark width={54} sw={7} />
                  <div className="pn">Weekender Uno</div>
                  <div className="pd">Vachetta &amp; waxed canvas</div>
                  <hr className="rule" />
                  <div className="specs">
                    <span>
                      18 L<i>volume</i>
                    </span>
                    <span>
                      1.2 kg<i>weight</i>
                    </span>
                    <span>
                      €680<i>lifetime repair</i>
                    </span>
                  </div>
                </div>
              </div>
              <figcaption>Product card — spec-forward, serif name</figcaption>
            </figure>
            <figure className="app">
              <div className="visual icon-bg">
                <div className="icon-row">
                  <div className="appicon">
                    <Mark stroke="#F6F3EE" bar="#F6F3EE" width={84} sw={7} />
                  </div>
                  <div className="appicon small">
                    <Mark stroke="#F6F3EE" bar="#F6F3EE" width={42} sw={8} />
                  </div>
                </div>
              </div>
              <figcaption>App icon &amp; avatar — mark only, no wordmark</figcaption>
            </figure>
            <figure className="app">
              <div className="visual box-bg">
                <div className="mbox">
                  <Mark width={58} sw={7} />
                </div>
              </div>
              <figcaption>Shipping box — Latte board, terracotta tear-strip</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer>
        <div className="fb">
          <Mark width={26} sw={10} />
          <span>Nomadusy</span>
        </div>
        <div className="fn">Moderna — Brand Guidelines · Designed in Milano · 2026</div>
      </footer>
    </>
  );
}
