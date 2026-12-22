import {
  Monitor, Smartphone, Building2, PenTool, ShoppingCart,
  GraduationCap, TrendingUp, Layers, ArrowRight,
} from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { services } from '../../data/services'

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor size={24} />,
  smartphone: <Smartphone size={24} />,
  'building-2': <Building2 size={24} />,
  'pen-tool': <PenTool size={24} />,
  'shopping-cart': <ShoppingCart size={24} />,
  'graduation-cap': <GraduationCap size={24} />,
  'trending-up': <TrendingUp size={24} />,
  layers: <Layers size={24} />,
}


export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Services Built for Enterprise Demands"
          subtitle="From custom software to brand design, we cover the full technology stack your business needs to compete globally."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <div key={service.id} className="card group">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-5 bg-mist text-primary group-hover:bg-ink group-hover:text-accent transition-colors">
                {iconMap[service.icon] ?? <Monitor size={24} />}
              </div>
              <h3 className="font-semibold text-ink text-[1.0625rem] mb-2">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{service.description}</p>
              <ul className="space-y-1">
                {service.features.slice(0, 3).map((f) => (
                  <li key={f} className="text-[0.8125rem] text-slate-500 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/contact" className="btn-primary">
            Discuss Your Project <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
