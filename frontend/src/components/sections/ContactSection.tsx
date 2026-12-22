import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { company } from '../../data/company'
import { sendContactMessage } from '../../lib/contact'

const services = [
  'Web Development',
  'Mobile App Development',
  'Enterprise Software',
  'UI/UX Design',
  'E-Commerce',
  'Tech Training',
  'Corporate Training',
  'Digital Marketing',
  'Brand Identity',
  'Other',
]

export function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const field = (k: string) => String(form.get(k) ?? '')

    setStatus('sending')
    setError('')
    try {
      const result = await sendContactMessage({
        data: {
          name: field('name'),
          email: field('email'),
          phone: field('phone'),
          company: field('company'),
          service: field('service'),
          message: field('message'),
          website: field('website'),
          page: window.location.pathname,
        },
      })
      if (result.ok) {
        setStatus('sent')
      } else {
        setError(result.error)
        setStatus('idle')
      }
    } catch {
      setError(`We could not send your message. Email ${company.email} or message us on WhatsApp.`)
      setStatus('idle')
    }
  }

  const contactItems = [
    { icon: <MapPin size={20} />, label: 'Office', value: company.address },
    { icon: <Phone size={20} />, label: 'Phone', value: company.phone, href: `tel:+${company.whatsappNumber}` },
    { icon: <Mail size={20} />, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: `Chat on ${company.phone}`, href: company.whatsapp },
  ]

  return (
    <section id="contact" className="py-20 lg:py-28 bg-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get in touch"
          title="Let's Start a Conversation"
          subtitle="Whether you have a brief, an idea, or just a question, send it here and we'll reply within one business day."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactItems.map((item) => (
              <div key={item.label} className="card flex gap-4 p-5">
                <div className="w-11 h-11 rounded-lg bg-mist text-primary flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-ink text-[0.9375rem] hover:text-primary-light transition-colors font-medium"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-ink text-[0.9375rem] font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3 card p-6 sm:p-8">
            {status === 'sent' ? (
              <div className="text-center py-10" role="status">
                <div className="w-14 h-14 rounded-full bg-mist flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-ink mb-2">Message sent</h3>
                <p className="text-slate-500 mb-6">We'll reply to your email within one business day.</p>
                <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                {/* Honeypot: hidden from people, filled by bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-semibold text-slate-700 mb-1.5">Full name *</label>
                    <input id="c-name" name="name" required autoComplete="name" className="input-field" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email address *</label>
                    <input id="c-email" name="email" required type="email" autoComplete="email" className="input-field" placeholder="john@company.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">Phone or WhatsApp</label>
                    <input id="c-phone" name="phone" type="tel" autoComplete="tel" className="input-field" placeholder="+234 800 000 0000" />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-sm font-semibold text-slate-700 mb-1.5">Company / organisation</label>
                    <input id="c-company" name="company" autoComplete="organization" className="input-field" placeholder="Acme Corp" />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-service" className="block text-sm font-semibold text-slate-700 mb-1.5">What do you need? *</label>
                  <select id="c-service" name="service" required className="input-field" defaultValue="">
                    <option value="" disabled>Select a service...</option>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="block text-sm font-semibold text-slate-700 mb-1.5">Tell us about your project *</label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={5000}
                    className="input-field resize-none"
                    placeholder="Describe what you're building, your timeline, and any key requirements..."
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="submit" disabled={status === 'sending'} className="btn-primary flex-1 justify-center">
                    {status === 'sending' ? 'Sending...' : <>Send message <Send size={16} aria-hidden /></>}
                  </button>
                  <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
                    <MessageCircle size={16} aria-hidden /> Chat on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
