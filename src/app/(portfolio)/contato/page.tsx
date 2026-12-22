import React from 'react'
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi'

function ContactPage() {
  return (
    <div className="portfolio-page contact-page">
      <section className="contact-intro">
        <p className="eyebrow">Contato</p>
        <h1>Vamos conversar sobre o próximo desafio.</h1>
        <p>
          Estou aberto a conversas sobre desenvolvimento de software, automação
          e projetos digitais.
        </p>
      </section>

      <section className="contact-grid" aria-label="Canais de contato">
        <a className="contact-card" href="mailto:ronansalvador@yahoo.com.br">
          <span className="contact-icon">
            <FiMail aria-hidden="true" />
          </span>
          <span className="contact-label">E-mail</span>
          <span className="contact-value">ronansalvador@yahoo.com.br</span>
          <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
        </a>
        <a
          className="contact-card"
          href="https://www.linkedin.com/in/ronansalvador/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">
            <FiLinkedin aria-hidden="true" />
          </span>
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value">/in/ronansalvador</span>
          <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
        </a>
        <a
          className="contact-card"
          href="https://github.com/ronansalvador"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">
            <FiGithub aria-hidden="true" />
          </span>
          <span className="contact-label">GitHub</span>
          <span className="contact-value">@ronansalvador</span>
          <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
        </a>
      </section>

      <a
        href="/RONAN%20FERNANDO%20SALVADOR%20full.pdf"
        target="_blank"
        rel="noreferrer"
        className="contact-resume"
      >
        <span>
          <FiDownload aria-hidden="true" /> Currículo atualizado
        </span>
        <span>
          Visualizar PDF <FiArrowUpRight aria-hidden="true" />
        </span>
      </a>
    </div>
  )
}

export default ContactPage
