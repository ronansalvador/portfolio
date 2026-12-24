import Image from 'next/image'
import Link from 'next/link'
import {
  FiArrowDown,
  FiArrowRight,
  FiHeart,
  FiMessageCircle,
  FiMonitor,
  FiUsers,
} from 'react-icons/fi'

const whatsappBase = 'https://wa.me/5511994963639?text='

const contactLink = (message: string) =>
  `${whatsappBase}${encodeURIComponent(message)}`

const formats = [
  {
    icon: FiHeart,
    title: 'Encontro individual',
    description:
      'Um espaço individual para conversar sobre o tema que você deseja olhar e conhecer a proposta de atendimento.',
    action: 'Consultar atendimento individual',
    href: contactLink(
      'Olá, Ronan! Gostaria de saber mais sobre o atendimento individual de constelação familiar.',
    ),
  },
  {
    icon: FiMonitor,
    title: 'Atendimento on-line',
    description:
      'Converse comigo para entender como funciona o formato on-line e verificar a disponibilidade.',
    action: 'Consultar formato on-line',
    href: contactLink(
      'Olá, Ronan! Poderia me explicar como funciona o atendimento on-line de constelação familiar?',
    ),
  },
  {
    icon: FiUsers,
    title: 'Vivência em grupo',
    description:
      'As vivências são organizadas conforme agenda e disponibilidade. Consulte as próximas datas e detalhes.',
    action: 'Consultar próximas datas',
    href: contactLink(
      'Olá, Ronan! Gostaria de saber se há próximas datas para a vivência de constelação familiar em grupo.',
    ),
  },
]

const questions = [
  {
    question: 'O que é constelação familiar?',
    answer:
      'É uma abordagem sistêmica que propõe observar relações e histórias familiares a partir de uma questão trazida pela pessoa. Cada vivência é singular e não oferece respostas universais.',
  },
  {
    question: 'Preciso conhecer minha história familiar em detalhes?',
    answer:
      'Não. Se quiser conversar, você pode começar pela questão que gostaria de compreender melhor. Não é necessário trazer documentos ou conhecer toda a história da família.',
  },
  {
    question: 'A constelação garante uma solução?',
    answer:
      'Não. Não há garantia de resultado. A experiência pode ser diferente para cada pessoa, e qualquer decisão sobre sua vida continua sendo sua.',
  },
  {
    question: 'A constelação substitui psicoterapia ou tratamento de saúde?',
    answer:
      'Não. É uma prática de reflexão e não substitui acompanhamento médico, psicológico ou outros cuidados profissionais de saúde.',
  },
  {
    question: 'Como descubro valores e disponibilidade?',
    answer:
      'Envie uma mensagem pelo WhatsApp. Posso informar os formatos disponíveis, datas e valores antes de você decidir.',
  },
]

