import Image from 'next/image'
import Link from 'next/link'
import {
  FiArrowDownRight,
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi'

const stacks = {
  gestao: [
    'Scrum',
    'Kanban',
    'Gestão de Backlog',
    'Roadmap',
    'Product Discovery',
    'KPIs & Métricas',
    'Stakeholder Management',
    'Transformação Digital',
  ],

  desenvolvimento: [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'MySQL',
    'MongoDB',
    'APIs REST',
    'Git & GitHub',
  ],

  automacaoIA: [
    'n8n',
    'Automação de Processos',
    'IA Generativa',
    'Prompt Engineering',
    'Integração de Sistemas',
  ],
}

export default function Home() {
  return (
    <div className="portfolio-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Desenvolvedor de software · São
            Paulo, Brasil
          </p>
          <h1 id="hero-title">
            Olá, eu sou <span>Ronan Salvador.</span>
          </h1>
          <p className="hero-lead">
            Desenvolvedor Full Stack criando aplicações web, integrações e
            automações que resolvem problemas reais.
          </p>
          <p className="hero-description">
            Uno experiência prática em React, Next.js, TypeScript e Node.js com
            uma visão de produto construída em parceria com equipes e áreas de
            negócio.
          </p>
          <div className="hero-actions">
            <Link href="/projetos" className="button-primary">
              Conheça meus projetos <FiArrowRight aria-hidden="true" />
            </Link>
            <a
              href="/RONAN%20FERNANDO%20SALVADOR%20full.pdf"
              target="_blank"
              rel="noreferrer"
              className="button-secondary"
            >
              <FiDownload aria-hidden="true" /> Currículo
            </a>
          </div>
          <div className="hero-socials" aria-label="Redes profissionais">
            <a
              href="https://www.linkedin.com/in/ronansalvador/"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a
              href="https://github.com/ronansalvador"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="portrait-accent" aria-hidden="true" />
          <Image
            src="/ronan.jpeg"
            width={440}
            height={520}
            alt="Ronan Salvador, desenvolvedor Full Stack"
            priority
            className="hero-portrait"
          />
          <div className="portrait-caption">
            <span className="caption-mark">
              <FiArrowDownRight aria-hidden="true" />
            </span>
            <span>
              Software
              <br />
              com propósito.
            </span>
          </div>
        </div>
      </section>

      <section className="content-section" aria-labelledby="expertise-title">
        <div className="section-heading">
          <p className="eyebrow">Como posso contribuir</p>
          <h2 id="expertise-title">Tecnologia com visão de ponta a ponta.</h2>
          <p>
            Da compreensão do desafio à entrega de uma solução utilizável,
            sustentável e alinhada às necessidades do negócio.
          </p>
        </div>

        <div className="expertise-grid">
          <article className="expertise-card">
            <span className="card-index">01 / Engenharia</span>
            <h3>Desenvolvimento Full Stack</h3>
            <p>
              Interfaces responsivas, aplicações web e integrações construídas
              com atenção à qualidade e à experiência de quem usa.
            </p>
            <ul>
              {stacks.desenvolvimento.slice(0, 6).map((stack) => (
                <li key={stack}>{stack}</li>
              ))}
            </ul>
          </article>
          <article className="expertise-card">
            <span className="card-index">02 / Eficiência</span>
            <h3>Automação & IA</h3>
            <p>
              Fluxos e integrações para reduzir tarefas manuais e explorar o uso
              prático de inteligência artificial.
            </p>
            <ul>
              {stacks.automacaoIA.map((stack) => (
                <li key={stack}>{stack}</li>
              ))}
            </ul>
          </article>
          <article className="expertise-card">
            <span className="card-index">03 / Colaboração</span>
            <h3>Produto & projetos</h3>
            <p>
              Organização de demandas e colaboração entre negócio e engenharia
              para manter entregas conectadas aos objetivos.
            </p>
            <ul>
              {stacks.gestao.slice(0, 6).map((stack) => (
                <li key={stack}>{stack}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="closing-cta" aria-label="Contato">
        <div>
          <p className="eyebrow">Vamos construir algo relevante?</p>
          <h2>Tem um desafio em mente?</h2>
        </div>
        <Link href="/contato" className="button-light">
          Entre em contato <FiArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}
