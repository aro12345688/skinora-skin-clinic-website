'use client'
import { useEffect, useState } from 'react'

const STATS = [
  { value: '5000+', label: 'Happy Clients' },
  { value: '15+',   label: 'Treatments' },
  { value: '10+',   label: 'Years Experience' },
]

const PHOTOS = [
  { src: '/vip1.jpg', alt: 'Guests at the Skinora clinic' },
  { src: '/vip2.jpg', alt: 'Skinora clinic event' },
  { src: '/vip3.jpg', alt: 'Guests celebrating at Skinora' },
  { src: '/vip4.jpg', alt: 'The Skinora team with clients' },
  { src: '/vip5.jpg', alt: 'Inside the Skinora clinic' },
]

const SLIDE_MS = 4500

export default function Hero({ onBook }: { onBook: () => void }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  // Auto-advance the photos; stops while hovered/focused and for reduced-motion users.
  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setCurrent(c => (c + 1) % PHOTOS.length), SLIDE_MS)
    return () => window.clearInterval(id)
  }, [paused])

  return (
    <>
      <style>{`
        .hero2 {
          position: relative;
          min-height: 100svh;
          padding: 7.5rem 2rem 4rem;
          display: flex;
          align-items: center;
          overflow: hidden;
          background:
            radial-gradient(60% 55% at 85% 30%, rgba(232,168,152,0.35) 0%, rgba(232,168,152,0) 70%),
            radial-gradient(50% 50% at 5% 90%, rgba(242,212,206,0.7) 0%, rgba(242,212,206,0) 70%),
            var(--cream);
        }
        .hero2-grid {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .hero2-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.45rem 1rem;
          border-radius: 999px;
          background: rgba(255,255,255,0.7);
          border: 1px solid var(--light-blush);
          color: var(--rose);
          font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 500;
        }
        .hero2-h1 {
          font-size: clamp(3rem, 6.2vw, 5.6rem);
          font-weight: 300;
          line-height: 1.02;
          color: var(--dark);
          margin: 1.4rem 0 1.4rem;
        }
        .hero2-h1 em {
          font-style: italic; font-weight: 600;
          background: var(--grad);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          padding-right: 0.08em;
        }
        .hero2-copy { color: #5a4444; max-width: 470px; line-height: 1.8; font-size: 1.02rem; }
        .hero2-btns { display: flex; gap: 0.9rem; flex-wrap: wrap; margin: 2.2rem 0 2.6rem; }
        .hero2-outline {
          padding: 0.9rem 2rem; border-radius: 40px; font-size: 0.9rem; letter-spacing: 0.04em;
          border: 1.5px solid var(--dark); color: var(--dark); text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }
        .hero2-outline:hover { background: var(--dark); color: white; }
        .hero2-stats { display: flex; gap: 2.2rem; flex-wrap: wrap; }
        .hero2-stat + .hero2-stat { padding-left: 2.2rem; border-left: 1px solid var(--light-blush); }

        /* Photo stage */
        .hero2-stage { position: relative; width: 100%; max-width: 480px; justify-self: center; }
        .hero2-frame {
          position: relative;
          aspect-ratio: 4 / 5;
          border-radius: 28px;
          overflow: hidden;
          background: var(--light-blush);
          box-shadow: 0 30px 80px -20px rgba(120,50,55,0.35);
        }
        .hero2-slide { position: absolute; inset: 0; transition: opacity 1s ease; }
        /* Soft blurred copy fills any gap, the sharp photo on top is shown whole (contain = never cropped). */
        .hero2-slide .bg { position: absolute; inset: -20px; width: calc(100% + 40px); height: calc(100% + 40px); object-fit: cover; filter: blur(24px) saturate(1.1); opacity: 0.6; }
        .hero2-slide .fg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
        .hero2-badge {
          position: absolute; z-index: 2;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(10px);
          border-radius: 18px;
          padding: 0.85rem 1.1rem;
          box-shadow: 0 12px 32px -12px rgba(120,50,55,0.35);
          display: flex; align-items: center; gap: 0.7rem;
        }
        .hero2-badge-rating { left: -2rem; bottom: 5.5rem; }
        .hero2-badge-years  { right: -1.5rem; top: 2.5rem; }
        .hero2-thumbs { display: flex; gap: 0.6rem; justify-content: center; margin-top: 1.1rem; }
        .hero2-thumb {
          width: 54px; aspect-ratio: 4 / 5; border-radius: 10px; overflow: hidden; padding: 0;
          border: 2px solid transparent; background: var(--light-blush); cursor: pointer;
          opacity: 0.55; transition: opacity 0.25s, border-color 0.25s, transform 0.25s;
        }
        .hero2-thumb img { width: 100%; height: 100%; object-fit: contain; display: block; }
        .hero2-thumb:hover { opacity: 0.9; }
        .hero2-thumb[aria-current="true"] { opacity: 1; border-color: var(--rose); transform: translateY(-2px); }
        .hero2-thumb:focus-visible { outline: 2px solid var(--rose); outline-offset: 2px; }

        .hero2-in { animation: hero2-in 0.9s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes hero2-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .hero2-in { animation: none; }
          .hero2-slide { transition: none; }
        }

        @media (max-width: 900px) {
          .hero2 { padding: 6.5rem 1.25rem 3rem; }
          .hero2-grid { grid-template-columns: 1fr; gap: 2.5rem; text-align: center; }
          .hero2-copy { margin: 0 auto; }
          .hero2-btns, .hero2-stats { justify-content: center; }
          .hero2-stage { max-width: 380px; }
          .hero2-badge-rating { left: -0.75rem; bottom: 4.5rem; }
          .hero2-badge-years  { right: -0.75rem; top: 1.5rem; }
        }
        @media (max-width: 640px) {
          .hero2-h1 { font-size: 2.9rem; }
          .hero2-eyebrow { font-size: 0.62rem; letter-spacing: 0.12em; }
          .hero2-btns { flex-direction: column; align-items: stretch; max-width: 320px; margin-left: auto; margin-right: auto; }
          .hero2-outline { text-align: center; }
          .hero2-stats { gap: 1.2rem; }
          .hero2-stat + .hero2-stat { padding-left: 1.2rem; }
          .hero2-stage { max-width: 320px; }
          .hero2-badge { padding: 0.6rem 0.8rem; border-radius: 14px; }
          .hero2-thumb { width: 44px; }
        }
      `}</style>

      <section id="home" className="hero2">
        <div className="hero2-grid">
          {/* ── Text ── */}
          <div className="hero2-in">
            <span className="hero2-eyebrow">
              <span aria-hidden="true">✦</span> Chennai&apos;s Premium Skin &amp; Beauty Clinic
            </span>

            <h1 className="font-serif hero2-h1">
              Reveal Your<br />
              <em>Radiant Skin</em>
            </h1>

            <p className="hero2-copy">
              Advanced skin treatments and luxury beauty enhancements tailored for you — guided by
              Geetha and a dedicated team of specialists.
            </p>

            <div className="hero2-btns">
              <button onClick={onBook} className="btn-grad" style={{ padding: '0.95rem 2.2rem', fontSize: '0.9rem' }}>
                Book a Consultation
              </button>
              <a href="#services" className="hero2-outline">Explore Services</a>
            </div>

            <div className="hero2-stats">
              {STATS.map(s => (
                <div key={s.label} className="hero2-stat">
                  <div className="font-serif" style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--rose)', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: '0.72rem', color: '#7a6262', letterSpacing: '0.06em', marginTop: '0.4rem', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Photos ── */}
          <div
            className="hero2-stage hero2-in"
            style={{ animationDelay: '0.15s' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="hero2-frame" role="group" aria-roledescription="carousel" aria-label="Skinora clinic photos">
              {PHOTOS.map((p, i) => (
                <div
                  key={p.src}
                  className="hero2-slide"
                  style={{ opacity: i === current ? 1 : 0 }}
                  aria-hidden={i !== current}
                >
                  <img className="bg" src={p.src} alt="" aria-hidden="true" />
                  <img className="fg" src={p.src} alt={p.alt} loading={i === 0 ? 'eager' : 'lazy'} />
                </div>
              ))}
            </div>

            <div className="hero2-badge hero2-badge-rating">
              <span style={{ fontSize: '1.4rem', color: '#F4B400' }} aria-hidden="true">★</span>
              <div style={{ textAlign: 'left' }}>
                <div className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--dark)', lineHeight: 1 }}>4.9</div>
                <div style={{ fontSize: '0.68rem', color: '#7a6262', letterSpacing: '0.04em' }}>Google Rating</div>
              </div>
            </div>

            <div className="hero2-badge hero2-badge-years">
              <span style={{ fontSize: '1.1rem', color: 'var(--rose)' }} aria-hidden="true">✦</span>
              <div style={{ textAlign: 'left', fontSize: '0.74rem', color: 'var(--dark)', lineHeight: 1.35 }}>
                Led by<br /><strong style={{ fontWeight: 600 }}>Geetha</strong>
              </div>
            </div>

            <div className="hero2-thumbs">
              {PHOTOS.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  className="hero2-thumb"
                  aria-label={`Show photo ${i + 1} of ${PHOTOS.length}`}
                  aria-current={i === current}
                  onClick={() => setCurrent(i)}
                >
                  <img src={p.src} alt="" aria-hidden="true" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
