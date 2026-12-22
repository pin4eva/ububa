import { ArrowRight, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { LogoMark } from '../ui/Logo'

export function CTASection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ink rounded-2xl px-8 py-12 md:px-16 md:py-16 relative overflow-hidden">
          {/* Background decoration */}
          <LogoMark color="#F2F9FF" className="pointer-events-none absolute -right-6 -bottom-12 h-80 w-auto opacity-10 hidden md:block" />

          <div className="relative max-w-xl">
            <h2 className="section-title-white mb-4">
              Tell us what you're building.
            </h2>
            <p className="section-subtitle-white mb-10">
              Tell us what you're building. We'll tell you how we'd build it, what it would cost, and when we can start.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/contact" className="btn-accent">
                Start a project <ArrowRight size={17} />
              </a>
              <a href={`tel:+${company.whatsappNumber}`} className="btn-outline-white">
                <Phone size={16} /> {company.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
