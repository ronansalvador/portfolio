import Link from 'next/link'
import Atendimento from '../components/Atendimento'

export default function ConstelacaoFamiliar() {
  return (
    <article className="const-article">
      <header className="const-article-header">
        <p className="const-article-eyebrow">Conheça a abordagem</p>
        <h1>O que é constelação familiar?</h1>
      </header>
      <p>
        Constelação familiar é o nome dado a uma abordagem sistêmica associada
        ao trabalho de Bert Hellinger. Ela propõe observar relações e histórias
        familiares a partir de uma questão trazida pela pessoa, usando recursos
        próprios da prática.
      </p>
      <p>
        Para quem participa, pode ser uma oportunidade de olhar para uma
        situação sob outra perspectiva. A experiência é subjetiva: não produz
        diagnóstico, não comprova fatos sobre a história de uma família e não
        garante mudanças ou resultados específicos.
      </p>
      <h2>Um olhar, não uma explicação definitiva</h2>
      <p>
        Termos como pertencimento, ordem e equilíbrio são utilizados como
        referências dentro de determinadas linhas da abordagem. Eles não devem
        ser tratados como leis científicas nem como explicações para doenças,
        dificuldades financeiras ou outros acontecimentos da vida.
      </p>
      <p>
        Se você deseja conhecer melhor a proposta, pode ler também sobre{' '}
        <Link href="/constelacao/leissistemicas">os conceitos sistêmicos</Link>{' '}
        ou sobre{' '}
        <Link href="/constelacao/comofunciona">como iniciar uma conversa</Link>.
      </p>
      <aside className="const-article-note">
        A constelação familiar é uma prática de reflexão. Não substitui
        atendimento médico ou psicológico e não deve ser usada como diagnóstico
        ou tratamento de saúde.
      </aside>
      <Atendimento />
    </article>
  )
}
