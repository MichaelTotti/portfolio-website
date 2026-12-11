import ArrowIcon from './ArrowIcon.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-topline">
        <p className="eyebrow"><span>Independent practice</span> / Portfolio 2026</p>
        <p className="eyebrow">Design · Direction · Development</p>
      </div>
      <h1>
        Michael
        <br />
        <span>Totti<span className="accent">.</span></span>
      </h1>
      <div className="hero-bottom">
        <p className="hero-role">Independent designer<br />&amp; digital maker</p>
        <p className="hero-intro">
          I build considered digital experiences and identities for people
          with something good to put into the world.
        </p>
        <a className="text-link" href="#work">
          A selection of work <ArrowIcon />
        </a>
        <span className="hero-index">40°42′ N<br />74°00′ W</span>
      </div>
      <div className="hero-rule"><span>Selected work</span><span>2023 — 2026</span></div>
    </section>
  )
}
