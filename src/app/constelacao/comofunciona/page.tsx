import Link from 'next/link'
import Atendimento from '../components/Atendimento'

export default function ComoFunciona() {
  return (
    <article className="const-article">
      <header className="const-article-header">
        <p className="const-article-eyebrow">Antes de decidir</p>
        <h1>Como funciona a constelação familiar?</h1>
      </header>
      <p>
        O primeiro passo é uma conversa para você contar o que gostaria de
        saber, conhecer a proposta e tirar dúvidas. Você escolhe o que deseja
        compartilhar e pode decidir com calma se quer seguir.
      </p>
      <h2>Formatos disponíveis</h2>
      <p>
        Há possibilidade de atendimento individual, on-line e vivências em grupo
        conforme disponibilidade. A dinâmica, os valores, as datas e as
        condições são informados antes de qualquer agendamento.
      </p>
      <h2>O que é importante saber</h2>
      <ul>
        <li>
          Você participa por escolha própria e pode fazer perguntas antes de
          decidir.
        </li>
        <li>
          Não é necessário conhecer toda a história familiar para iniciar uma
          conversa.
        </li>
        <li>
          A prática não garante resultados nem substitui cuidados de saúde.
        </li>
        <li>
          Evite compartilhar informações sensíveis sobre outras pessoas sem
          necessidade.
        </li>
      </ul>
      <p>
        Para entender a proposta teórica, veja também{' '}
        <Link href="/constelacao/constelacaofamiliar">
          o que é constelação familiar
        </Link>
        .
      </p>
      <aside className="const-article-note">
        Para valores, agenda, local e detalhes específicos de cada encontro,
        entre em contato antes de reservar.
      </aside>
      <Atendimento />
    </article>
  )
}
