import Image from 'next/image'
import { FaFileAlt } from 'react-icons/fa'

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
    <div className="h-5/6 w-5/6 flex flex-col lg:flex-row max-sm:h-full max-sm:w-full">
      <div className="flex items-center justify-center p-8 md:p-4 max-md:p-2">
        <Image
          src="/ronan.jpeg"
          width={300}
          height={300}
          alt="Ronan Salvador"
          className="rounded-full h-62 w-62 max-sm:h-36 max-sm:w-36 md:h-48 md:w-48 lg:h-60 lg:w-60 opacity-0 scale-0 animate-surgir"
        />
      </div>

      <div className="bg-white bg-opacity-20 shadow-lg rounded-md flex flex-col flex-1 items-center justify-center p-8 md:p-4 max-sm:p-2">
        <div className="w-3/4 mx-auto flex flex-col items-center justify-center translate-x-full animate-surgir-direita">
          <h1 className="text-white font-bold mt-4 text-center text-xl md:text-2xl lg:text-3xl">
            Coordenador de Projetos de TI | Desenvolvedor Full Stack
          </h1>

          <h2 className="text-white mt-2 text-sm md:text-base lg:text-lg text-center">
            Transformação Digital • Automação • Inteligência Artificial
          </h2>

          <p className="text-white text-justify mt-6 text-sm md:text-base lg:text-lg">
            Profissional de tecnologia com formação em Ciência da Computação e
            experiência em coordenação de projetos, desenvolvimento Full Stack,
            automação de processos e transformação digital.
          </p>

          <p className="text-white text-justify mt-4 text-sm md:text-base lg:text-lg">
            Atuo conectando áreas de negócio e equipes técnicas, conduzindo
            iniciativas desde o levantamento de requisitos até a entrega das
            soluções. Possuo experiência na gestão de backlog, roadmap,
            indicadores, metodologias ágeis e gestão de stakeholders.
          </p>

          <p className="text-white text-justify mt-4 text-sm md:text-base lg:text-lg">
            Meu background técnico em React, Next.js, Node.js, TypeScript,
            Python e integrações de sistemas me permite compreender desafios de
            engenharia e facilitar a comunicação entre negócio e tecnologia,
            garantindo maior previsibilidade e qualidade nas entregas.
          </p>

          <p className="text-white text-justify mt-4 text-sm md:text-base lg:text-lg">
            Também atuo em iniciativas envolvendo automação de processos,
            Inteligência Artificial e integração de sistemas, buscando aumento
            de produtividade, eficiência operacional e geração de valor para as
            organizações.
          </p>
        </div>

        {/* Gestão */}
        <div className="w-full mt-8">
          <h2 className="text-white font-bold text-center text-lg md:text-xl">
            Gestão & Produto
          </h2>

          <ul className="flex flex-wrap justify-center mt-3">
            {stacks.gestao.map((stack) => (
              <li
                key={stack}
                className="bg-verde text-white m-1 rounded p-2 text-xs md:text-sm"
              >
                {stack}
              </li>
            ))}
          </ul>
        </div>

        {/* Desenvolvimento */}
        <div className="w-full mt-6">
          <h2 className="text-white font-bold text-center text-lg md:text-xl">
            Desenvolvimento Full Stack
          </h2>

          <ul className="flex flex-wrap justify-center mt-3">
            {stacks.desenvolvimento.map((stack) => (
              <li
                key={stack}
                className="bg-verde text-white m-1 rounded p-2 text-xs md:text-sm"
              >
                {stack}
              </li>
            ))}
          </ul>
        </div>

        {/* IA */}
        <div className="w-full mt-6">
          <h2 className="text-white font-bold text-center text-lg md:text-xl">
            Automação & Inteligência Artificial
          </h2>

          <ul className="flex flex-wrap justify-center mt-3">
            {stacks.automacaoIA.map((stack) => (
              <li
                key={stack}
                className="bg-verde text-white m-1 rounded p-2 text-xs md:text-sm"
              >
                {stack}
              </li>
            ))}
          </ul>
        </div>

        <a
          href="/RonanFernandoSalvador.pdf"
          target="_blank"
          rel="noreferrer"
          className="flex gap-2 bg-white hover:scale-110 transition-all text-verde font-bold py-3 px-6 rounded mt-8"
        >
          <FaFileAlt className="w-6 h-6" />
          Visualizar Currículo
        </a>
      </div>
    </div>
  )
}
