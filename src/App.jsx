import { useEffect, useRef, useState } from 'react'
import { content, links } from './content.js'
import { DeskScene, Devices } from './Art.jsx'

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
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <div className="top">
        <header className="bar-top wrap">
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

        <section className="hero wrap">
          <div className="hello">
            <h1>Gabriel Jesus de Sena</h1>
            <p className="role">{t.role}</p>
            <p>{t.intro}</p>
            <div className="actions">
              <a className="button" href={`mailto:${links.email}`}>{t.writeMe}</a>
              <External href={links.linkedin}>LinkedIn</External>
              <External href={links.github}>GitHub</External>
            </div>
          </div>
          <DeskScene label={t.sceneAlt} />
        </section>
      </div>

      <main id="main">
        <section id="projects" className="projects">
          <div className="wrap">
            <h2>{t.projectsTitle}</h2>
            <article className="featured">
              <div>
                <h3>{t.featured.name}</h3>
                <p>{t.featured.text}</p>
                <dl>
                  {t.featured.parts.map(([name, tech]) => (
                    <div key={name}><dt>{name}</dt><dd>{tech}</dd></div>
                  ))}
                </dl>
                <External className="button" href={t.featured.url}>{t.viewCode}</External>
              </div>
              <Devices label={t.devicesAlt} />
            </article>
            <div className="more">
              {t.projects.map((p) => (
                <article key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="tech">{p.tech}</p>
                  <External href={p.url} aria-label={`${t.viewCode}: ${p.name}`}>{t.viewCode}</External>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="path" className="path">
          <div className="wrap">
            <h2>{t.pathTitle}</h2>
            <ol>
              {t.path.map((step) => (
                <li key={step.role}>
                  <p className="when">{step.when}</p>
                  <h3>{step.role}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="know">
          <div className="wrap">
            <div>
              <h2>{t.skillsTitle}</h2>
              <dl>
                {t.skills.map(([name, list]) => (
                  <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <h2>{t.educationTitle}</h2>
              {t.education.map(([course, school]) => (
                <div key={course} className="course"><h3>{course}</h3><p>{school}</p></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
          <div className="actions">
            <CopyEmail t={t} />
            <External href={links.linkedin}>LinkedIn</External>
            <External href={links.github}>GitHub</External>
          </div>
        </div>
      </footer>
    </>
  )
}
