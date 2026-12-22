'use client'
import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { BsInstagram } from 'react-icons/bs'
import { FiMessageCircle } from 'react-icons/fi'
import Link from 'next/link'
import Image from 'next/image'

function HeaderConstelacao() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <header className="const-header">
      <nav className="const-nav" aria-label="Navegação principal">
        <Link
          href="/constelacao"
          className="const-brand"
          aria-label="Ronan Salvador, início"
        >
          <Image
            src="/logo.png"
            alt=""
            className="const-brand-image"
            width={72}
            height={72}
          />
          <span>
            Ronan Salvador<small>CONSTELAÇÃO FAMILIAR</small>
          </span>
        </Link>
        <div className="const-mobile-trigger">
          <button
            type="button"
            className="const-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="const-desktop-links">
          <Link href="/constelacao#abordagem">A abordagem</Link>
          <Link href="/constelacao#como-funciona">Como funciona</Link>
          <Link href="/constelacao#atendimentos">Atendimentos</Link>
          <Link href="/constelacao#sobre">Sobre</Link>
          <Link href="/constelacao#duvidas">Dúvidas</Link>
        </div>
        <div className="const-nav-actions">
          <a
            className="const-nav-cta"
            href="https://wa.me/5511994963639?text=Ol%C3%A1%2C%20Ronan!%20Gostaria%20de%20saber%20mais%20sobre%20os%20atendimentos%20de%20constela%C3%A7%C3%A3o%20familiar."
            target="_blank"
            rel="noreferrer"
          >
            <FiMessageCircle aria-hidden="true" /> Fale comigo
          </a>
          <a
            className="const-instagram-link"
            href="https://www.instagram.com/ronansalvador/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram de Ronan Salvador"
          >
            <BsInstagram aria-hidden="true" />
          </a>
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="const-mobile-backdrop" aria-hidden="true" />
        <Dialog.Panel className="const-mobile-panel">
          <div className="const-mobile-top">
            <span className="const-mobile-brand-lockup">
              <span className="const-mobile-monogram">RS</span>
              <span className="const-mobile-brand">
                Ronan Salvador
                <small>CONSTELAÇÃO FAMILIAR</small>
              </span>
            </span>
            <button
              type="button"
              className="const-menu-button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <nav className="const-mobile-links" aria-label="Seções do site">
            <Link
              href="/constelacao#abordagem"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="const-mobile-number">01</span>
              <span>
                A abordagem<small>Conheça a proposta</small>
              </span>
            </Link>
            <Link
              href="/constelacao#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="const-mobile-number">02</span>
              <span>
                Como funciona<small>O primeiro passo</small>
              </span>
            </Link>
            <Link
              href="/constelacao#atendimentos"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="const-mobile-number">03</span>
              <span>
                Atendimentos<small>Individual, on-line e grupo</small>
              </span>
            </Link>
            <Link
              href="/constelacao#sobre"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="const-mobile-number">04</span>
              <span>
                Quem conduz<small>Sobre Ronan</small>
              </span>
            </Link>
            <Link
              href="/constelacao#duvidas"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="const-mobile-number">05</span>
              <span>
                Dúvidas<small>Perguntas frequentes</small>
              </span>
            </Link>
          </nav>
          <a
            className="const-nav-cta const-mobile-cta"
            href="https://wa.me/5511994963639?text=Ol%C3%A1%2C%20Ronan!%20Gostaria%20de%20saber%20mais%20sobre%20os%20atendimentos%20de%20constela%C3%A7%C3%A3o%20familiar."
            target="_blank"
            rel="noreferrer"
          >
            <FiMessageCircle aria-hidden="true" /> Conversar pelo WhatsApp
          </a>
          <a
            className="const-mobile-social"
            href="https://www.instagram.com/ronansalvador/"
            target="_blank"
            rel="noreferrer"
          >
            <BsInstagram aria-hidden="true" /> Acompanhe no Instagram
          </a>
        </Dialog.Panel>
      </Dialog>
    </header>
  )
}

export default HeaderConstelacao