export default function Constelacao() {
  return (
    <div className="constelacao-site">
      <section className="const-hero" aria-labelledby="const-hero-title">
        <div className="const-hero-content">
          <p className="const-eyebrow">
            <span className="const-eyebrow-line" /> Constelação familiar com
            respeito à sua história
          </p>
          <h1 id="const-hero-title">
            Um espaço para olhar sua história com <em>mais perspectiva.</em>
          </h1>
          <p className="const-hero-description">
            A constelação familiar é uma abordagem sistêmica que convida a
            observar relações e histórias familiares. Conheça a proposta, tire
            suas dúvidas e veja se esse caminho faz sentido para você.
          </p>
          <div className="const-hero-actions">
            <a
              className="const-button const-button-primary"
              href={contactLink(
                'Olá, Ronan! Gostaria de conversar para entender melhor a proposta de constelação familiar.',
              )}
              target="_blank"
              rel="noreferrer"
            >
              <FiMessageCircle aria-hidden="true" /> Conversar sobre atendimento
            </a>
            <a className="const-text-link" href="#como-funciona">
              Entenda como funciona <FiArrowDown aria-hidden="true" />
            </a>
          </div>
          <p className="const-hero-note">
            Sem promessas de resultados. Uma conversa inicial ajuda você a
            decidir com tranquilidade.
          </p>
        </div>
        <div className="const-hero-art" aria-label="Retrato de Ronan Salvador">
          <div className="const-art-halo" aria-hidden="true" />
          <div className="const-portrait-frame">
            <Image
              src="/ronansalvador.jpg"
              alt="Ronan Salvador, facilitador de constelação familiar"
              width={720}
              height={960}
              priority
              className="const-portrait"
            />
          </div>
          <div className="const-art-caption">
            <span className="const-caption-monogram">RS</span>
            <span>
              Ronan Salvador<small>Constelação familiar</small>
            </span>
          </div>
          <span className="const-art-label" aria-hidden="true">
            ESPAÇO DE ESCUTA · REFLEXÃO · PRESENÇA
          </span>
        </div>
      </section>

      <section className="const-values" aria-label="Formatos de atendimento">
        <span>
          <FiHeart aria-hidden="true" /> Individual
        </span>
        <span>
          <FiMonitor aria-hidden="true" /> On-line
        </span>
        <span>
          <FiUsers aria-hidden="true" /> Grupo sob consulta
        </span>
      </section>

      <section className="const-intro const-section" id="abordagem">
        <div className="const-section-label">
          <span>01</span> A abordagem
        </div>
        <div className="const-intro-copy">
          <h2>
            Olhar para os vínculos. <em>Sem julgamentos.</em>
          </h2>
          <p>
            Na perspectiva sistêmica, as relações familiares são observadas
            considerando vínculos, pertencimento e histórias entre gerações. A
            constelação propõe uma experiência de reflexão sobre uma questão
            importante para você.
          </p>
          <p>
            Não é necessário chegar com uma resposta pronta. O primeiro passo é
            conversar, conhecer a proposta e decidir se deseja seguir.
          </p>
          <Link
            href="/constelacao/constelacaofamiliar"
            className="const-inline-link"
          >
            Saiba mais sobre a abordagem <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="const-quote-card">
          <span className="const-quote-mark" aria-hidden="true">
            “
          </span>
          <p>Seu ritmo, sua história e seus limites vêm primeiro.</p>
          <span className="const-quote-rule" />
          <small>Um convite à reflexão, não uma promessa.</small>
        </div>
      </section>

      <section className="const-process const-section" id="como-funciona">
        <header className="const-section-heading">
          <div className="const-section-label">
            <span>02</span> O primeiro passo
          </div>
          <h2>Como começar uma conversa</h2>
          <p>
            Você pode perguntar, entender os formatos e escolher sem
            compromisso.
          </p>
        </header>
        <div className="const-steps">
          <article className="const-step-card">
            <span className="const-step-number">01</span>
            <h3>Conte o que procura</h3>
            <p>
              Compartilhe, no nível de detalhe que preferir, o que gostaria de
              saber sobre a constelação.
            </p>
          </article>
          <article className="const-step-card">
            <span className="const-step-number">02</span>
            <h3>Tire suas dúvidas</h3>
            <p>
              Converse sobre os formatos, a disponibilidade e os valores antes
              de decidir.
            </p>
          </article>
          <article className="const-step-card">
            <span className="const-step-number">03</span>
            <h3>Decida com calma</h3>
            <p>
              Se a proposta fizer sentido para você, combinamos os próximos
              passos pelo WhatsApp.
            </p>
          </article>
        </div>
      </section>

      <section className="const-formats const-section" id="atendimentos">
        <header className="const-section-heading">
          <div className="const-section-label">
            <span>03</span> Formatos
          </div>
          <h2>Encontre o formato que combina com você</h2>
          <p>
            Consulte os detalhes e a disponibilidade atual antes de agendar.
          </p>
        </header>
        <div className="const-format-grid">
          {formats.map(({ icon: Icon, title, description, action, href }) => (
            <article className="const-format-card" key={title}>
              <span className="const-format-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="const-inline-link"
              >
                {action} <FiArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="const-about const-section" id="sobre">
        <div className="const-about-photo-wrap">
          <Image
            src="/ronansalvador.jpg"
            alt="Ronan Salvador"
            width={540}
            height={720}
            className="const-about-photo"
          />
          <span className="const-about-photo-accent" aria-hidden="true" />
        </div>
        <div className="const-about-copy">
          <div className="const-section-label">
            <span>04</span> Quem conduz
          </div>
          <h2>
            Olá, sou <em>Ronan Salvador.</em>
          </h2>
          <p>
            Ofereço atendimentos de constelação familiar nos formatos individual
            e on-line, além de vivências em grupo conforme disponibilidade.
          </p>
          <p>
            Acredito que uma conversa clara sobre a proposta, os limites e as
            expectativas é parte importante da escolha. Você pode me chamar para
            conhecer melhor o trabalho, sem precisar decidir de imediato.
          </p>
          <a
            className="const-button const-button-outline"
            href={contactLink(
              'Olá, Ronan! Gostaria de saber mais sobre seu trabalho com constelação familiar.',
            )}
            target="_blank"
            rel="noreferrer"
          >
            Fale comigo <FiArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="const-faq const-section" id="duvidas">
        <header className="const-section-heading">
          <div className="const-section-label">
            <span>05</span> Perguntas frequentes
          </div>
          <h2>Informação para escolher com tranquilidade</h2>
        </header>
        <div className="const-faq-list">
          {questions.map(({ question, answer }) => (
            <details className="const-faq-item" key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <p className="const-disclaimer">
          A constelação familiar é apresentada aqui como uma prática de
          reflexão. Não é diagnóstico, tratamento médico ou psicológico, e não
          substitui acompanhamento de profissionais qualificados.
        </p>
      </section>

      <section className="const-final-cta" id="contato">
        <div className="const-final-ornament" aria-hidden="true">
          <svg viewBox="0 0 320 320" focusable="false">
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="18"
              strokeLinecap="round"
            >
              <line x1="160" y1="28" x2="160" y2="292" />
              <line x1="28" y1="160" x2="292" y2="160" />
              <line x1="67" y1="67" x2="253" y2="253" />
              <line x1="253" y1="67" x2="67" y2="253" />
            </g>
          </svg>
        </div>
        <p className="const-eyebrow">Um próximo passo, no seu tempo</p>
        <h2>Quer saber se essa proposta faz sentido para você?</h2>
        <p>
          Envie uma mensagem. Posso explicar os formatos, os valores e a
          disponibilidade, sem compromisso.
        </p>
        <a
          className="const-button const-button-light"
          href={contactLink(
            'Olá, Ronan! Gostaria de conversar sobre os atendimentos de constelação familiar.',
          )}
          target="_blank"
          rel="noreferrer"
        >
          <FiMessageCircle aria-hidden="true" /> Conversar pelo WhatsApp
        </a>
      </section>

      <nav
        className="const-reading-links"
        aria-label="Leituras sobre a abordagem"
      >
        <span>Quer se aprofundar?</span>
        <Link href="/constelacao/constelacaofamiliar">
          O que é constelação familiar
        </Link>
        <Link href="/constelacao/leissistemicas">Conceitos sistêmicos</Link>
        <Link href="/constelacao/berthellinger">Sobre Bert Hellinger</Link>
      </nav>
    </div>
  )
}
