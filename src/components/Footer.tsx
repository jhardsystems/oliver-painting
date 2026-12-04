import { Link } from "react-router-dom";
import { businessConfig, isWhatsappConfigured, serviceLocations, whatsappLink } from "../config/business";
import { navigation, navigationCta } from "../data/navigation";
import { featuredServices } from "../data/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory/80">
      <div className="container-x relative grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <img
            src="/images/brand/logo-oliver-painting.jpg"
            alt="Logótipo Oliver Painting"
            width={900}
            height={900}
            loading="lazy"
            className="w-56 rounded-2xl"
          />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Empresa de pintura sediada em {businessConfig.city}, com serviço de pintura residencial e comercial em todo o Norte de Portugal.
          </p>
        </div>

        <nav aria-label="Rodapé — páginas" className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Páginas</h2>
          <ul className="mt-4 space-y-1.5 text-sm">
            {[...navigation, navigationCta].map((n) => (
              <li key={n.href}>
                <Link to={n.href} className="link-underline inline-block py-1 hover:text-ivory">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Serviços</h2>
          <ul className="mt-4 space-y-1.5 text-sm">
            {featuredServices.map((s) => (
              <li key={s.slug}>
                <Link to={`/servicos#${s.slug}`} className="link-underline inline-block py-1 hover:text-ivory">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Contactos</h2>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>Sede: {businessConfig.city}, {businessConfig.country}</li>
            {businessConfig.phone && (
              <li>
                <a href={`tel:${businessConfig.phone.replace(/\s/g, "")}`} className="link-underline inline-block py-1 hover:text-ivory">
                  {businessConfig.phone}
                </a>
              </li>
            )}
            {businessConfig.email && (
              <li>
                <a href={`mailto:${businessConfig.email}`} className="link-underline inline-block py-1 hover:text-ivory">
                  {businessConfig.email}
                </a>
              </li>
            )}
            {isWhatsappConfigured() && (
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1 hover:text-ivory">
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-ivory/65">Servimos: {serviceLocations.join(" · ")} e arredores.</p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {businessConfig.name}. Todos os direitos reservados.
          </p>
          <p className="font-display text-sm italic text-gold-light/80">“{businessConfig.tagline}”</p>
        </div>
      </div>
    </footer>
  );
}
