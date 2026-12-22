import Image from 'next/image'
import Atendimento from '../components/Atendimento'

export default function BertHellinger() {
  return (
    <article className="const-article">
      <header className="const-article-header">
        <p className="const-article-eyebrow">Contexto histórico</p>
        <h1>Bert Hellinger e a origem da abordagem</h1>
      </header>
      <Image
        src="/berthellinger.jpg"
        alt="Retrato de Bert Hellinger"
        className="const-article-portrait"
        width={300}
        height={300}
      />
      <p>
        Bert Hellinger (1925–2019) foi um autor alemão associado à popularização
        das constelações familiares. Sua trajetória e suas ideias influenciaram
        diferentes práticas sistêmicas, que foram reinterpretadas por
        profissionais ao longo do tempo.
      </p>
      <p>
        As propostas atribuídas a Hellinger são referências de uma abordagem
        específica. Elas não representam consenso científico e devem ser
        apresentadas como um referencial de reflexão, não como fatos comprovados
        sobre famílias ou como tratamento de saúde.
      </p>
      <p>
        Para entender como esses conceitos são apresentados neste espaço, leia
        sobre{' '}
        <a href="/constelacao/leissistemicas">
          pertencimento, ordem e equilíbrio
        </a>
        .
      </p>
      <aside className="const-article-note">
        Conhecer a origem de uma abordagem não significa que todas as suas
        interpretações sejam adequadas para todas as pessoas. Pergunte, avalie e
        escolha com autonomia.
      </aside>
      <Atendimento />
    </article>
  )
}
