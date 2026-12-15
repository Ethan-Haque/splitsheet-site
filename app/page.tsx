import { BuiltWith } from '@/components/sections/built-with'
import { FinalCta, Footer } from '@/components/sections/closing'
import { Faq } from '@/components/sections/faq'
import { Features } from '@/components/sections/features'
import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Nav } from '@/components/sections/nav'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Features />
        <Faq />
        <FinalCta />
        <BuiltWith />
      </main>
      <Footer />
    </>
  )
}
