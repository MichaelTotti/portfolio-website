import ArrowIcon from './ArrowIcon.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">Portfolio · 2026</p>
      <h1>Michael Totti<span className="accent">.</span></h1>
      <div className="hero-bottom">
        <p className="hero-intro">
          Designer &amp; developer making useful digital experiences.
        </p>
        <a className="text-link" href="#work">
          Selected work <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
