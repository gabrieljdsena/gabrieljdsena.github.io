import { useEffect, useRef, useState } from 'react'
import { content, links } from './content.js'
import { HathorArt, HomeLabArt, Icon, Modules } from './Art.jsx'
import hathorHome from './shots/hathor-home.jpg'
import hathorSongs from './shots/hathor-songs.jpg'
import dashboard from './shots/dashboard.png'
import postgres from './shots/postgres.png'
import terminal from './shots/terminal.png'

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    /* storage can be blocked */
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function CopyEmail({ t }) {
  const [status, setStatus] = useState('copy')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus('copied')
    } catch {
      setStatus('copyFailed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('copy'), 2500)
  }

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">{t[status]}</span>
    </button>
  )
}

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>
)

const Social = () => (
  <>
    <External className="button ghost" href={links.linkedin}><Icon name="linkedin" />LinkedIn</External>
    <External className="button ghost" href={links.github}><Icon name="github" />GitHub</External>
  </>
)

const hathorShots = { home: hathorHome, songs: hathorSongs }
const homeLabShots = { dashboard, postgres, terminal }

function Shots({ t, project, images }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)

  // The native dialog handles Esc, focus and the backdrop.
  useEffect(() => {
    if (open) dialog.current.showModal()
  }, [open])

  return (
    <>
      <ul className="shots">
        {Object.entries(images).map(([id, src]) => (
          <li key={id}>
            <button type="button" title={t.openShot} onClick={() => setOpen(id)}>
              <img src={src} alt={`${project}: ${t.shots[id]}`} loading="lazy" />
              <span aria-hidden="true">{t.shots[id]}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="lightbox" aria-label={open ? `${project}: ${t.shots[open]}` : project} onClose={() => setOpen(null)} onClick={() => dialog.current.close()}>
        {open && <img src={images[open]} alt={`${project}: ${t.shots[open]}`} />}
        <button type="button" aria-label={t.close}><Icon name="close" /></button>
      </dialog>
    </>
  )
}

const platformIcons = ['desktop', 'web', 'phone']
const skillIcons = ['backend', 'frontend', 'data', 'infra']

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.querySelector('meta[name="description"]').content = t.description
  }, [t])

  function choose(next) {
    setLang(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* storage can be blocked */
    }
  }

  const [homeLab] = t.projects

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <header className="top">
        <div className="wrap">
          <nav aria-label={t.navLabel}>
            {Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="langs" role="group" aria-label={t.langLabel}>
            {[['pt', 'PT', 'Português'], ['en', 'EN', 'English']].map(([id, short, full]) => (
              <button key={id} type="button" aria-label={full} aria-pressed={lang === id} onClick={() => choose(id)}>
                {short}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <div>
            <h1>Gabriel Jesus de Sena</h1>
            <p className="role">{t.role}</p>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="button" href={`mailto:${links.email}`}><Icon name="mail" />{t.writeMe}</a>
              <a className="button ghost" href={t.resumeFile} download><Icon name="download" />{t.resume}</a>
              <External className="button ghost square" href={links.linkedin} aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></External>
              <External className="button ghost square" href={links.github} aria-label="GitHub" title="GitHub"><Icon name="github" /></External>
            </div>
          </div>
          <figure className="panel">
            <Modules label={t.heroAlt} />
            <figcaption>
              <span><small>{t.before}</small>PHP, Laravel</span>
              <span><small>{t.after}</small>ASP.NET Core, React</span>
            </figcaption>
          </figure>
        </section>

        <section id="projects">
          <h2>{t.projectsTitle}</h2>
          <div className="stack">
            <article className="panel project">
              <div className="text">
                <h3>{t.featured.name}</h3>
                <p>{t.featured.text}</p>
                <ul className="platforms">
                  {t.featured.parts.map(([name, tech], i) => (
                    <li key={name}><Icon name={platformIcons[i]} /><div><strong>{name}</strong><span>{tech}</span></div></li>
                  ))}
                </ul>
                <External className="more" href={t.featured.url} aria-label={`${t.viewCode}: ${t.featured.name}`}>{t.viewCode}<Icon name="arrow" /></External>
              </div>
              <div className="art"><HathorArt /><Shots t={t} project="Hathor" images={hathorShots} /></div>
            </article>

            <article className="panel project flip">
              <div className="text">
                <h3>{homeLab.name}</h3>
                <p>{homeLab.text}</p>
                <ul className="chips">{homeLab.tech.split(', ').map((x) => <li key={x}>{x}</li>)}</ul>
                <External className="more" href={homeLab.url} aria-label={`${t.viewCode}: ${homeLab.name}`}>{t.viewCode}<Icon name="arrow" /></External>
              </div>
              <div className="art"><HomeLabArt /><Shots t={t} project="MyHomeLab" images={homeLabShots} /></div>
            </article>
          </div>
        </section>

        <section id="path">
          <h2>{t.nav.path}</h2>
          <ol className="timeline">
            {t.path.toReversed().map((step) => (
              <li key={step.role}>
                <p className="when"><strong>Emdia</strong>{step.when}</p>
                <div className="panel">
                  <h3>{step.role}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>{t.skillsTitle}</h2>
          <div className="skills">
            {t.skills.map(([name, list], i) => (
              <div key={name} className="panel">
                <h3><Icon name={skillIcons[i]} />{name}</h3>
                <ul className="chips">{list.split(', ').map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>{t.educationTitle}</h2>
          <div className="skills">
            {t.education.map(([course, school]) => (
              <div key={course} className="panel course">
                <Icon name="school" />
                <div><h3>{course}</h3><p>{school}</p></div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
          </div>
          <div>
            <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
            <div className="actions"><CopyEmail t={t} /><Social /></div>
          </div>
        </div>
      </footer>
    </>
  )
}
