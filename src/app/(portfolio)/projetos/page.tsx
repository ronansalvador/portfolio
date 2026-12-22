import React from 'react'
import CardProject from '../../components/CardProject'
import { frontProjects } from '../projetos/front'

function ProjectsPage() {
  return (
    <div className="portfolio-page projects-page">
      <header className="projects-heading">
        <p className="eyebrow">Trabalho em destaque</p>
        <h1>Projetos que tiram ideias do papel.</h1>
        <p>
          Uma seleção de aplicações e experiências que demonstram meu trabalho
          com desenvolvimento web, interfaces e integração de sistemas.
        </p>
      </header>
      <div className="projects-grid">
        {frontProjects.map((project) => (
          <CardProject key={project.id} project={project} />
        ))}
      </div>
      <p className="projects-note">
        Quer conhecer outros projetos ou conversar sobre uma solução?{' '}
        <a href="/contato">Vamos conversar.</a>
      </p>
    </div>
  )
}

export default ProjectsPage
