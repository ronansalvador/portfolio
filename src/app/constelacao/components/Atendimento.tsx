import React from 'react'
import Button from './Button'

function Atendimento() {
  return (
    <Button
      link={`https://wa.me/5511994963639?text=${encodeURIComponent(
        'Olá, Ronan! Gostaria de saber mais sobre os atendimentos de constelação familiar.',
      )}`}
    >
      Conversar sobre atendimentos
    </Button>
  )
}

export default Atendimento
