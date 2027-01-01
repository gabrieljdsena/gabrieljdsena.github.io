import { useEffect, useRef, useState } from 'react'
import { content, links } from './content.js'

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

  return (
    <div className="page">
      <a className="skip" href="#main">{t.skip}</a>

      <header className="top">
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
      </header>

      <main id="main">
        <section className="hero">
          <h1>Gabriel Jesus de Sena</h1>
          <p className="role">{t.role}</p>
          <p className="intro">{t.intro}</p>
          <div className="actions">
            <a className="button" href={`mailto:${links.email}`}>{t.writeMe}</a>
            <External href={links.linkedin}>LinkedIn</External>
            <External href={links.github}>GitHub</External>
          </div>
        </section>

        <section id="projects" className="row">
          <h2>{t.projectsTitle}</h2>
          <div className="items">
            <article>
              <h3><External href={t.featured.url}>{t.featured.name}</External></h3>
              <p>{t.featured.text}</p>
              <dl>
                {t.featured.parts.map(([name, tech]) => (
                  <div key={name}><dt>{name}</dt><dd>{tech}</dd></div>
                ))}
              </dl>
            </article>
            {t.projects.map((p) => (
              <article key={p.name}>
                <h3><External href={p.url}>{p.name}</External></h3>
                <p>{p.text}</p>
                <p className="quiet">{p.tech}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="path" className="row">
          <h2>{t.nav.path}</h2>
          <div className="items">
            {t.path.toReversed().map((step) => (
              <article key={step.role}>
                <h3>{step.role}</h3>
                <p className="quiet">Emdia, {step.when}</p>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="row">
          <h2>{t.skillsTitle}</h2>
          <dl>
            {t.skills.map(([name, list]) => (
              <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
            ))}
          </dl>
        </section>

        <section className="row">
          <h2>{t.educationTitle}</h2>
          <div className="items">
            {t.education.map(([course, school]) => (
              <article key={course}><h3>{course}</h3><p className="quiet">{school}</p></article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="actions">
          <CopyEmail t={t} />
          <External href={links.linkedin}>LinkedIn</External>
          <External href={links.github}>GitHub</External>
        </div>
      </footer>
    </div>
  )
}
