import HeaderConstelacao from './components/HeaderConstelacao'
import './constelacao.css'

export const metadata = {
  title: 'Constelação Familiar | Ronan Salvador',
  description:
    'Conheça a proposta de constelação familiar de Ronan Salvador, os formatos de atendimento e como conversar antes de decidir.',
  authors: [{ name: 'Ronan Salvador', url: 'https://ronansalvador.com.br' }],
  keywords: [
    'constelação',
    'constelacao',
    'constelacao familiar',
    'constelação familiar',
    'atendimento individual',
    'constelação on-line',
    'constelação em grupo',
  ],
  icons: {
    icon: '/favicon.ico',
  },
}

export default function ConstelacaoLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="constelacao-shell">
      <HeaderConstelacao />
      <main className="constelacao-main">{children}</main>
      <footer className="const-footer">
        <a href="/constelacao" className="const-footer-brand">
          Ronan Salvador<span>.</span>
        </a>
        <p>
          Constelação familiar · Uma prática de reflexão, sem promessas de
          resultado.
        </p>
        <span>&copy; {new Date().getFullYear()} Ronan Salvador</span>
      </footer>
    </div>
  )
}
