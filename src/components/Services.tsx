import { services } from '@/data/services'
import { ServiceIcon } from '@/components/ui/ServiceIcon'

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-content">
        <p className="section-kicker">מה אנחנו עושים</p>
        <h2 className="section-title">שירותים</h2>

        <ul className="mt-space-lg grid gap-space-md sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
              className="card group p-space-lg transition-[border-color,transform] duration-300
                         hover:-translate-y-0.5 hover:border-brand-fuchsia"
            >
              {/*
                האייקון דקורטיבי — הכותרת נושאת את המשמעות.
                צבע אחד מ-currentColor: teal-text במנוחה, accent-text ב-hover.
              */}
              <ServiceIcon
                name={s.icon}
                className="text-teal-text transition-colors duration-300 group-hover:text-accent-text"
              />

              <h3 className="mt-space-sm text-title">{s.title}</h3>

              <p className="mt-space-xs text-body text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
