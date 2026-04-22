import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: AcmortHome,
})

// ── SVG Icons ─────────────────────────────────────────────────────────────────

function ShieldLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 56" fill="none">
      <path
        d="M24 2L4 10V26C4 38.4 12.8 49.8 24 54C35.2 49.8 44 38.4 44 26V10L24 2Z"
        fill="#c8a84b"
        stroke="#e8c96a"
        strokeWidth="0.5"
      />
      <path
        d="M24 8L10 14V26C10 35.2 16.2 43.8 24 47.6C31.8 43.8 38 35.2 38 26V14L24 8Z"
        fill="#0c0c0c"
        fillOpacity="0.6"
      />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontFamily="'Bebas Neue', sans-serif"
        fontSize="14"
        fill="#c8a84b"
        letterSpacing="1"
      >
        A
      </text>
    </svg>
  )
}

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  )
}

function IconBag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function IconX() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function IconStar() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function IconTruck() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" strokeWidth="1.5">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconPremium() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
      <path d="M24 4l4.9 10 11 1.6-8 7.8 1.9 11L24 29.4 14.2 34.4l1.9-11L8 15.6l11-1.6z" stroke="#c8a84b" strokeWidth="1.5" fill="none"/>
    </svg>
  )
}

function IconUrban() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
      <rect x="8" y="20" width="8" height="20" stroke="#c8a84b" strokeWidth="1.5"/>
      <rect x="20" y="12" width="8" height="28" stroke="#c8a84b" strokeWidth="1.5"/>
      <rect x="32" y="16" width="8" height="24" stroke="#c8a84b" strokeWidth="1.5"/>
      <line x1="4" y1="40" x2="44" y2="40" stroke="#c8a84b" strokeWidth="1.5"/>
    </svg>
  )
}

function IconDesign() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="16" stroke="#c8a84b" strokeWidth="1.5"/>
      <circle cx="24" cy="24" r="6" stroke="#c8a84b" strokeWidth="1.5"/>
      <line x1="24" y1="4" x2="24" y2="14" stroke="#c8a84b" strokeWidth="1.5"/>
      <line x1="24" y1="34" x2="24" y2="44" stroke="#c8a84b" strokeWidth="1.5"/>
      <line x1="4" y1="24" x2="14" y2="24" stroke="#c8a84b" strokeWidth="1.5"/>
      <line x1="34" y1="24" x2="44" y2="24" stroke="#c8a84b" strokeWidth="1.5"/>
    </svg>
  )
}

function IconSecure() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
      <path d="M24 4L8 10v14c0 12 8 22 16 26 8-4 16-14 16-26V10L24 4z" stroke="#c8a84b" strokeWidth="1.5" fill="none"/>
      <polyline points="16 24 21 29 32 18" stroke="#c8a84b" strokeWidth="1.5"/>
    </svg>
  )
}

// ── Clothing SVG placeholder ───────────────────────────────────────────────────

const clothingColors = [
  '#1a1a1a', '#2a2a2a', '#1e2030', '#1a1510', '#252015', '#181818',
]

