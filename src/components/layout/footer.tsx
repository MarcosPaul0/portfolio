import { getProfile } from '@/services/profile'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-page justify-between gap-4 px-6 py-7 text-sm text-muted-foreground">
        <span>
          © {currentYear} {getProfile().name}
        </span>
        <a href="#inicio" className="transition-control hover:text-primary">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
