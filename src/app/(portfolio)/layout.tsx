import Header from '../components/Header'

export const metadata = {
  title: 'Ronan Salvador | Desenvolvedor Full Stack',
  description:
    'Portfólio de Ronan Salvador: desenvolvimento Full Stack, aplicações web, integrações e automação de processos.',
  icons: {
    icon: '/R.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="portfolio-shell">
      <Header />
      <main className="portfolio-main">{children}</main>
    </div>
  )
}
