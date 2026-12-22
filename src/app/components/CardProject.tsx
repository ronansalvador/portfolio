import Image from 'next/image'
import React from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

export interface Project {
  id: number
  title: string
  description: string
  deploy?: string
  image: string
  imageAlt: string
  imageIsIllustration?: boolean
  category: string
  stacks?: string[]
  link: string
}

interface CardProjectProps {
  project: Project
}

const CardProject: React.FC<CardProjectProps> = ({ project }) => {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1440}
          height={900}
          priority={project.id === 1}
          className="project-image"
        />
        {project.imageIsIllustration && (
          <span className="project-image-note">Ilustração</span>
        )}
      </div>
      <div className="project-card-content">
        <p className="project-kicker">{project.category}</p>
        <h2>{project.title}</h2>
        <p className="project-description">{project.description}</p>
        <ul
          className="project-tags"
          aria-label={`Tecnologias de ${project.title}`}
        >
          {project.stacks?.map((stack) => (
            <li key={stack}>{stack}</li>
          ))}
        </ul>
        <div className="project-actions">
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> Código fonte
            </a>
          )}
          {project.deploy && (
            <a
              href={project.deploy}
              target="_blank"
              rel="noreferrer"
              className="project-live-link"
            >
              <FiExternalLink aria-hidden="true" /> Ver versão publicada
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default CardProject
