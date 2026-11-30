import { useState } from 'react'
import {
  EMAIL,
  NAV,
  ABOUT_TABS,
  QUE_HAGO,
  EXPERIENCIA,
  QUIEN_SOY,
  STICKER_TABS,
  ALBUMS,
  LOGOS,
  MARQUEE,
} from './content.js'

const S = (name) => `/stickers/${name}.svg`

/* Sticker decorativo: se mueve al pasar el mouse */
function Deco({ name, w, rot = 0, ...pos }) {
  return (
    <img
      src={S(name)}
      alt=""
      aria-hidden="true"
      className="deco wiggle"
      style={{ width: w, '--r': `${rot}deg`, ...pos }}
    />
  )
}

function Navbar() {
  return (
    <header className="nav">
      <span className="nav__brand">
        Maia Kisinovsky <span className="lime">Portfolio</span>
      </span>
      <nav className="nav__links">
        {NAV.map((n) => (
          <a key={n.label} href={n.href} className={n.pink ? 'pill pill--pink' : 'pill'}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <Deco name="figma" w={56} top={20} left={18} />
      <Deco name="globo" w={50} top={60} left="49%" />
      <Deco name="chanchito" w={120} top={30} right={40} rot={-6} />
      <Deco name="joystick" w={130} top={150} left="54%" rot={-8} />
      <Deco name="paleta" w={130} top={250} left="40%" />
      <Deco name="teclado-rosa" w={160} top={230} right={30} rot={10} />
      <Deco name="lampara" w={110} top={300} left="56%" rot={-4} />
      <Deco name="cd" w={80} top={400} right={40} />
      <Deco name="cursor-lima" w={72} top={340} left={70} />
      <Deco name="mano-violeta" w={80} top={400} left="45%" rot={-6} />

      <h1 className="hero__title">
        DISEÑOS
        <br />
        QUE SE
        <br />
        <span className="pink">PEGAN</span>
      </h1>
      <p className="hero__sub">Portfolio de diseño grafico</p>
    </section>
  )
}

/* Carpeta con pestañas: Qué hago / Experiencia / Quién soy */
function About() {
  const [active, setActive] = useState('quien')
  const current = ABOUT_TABS.find((t) => t.id === active)
  const behind = ABOUT_TABS.filter((t) => t.id !== active)

  const tabButton = (t, isActive) => (
    <button
      key={t.id}
      className={`folder-tab ${isActive ? 'is-active' : ''}`}
      style={{ background: t.color, color: isActive ? current.text : '#0E0E0E', '--x': `${t.x}px`, '--i': ABOUT_TABS.indexOf(t) }}
      onClick={() => setActive(t.id)}
      aria-pressed={isActive}
    >
      {t.label}
    </button>
  )

  return (
    <div className="folders" id="quien-soy">
      {behind.map((t, i) => (
        <div key={t.id} className="folder-stripe" style={{ background: t.color, zIndex: i + 1 }}>
          {tabButton(t, false)}
        </div>
      ))}
      <section className="about" style={{ background: current.color, color: current.text, zIndex: 3 }}>
        {tabButton(current, true)}
        <span className="notch notch--right" style={{ background: '#fff' }} />

        <div className="about__panel" key={`panel-${active}`}>
          {active === 'quien' && (
            <div className="about__inner">
              <div className="about__photo">
                <img className="photo" src={QUIEN_SOY.photo} alt="Maia con su certificado de graduación" />
                <img className="badge wiggle" src={S('open-to-work')} alt="Open to work" style={{ '--r': '-4deg' }} />
              </div>
              <div className="about__text">
                <h2>
                  {QUIEN_SOY.title[0]}
                  <br />
                  {QUIEN_SOY.title[1]}
                </h2>
                <p>{QUIEN_SOY.text}</p>
              </div>
            </div>
          )}

          {active === 'que' && (
            <div className="about__wide">
              <h2>{QUE_HAGO.title}</h2>
              <p>{QUE_HAGO.text}</p>
              <div className="about__links">
                {QUE_HAGO.items.map((it) => (
                  <a key={it.label} href={it.href} className="big-pill">
                    {it.label} →
                  </a>
                ))}
              </div>
            </div>
          )}

          {active === 'exp' && (
            <div className="about__wide">
              <h2>Experiencia</h2>
              <ul className="exp-list">
                {EXPERIENCIA.map((e) => (
                  <li key={e.title}>
                    <strong>{e.title}</strong>
                    <span>{e.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function Section({ id, title, className, notch, children }) {
  return (
    <section id={id} className={`block ${className}`}>
      <span className={`notch notch--${notch}`} />
      <h2 className="block__title">{title}</h2>
      {children}
    </section>
  )
}

function Stickers() {
  const [tab, setTab] = useState(STICKER_TABS[0].id)
  const current = STICKER_TABS.find((t) => t.id === tab)

  return (
    <Section id="stickers" title="STICKERS" className="block--white" notch="left">
      <div className="card card--dark sticker-grid" key={tab}>
        {current.items.length ? (
          current.items.map((s) => (
            <img
              key={s.file}
              src={S(s.file)}
              alt={s.alt}
              className="sticker wiggle"
              style={{ width: s.w, '--r': `${s.rot}deg` }}
            />
          ))
        ) : (
          <p className="sticker-empty">Pronto vas a ver los stickers de {current.label} acá ✦</p>
        )}
      </div>
      <div className="chips" role="tablist">
        {STICKER_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === tab}
            className={`chip ${t.id === tab ? 'chip--active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Deco name="money-moves" w={90} bottom={-30} right={30} rot={-6} />
    </Section>
  )
}

function Albums() {
  return (
    <Section id="albums" title="ALBUMS" className="block--lime" notch="center">
      <div className="albums">
        {ALBUMS.map((a) => (
          <div key={a.alt} className="card album" style={{ background: a.color }}>
            {a.pages.map((src, i) => (
              <img key={src} src={src} alt={`${a.alt}, página ${i + 1}`} className="album__page" />
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}

function Logos() {
  return (
    <Section id="logos" title="LOGOS/MARCAS" className="block--violet" notch="center">
      <Deco name="flecha-rosa" w={60} top={70} left={6} rot={-10} />
      <Deco name="estrella-lima" w={44} top={150} right={20} />
      <div className="card card--dark logos">
        {LOGOS.map((l) => (
          <img
            key={l.file}
            className={`logo wiggle ${l.wide ? 'logo--wide' : ''}`}
            src={S(l.file)}
            alt={l.alt}
          />
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="marquee">
        <div className="marquee__track">{MARQUEE.repeat(8)}</div>
      </div>
      <Deco name="calc" w={80} top={70} left={20} rot={-6} />
      <Deco name="teclado-rosa" w={150} top={110} right={10} rot={8} />
      <Deco name="flor-rosa" w={46} top={60} left="45%" />
      <Deco name="estrella-lima" w={40} top={90} left="26%" />
      <Deco name="nota-rosa" w={46} bottom={40} left="10%" />
      <Deco name="flor-violeta" w={44} bottom={20} left="22%" />
      <Deco name="x-violeta" w={40} bottom={50} right="32%" />
      <Deco name="flor-lima" w={44} bottom={14} right="18%" />
      <h2 className="contact__title">CONTACTATE!</h2>
      <a className="btn" href={`mailto:${EMAIL}`}>
        Agendar
      </a>
    </section>
  )
}

export default function App() {
  return (
    <main className="page">
      <Navbar />
      <Hero />
      <About />
      <Stickers />
      <Albums />
      <Logos />
      <Contact />
    </main>
  )
}
