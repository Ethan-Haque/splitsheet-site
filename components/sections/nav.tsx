import { Container, Logo, buttonClass } from '@/components/ui/primitives'
import { SIGNUP_URL } from '@/lib/site'

const LINKS = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#faq', label: 'FAQ' },
  { href: '#built-with', label: 'How it’s built' },
]

// No menu toggle on phones: the logo and the one call to action fit, and the
// page is short enough to scroll. That keeps the nav a Server Component.
export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6">
        <a href="#top" className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
          <Logo />
          <span className="sr-only">, back to top</span>
        </a>
        <nav aria-label="Sections" className="ml-auto max-md:hidden">
          <ul className="flex items-center gap-1 text-sm text-muted-foreground">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-3 py-2 transition-colors hover:bg-muted hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={SIGNUP_URL} className={buttonClass('primary', 'md') + ' max-md:ml-auto'}>
          Start a trip
        </a>
      </Container>
    </header>
  )
}
