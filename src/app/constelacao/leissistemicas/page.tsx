import Atendimento from '../components/Atendimento'

export default function ConceitosSistemicos() {
  return (
    <article className="const-article">
      <header className="const-article-header">
        <p className="const-article-eyebrow">Conceitos da abordagem</p>
        <h1>Pertencimento, ordem e equilíbrio</h1>
      </header>
      <p>
        Algumas linhas de constelação familiar usam esses termos como
        referências para conversar sobre vínculos e relações. As interpretações
        variam entre abordagens e não são leis científicas que expliquem ou
        determinem a vida de uma pessoa.
      </p>
      <h2>Pertencimento</h2>
      <p>
        A ideia de pertencimento convida a refletir sobre como cada pessoa
        percebe seu lugar nos vínculos familiares e nos grupos dos quais
        participa.
      </p>
      <h2>Ordem</h2>
      <p>
        O conceito de ordem é utilizado para observar posições, papéis e
        diferenças geracionais nas relações. Não significa que exista uma única
        forma correta de uma família se organizar.
      </p>
      <h2>Equilíbrio nas relações</h2>
      <p>
        A noção de equilíbrio propõe pensar sobre reciprocidade, limites e
        expectativas nas trocas entre pessoas. Cada relação, contudo, tem
        contexto próprio e não pode ser reduzida a uma regra universal.
      </p>
      <aside className="const-article-note">
        Esses conceitos pertencem ao referencial de determinadas práticas de
        constelação familiar. Não são ferramentas diagnósticas nem substituem
        avaliação profissional.
      </aside>
      <Atendimento />
    </article>
  )
}
