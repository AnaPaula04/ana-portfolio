import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()
  return (
    <section className="section">
      <div className="card hero">
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.subtitle')}</p>
      </div>

      <h2 style={{marginTop: 24}}>{t('home.featured')}</h2>
      <div className="grid" style={{marginTop: 12}}>
        <div className="card">
          <h3>Real-Time Chat App (FastAPI)</h3>
          <p>Mensagens em tempo real com WebSockets + SQL. Login seguro e persistência.</p>
          <a href="#" target="_blank" rel="noreferrer">{t('cta.viewProjects')}</a>
        </div>
        <div className="card">
          <h3>Event-Driven Orders (Python)</h3>
          <p>Fila assíncrona processa pedido → pagamento → confirmação. Escalável.</p>
          <a href="#" target="_blank" rel="noreferrer">{t('cta.viewProjects')}</a>
        </div>
        <div className="card">
          <h3>Career Platform MVP (Flask)</h3>
          <p>MVP com login, avaliação de skills e recursos. Foco em produto + back-end.</p>
          <a href="#" target="_blank" rel="noreferrer">{t('cta.viewProjects')}</a>
        </div>
      </div>
    </section>
  )
}
