import { Colophon } from '@/components/sections/colophon'
import { FeatureGallery } from '@/components/sections/feature-gallery'
import { FinalCta, Footer } from '@/components/sections/closing'
import { Hero } from '@/components/sections/hero'
import { Journey } from '@/components/sections/journey'
import { Nav } from '@/components/sections/nav'
import { SheetTabs } from '@/components/sections/sheet-tabs'
import { SplitAnatomy } from '@/components/sections/split-anatomy'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Journey />
        <SplitAnatomy />
        <FeatureGallery />
        <Colophon />
        <FinalCta />
      </main>
      <Footer />
      <SheetTabs />
    </>
  )
}
