import { ReactNode } from 'react'

interface ButtonProps {
  link: string
  className?: string
  children: ReactNode
  upperCase?: boolean
}

export default function Button({
  link,
  className,
  upperCase,
  children,
}: ButtonProps) {
  const renderChildren = (child: ReactNode) => {
    if (typeof child === 'string' && upperCase) {
      return child.toUpperCase()
    }
    return child
  }

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={`const-button const-button-primary ${upperCase ? 'const-button-uppercase' : ''} ${className ?? ''}`}
    >
      {renderChildren(children)}
    </a>
  )
}
