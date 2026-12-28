import { LanguageProvider } from './i18n'
import { ThemeProvider } from './theme'
import { About } from './sections/About'
import { Cta } from './sections/Cta'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Metrics } from './sections/Metrics'
import { Nav } from './sections/Nav'
import { Pricing } from './sections/Pricing'
import { Showcase } from './sections/Showcase'
import { Steps } from './sections/Steps'
import { Testimonials } from './sections/Testimonials'

// The page is a stack of independent sections. Remove or reorder freely;
// copy for each language lives in src/content.ts.
export function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <Nav />
        <main>
          <Hero />
          <Features />
          <Steps />
          <About />
          <Showcase />
          <Metrics />
          <Testimonials />
          <Pricing />
          <Faq />
          <Cta />
        </main>
        <Footer />
      </ThemeProvider>
    </LanguageProvider>
  )
}