function ClothingPlaceholder({ id, category }: { id: number; category: string }) {
  const bg = clothingColors[(id - 1) % clothingColors.length]
  const isHoodie = category === 'Buzos' || category === 'Camperas'

  return (
    <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="280" height="280" fill={bg} />
      {/* subtle texture */}
      <rect width="280" height="280" fill="url(#grain)" opacity="0.04" />
      <defs>
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
        </filter>
        <rect id="grain" width="280" height="280" filter={`url(#grain-${id})`} />
      </defs>
      {isHoodie ? (
        // Hoodie silhouette
        <g transform="translate(70, 40)">
          <path
            d="M70 0 C55 0 40 8 30 20 L0 40 L20 55 L25 120 L115 120 L120 55 L140 40 L110 20 C100 8 85 0 70 0Z"
            fill="none"
            stroke="#c8a84b"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <path d="M55 0 C55 10 50 18 45 22 C60 22 80 22 95 22 C90 18 85 10 85 0Z"
            fill="none" stroke="#c8a84b" strokeWidth="1" strokeOpacity="0.4"/>
          <ellipse cx="70" cy="180" rx="30" ry="4" fill="#c8a84b" fillOpacity="0.06"/>
        </g>
      ) : (
        // T-shirt silhouette
        <g transform="translate(65, 55)">
          <path
            d="M75 0 L100 15 L150 10 L145 80 L5 80 L0 10 L50 15 Z"
            fill="none"
            stroke="#c8a84b"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <ellipse cx="75" cy="160" rx="30" ry="4" fill="#c8a84b" fillOpacity="0.06"/>
        </g>
      )}
      {/* ACMORT label */}
      <text
        x="140"
        y="248"
        textAnchor="middle"
        fontFamily="'Bebas Neue', sans-serif"
        fontSize="11"
        fill="#c8a84b"
        fillOpacity="0.5"
        letterSpacing="4"
      >
        ACMORT
      </text>
    </svg>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────

function AcmortHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [cartCount, setCartCount] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  const categories = ['Todos', 'Remeras', 'Buzos', 'Camperas']
  const filtered =
    activeFilter === 'Todos'
      ? products
      : products.filter((p) => p.category === activeFilter)

  function addToCart(name: string) {
    setCartCount((c) => c + 1)
    setToast(`${name} agregada al carrito`)
    setTimeout(() => setToast(null), 2500)
  }

  const navLinks = [
    { label: 'CATÁLOGO', href: '#catalogo' },
    { label: 'NOSOTROS', href: '#nosotros' },
    { label: 'CONTACTO', href: '#contacto' },
  ]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      {/* ── Toast ──────────────────────────────────────────────── */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 100,
            background: 'var(--surface)',
            border: '1px solid var(--gold-dim)',
            color: 'var(--text)',
            padding: '0.75rem 1.25rem',
            fontSize: '0.8rem',
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '0.04em',
            borderRadius: '2px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          }}
        >
          <span style={{ color: 'var(--gold)', marginRight: '0.5rem' }}>✓</span>
          {toast}
        </div>
      )}

      {/* ── Mobile Menu ────────────────────────────────────────── */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} style={{ zIndex: 60 }}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }}
        >
          <IconX />
        </button>
        <ShieldLogo size={48} />
        {navLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="font-display"
            style={{ fontSize: '2rem', color: 'var(--text)', textDecoration: 'none', letterSpacing: '0.1em' }}
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="acm-header">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <ShieldLogo size={36} />
            <span className="font-display" style={{ fontSize: '1.4rem', color: 'var(--text)', letterSpacing: '0.15em' }}>
              ACMORT
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', gap: '2.5rem' }} className="hidden md:flex">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--gold)')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-muted)')}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem', display: 'flex', transition: 'color 0.2s' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--gold)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              <IconSearch />
            </button>
            <button
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem', display: 'flex', position: 'relative', transition: 'color 0.2s' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--gold)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
            >
              <IconBag />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  background: 'var(--gold)', color: '#0c0c0c',
                  borderRadius: '50%', width: '16px', height: '16px',
                  fontSize: '0.55rem', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', display: 'flex', padding: '0.25rem' }}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="hero-section" style={{ paddingTop: '64px' }}>
        {/* Background model image */}
        <div className="hero-img-wrapper">
          <img src="/acmort-hero.png" alt="ACMORT Collection" />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ maxWidth: '600px', paddingTop: '4rem', paddingBottom: '4rem' }}>
            <p className="animate-fade-up" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              <span className="gold-line" />
              Nueva Colección 2026
            </p>
            <h1 className="font-display animate-fade-up delay-1" style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 0.95, color: 'var(--text)', marginBottom: '1.5rem' }}>
              VESTI <span style={{ color: 'var(--gold)' }}>SIMPLE</span>,<br />
              VESTI BIEN,<br />
              VESTI ACMORT
            </h1>
            <p className="animate-fade-up delay-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '420px' }}>
              Ropa urbana que combina calidad premium con estilo auténtico.
              Diseñada para quienes viven sin límites y se visten con intención.
            </p>
            <div className="animate-fade-up delay-3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#catalogo" className="btn-gold" style={{ padding: '0.85rem 2.2rem', textDecoration: 'none', fontSize: '0.75rem', display: 'inline-block', borderRadius: '2px' }}>
                COMPRAR AHORA
              </a>
              <a href="#nosotros" className="btn-outline" style={{ padding: '0.85rem 2.2rem', textDecoration: 'none', fontSize: '0.75rem', display: 'inline-block', borderRadius: '2px' }}>
                HACER PEDIDO
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ──────────────────────────────────────────── */}
      <div className="stat-bar">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          {[
            { icon: <IconStar />, num: '4.9+', label: 'CALIFICACIÓN' },
            { icon: <IconShield />, num: '100%', label: 'CALIDAD' },
            { icon: <IconTruck />, num: 'GBA', label: 'ENVÍO EXPRESS' },
            { icon: <IconClock />, num: '24/7', label: 'DISPONIBLE' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', textAlign: 'center', padding: '0.5rem' }}>
              {s.icon}
              <span className="font-display" style={{ fontSize: '1.4rem', color: 'var(--text)', letterSpacing: '0.05em' }}>{s.num}</span>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.18em', color: 'var(--text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Why ACMORT ─────────────────────────────────────────── */}
      <section id="nosotros" style={{ padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p className="section-label" style={{ marginBottom: '0.75rem' }}>Nuestra esencia</p>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text)', letterSpacing: '0.05em' }}>
              ¿POR QUÉ <span style={{ color: 'var(--gold)' }}>ACMORT</span>?
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5px', background: 'var(--border)' }}>
            {[
              { icon: <IconPremium />, title: 'CALIDAD PREMIUM', desc: 'Telas seleccionadas de primera línea. Cada prenda pasa por control de calidad antes de llegar a tus manos.' },
              { icon: <IconUrban />, title: 'ESTILO URBANO', desc: 'Diseño pensado para las calles. Cortes modernos que combinan con cualquier look sin perder identidad.' },
              { icon: <IconDesign />, title: 'DISEÑO IMPACTO', desc: 'Gráficas y estampados exclusivos. Cada colección cuenta una historia visual única y memorable.' },
              { icon: <IconSecure />, title: 'COMPRA SEGURA', desc: 'Proceso de compra protegido. Envíos con seguimiento y garantía de devolución sin preguntas.' },
            ].map((card, i) => (
              <div key={i} className="why-card" style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {card.icon}
                <h3 className="font-display" style={{ fontSize: '1.1rem', color: 'var(--text)', letterSpacing: '0.08em' }}>{card.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Catalog ────────────────────────────────────────────── */}
      <section id="catalogo" style={{ padding: '2rem 1.5rem 6rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <p className="section-label" style={{ marginBottom: '0.5rem' }}>Lo que tenemos</p>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text)', letterSpacing: '0.05em' }}>
                CATÁLOGO
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5px', background: 'var(--border)' }}>
            {filtered.map((product) => (
              <div key={product.id} className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="product-img" style={{ aspectRatio: '1', overflow: 'hidden' }}>
                  <ClothingPlaceholder id={product.id} category={product.category} />
                </div>
                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      {product.category} · {product.color}
                    </p>
                    <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)' }}>
                      {product.name}
                    </h3>
                  </div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1 }}>
                    {product.shortDescription}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <span className="font-display" style={{ fontSize: '1.3rem', color: 'var(--gold)', letterSpacing: '0.04em' }}>
                      ${product.price.toLocaleString('es-AR')}
                    </span>
                    <button
                      className="add-btn btn-gold"
                      onClick={() => addToCart(product.name)}
                      style={{ fontSize: '0.65rem', padding: '0.5rem 1rem', borderRadius: '2px', border: 'none', cursor: 'pointer' }}
                    >
                      AGREGAR
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Shipping Banner ────────────────────────────────────── */}
      <div className="shipping-banner" style={{ padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ width: '60px', height: '60px', border: '1px solid var(--gold-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <IconTruck />
            </div>
            <div>
              <h3 className="font-display" style={{ fontSize: '2rem', color: 'var(--text)', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                ENVÍO A TODO EL PAÍS
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Despachamos por correo. Seguimiento en tiempo real con número de tracking.
              </p>
            </div>
          </div>
          <a
            href="#catalogo"
            className="btn-gold"
            style={{ padding: '0.9rem 2.5rem', textDecoration: 'none', fontSize: '0.75rem', borderRadius: '2px', whiteSpace: 'nowrap' }}
          >
            HACER PEDIDO
          </a>
        </div>
      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="acm-footer" id="contacto">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <ShieldLogo size={32} />
                <span className="font-display" style={{ fontSize: '1.2rem', color: 'var(--text)', letterSpacing: '0.15em' }}>ACMORT</span>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                Marca de ropa urbana argentina.<br />
                Calidad, identidad y estilo sin compromisos.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                Navegación
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {['Catálogo', 'Nosotros', 'Contacto', 'Políticas de envío'].map((l) => (
                  <a key={l} href="#" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.83rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--text)')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-muted)')}>
                    {l}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                Contacto
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {[
                  { label: 'WhatsApp', val: '+54 11 XXXX-XXXX' },
                  { label: 'Instagram', val: '@acmort.oficial' },
                  { label: 'Email', val: 'contacto@acmort.ar' },
                ].map((c) => (
                  <p key={c.label} style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--text-muted)', marginRight: '0.4rem', fontSize: '0.7rem', letterSpacing: '0.1em' }}>{c.label}:</span>
                    {c.val}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              © 2026 ACMORT. Todos los derechos reservados.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              Hecho en Argentina 🇦🇷
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
