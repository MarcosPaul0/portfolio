import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="flex flex-col items-start gap-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Olá, eu sou desenvolvedor.
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Este é o meu portfólio. Aqui você encontra meus projetos e um pouco
        sobre o meu trabalho.
      </p>
      <Button asChild>
        <Link to="/projects">Ver projetos</Link>
      </Button>
    </section>
  )
}
