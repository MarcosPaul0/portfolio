import { getProfile } from '@/services/profile'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-muted-foreground">
        © {currentYear} {getProfile().name}
      </div>
    </footer>
  )
}
