'use client'
import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navegação principal">
        <Link
          href="/"
          className="brand-lockup"
          aria-label="Ronan Salvador, página inicial"
        >
          <span className="brand-mark">RS</span>
          <span>
            Ronan Salvador<span className="brand-dot">.</span>
          </span>
        </Link>

        <div className="mobile-menu-trigger">
          <button
            type="button"
            className="menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu principal"
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="desktop-nav">
          <Link href="/">Sobre</Link>
          <Link href="/projetos">Projetos</Link>
          <Link href="/contato">Contato</Link>
        </div>
        <ThemeToggle />
        <div className="header-socials">
          <a
            href="https://www.linkedin.com/in/ronansalvador/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn de Ronan Salvador"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a
            href="https://github.com/ronansalvador"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub de Ronan Salvador"
          >
            <FiGithub aria-hidden="true" />
          </a>
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="mobile-menu-backdrop" aria-hidden="true" />
        <Dialog.Panel className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <span className="brand-lockup">
              <span className="brand-mark">RS</span>
              <span>
                Ronan Salvador<span className="brand-dot">.</span>
                <small className="mobile-menu-caption">NAVEGAÇÃO</small>
              </span>
            </span>
            <button
              type="button"
              className="menu-button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fechar menu principal"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-nav-links" aria-label="Páginas do portfólio">
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
              <span className="mobile-nav-number">01</span>
              <span>
                Sobre<small>Conheça meu perfil</small>
              </span>
            </Link>
            <Link href="/projetos" onClick={() => setMobileMenuOpen(false)}>
              <span className="mobile-nav-number">02</span>
              <span>
                Projetos<small>Trabalhos selecionados</small>
              </span>
            </Link>
            <Link href="/contato" onClick={() => setMobileMenuOpen(false)}>
              <span className="mobile-nav-number">03</span>
              <span>
                Contato<small>Vamos conversar</small>
              </span>
            </Link>
          </nav>
          <Link
            href="/contato"
            className="mobile-menu-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            Entre em contato <span aria-hidden="true">↗</span>
          </Link>
          <div className="mobile-nav-socials">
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
        </Dialog.Panel>
      </Dialog>
    </header>
  )
}

export default Header
