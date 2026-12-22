import { ArrowRight } from 'lucide-react'
import { LogoMark, brand } from '../ui/Logo'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-mist">
      {/* Oversized mark, very faint, bleeding off the left edge */}
      <LogoMark
        color={brand.blue}
        className="pointer-events-none absolute -left-24 top-24 h-136 w-auto opacity-[0.035]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy */}
          <div className="lg:col-span-6">
            <p className="text-[0.9375rem] font-medium text-primary mb-6">
              Software development and training, Port Harcourt
            </p>

            <h1 className="text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[3.75rem] font-semibold text-ink mb-6">
              We build the software institutions run on.
            </h1>

            <p className="text-lg leading-relaxed text-[#4b5c70] mb-9 max-w-136">
              Ububa designs and ships web, mobile and enterprise systems for universities, certification bodies and
              growing businesses in Nigeria and Canada. We also train the engineers who build them.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="/portfolio" className="btn-accent">
                See our work <ArrowRight size={17} aria-hidden />
              </a>
              <a href="/contact" className="btn-outline bg-white">
                Get a free quote
              </a>
            </div>

            <p className="mt-12 text-sm text-[#4b5c70] max-w-md border-l-2 border-accent pl-4">
              Since 2014, 150+ projects shipped for clients including the University of Port Harcourt and Touchstone
              Institute, Toronto.
            </p>
          </div>

          {/* Photo cut with the logo's slash, mark tile anchored at the corner */}
          <div className="lg:col-span-6 relative">
            <div className="hero-photo hero-photo-anim relative aspect-4/3 bg-line">
              <img
                src="/images/home-hero.jpg"
                alt="A developer's desk with code open on a laptop"
                className="absolute inset-0 w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="hero-mark-anim absolute -bottom-6 -left-3 sm:-left-6 w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white border border-line flex items-center justify-center">
              <LogoMark className="h-10 sm:h-12 w-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
