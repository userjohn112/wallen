import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import { services } from '../data/music';
import { YOUTUBE_CHANNEL } from '../data/videos';
import { BrandId, BrandLogo } from './BrandLogo';

export const DISCLAIMER = 'Unofficial fan-made site. Not affiliated with, endorsed by or connected to Morgan Wallen, his management or Big Loud Records.';

export const navItems = [{
  label: 'Home',
  path: '/'
}, {
  label: 'About',
  path: '/about'
}, {
  label: 'Music',
  path: '/music'
}, {
  label: 'Song Catalog',
  path: '/catalog'
}, {
  label: 'Tour',
  path: '/tour-dates'
}, {
  label: 'Travel',
  path: '/travel'
}, {
  label: 'Giving Back',
  path: '/giving'
}];

// Morgan Wallen's own social accounts, as linked from his official tour site.
export const socials: { name: BrandId; url: string }[] = [{
  name: 'Instagram',
  url: 'https://instagram.com/morganwallen'
}, {
  name: 'TikTok',
  url: 'https://tiktok.com/@morganwallen'
}, {
  name: 'X',
  url: 'https://twitter.com/morganwallen'
}, {
  name: 'Facebook',
  url: 'https://facebook.com/morgancwallen'
}, {
  name: 'YouTube',
  url: YOUTUBE_CHANNEL
}];

// Text wordmark in a free neon-style font. It is not the artist's logo, and "Fans" marks the site as fan-made.
export function Logo() {
  return <Link to="/" className="inline-flex items-center min-h-[44px] shrink-0" aria-label="Morgan Wallen Fans home">
      <span className="relative block w-[176px] sm:w-[196px] h-10">
        <span className="wordmark absolute left-0 top-0.5 text-[27px] sm:text-[30px] origin-left scale-x-[0.62]">Morgan Wallen</span>
        <span className="absolute right-0 -bottom-0.5 text-[11px] leading-none font-bold uppercase tracking-[0.3em] text-[#E3D3A3]/80">Fans</span>
      </span>
    </Link>;
}

export function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  // Close on Escape, and when a rotated or resized screen switches to the desktop nav.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const solid = !transparent || scrolled || open;
  return <>
      <header className={`${transparent ? 'fixed inset-x-0' : 'sticky'} top-0 z-50 transition-colors duration-300 ${solid ? 'bg-[#081112]/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <Logo />
          <nav className="hidden lg:flex items-center justify-end xl:gap-3" aria-label="Main">
            {navItems.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} className={({ isActive }) => `relative px-3 py-2 text-[13px] xl:text-[15px] font-bold uppercase tracking-[0.08em] xl:tracking-[0.12em] whitespace-nowrap transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-[#E3D3A3] after:transition-transform after:origin-left ${isActive ? 'text-[#E3D3A3] after:scale-x-100' : 'text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100'}`}>
                {item.label}
              </NavLink>)}
          </nav>
          <button type="button" onClick={() => setOpen(o => !o)} className="lg:hidden relative z-[70] -mr-2 p-2 text-white" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Rendered outside the header: the header's blur would otherwise trap this fixed panel inside its 64px box. */}
      {open && <div id="mobile-menu" className="lg:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 z-[60] bg-[#081112] overflow-y-auto">
          <nav className="flex flex-col px-6 py-6" aria-label="Mobile">
            {navItems.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `py-4 text-2xl font-black uppercase tracking-wide border-b border-white/10 ${isActive ? 'text-[#E3D3A3]' : 'text-white'}`}>
                {item.label}
              </NavLink>)}
          </nav>
        </div>}
    </>;
}

// Kept for pages that used the old back-button header.
export function PageHeader(_: { backTo?: string; backLabel?: string }) {
  return <Navbar />;
}

export function SectionTitle({ eyebrow, title, accent, text, align = 'center' }: { eyebrow?: string; title: string; accent?: string; text?: string; align?: 'center' | 'left' }) {
  return <div className={`mb-8 md:mb-12 ${align === 'center' ? 'text-center mx-auto' : 'text-left'} max-w-3xl`}>
      {eyebrow && <p className="text-[#E3D3A3] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase leading-tight">
        {title} {accent && <span className="text-[#E3D3A3]">{accent}</span>}
      </h2>
      {text && <p className="mt-4 text-white/65 text-sm sm:text-base md:text-lg leading-relaxed">{text}</p>}
    </div>;
}

export function SiteFooter() {
  return <footer className="bg-[#050c0d] border-t border-white/10 text-white/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:gap-10">
        <div className="col-span-2 lg:col-span-1 space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed">
            A fan-run tribute to Morgan Wallen's music, tours and giving. Made by fans, for fans.
          </p>
        </div>
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2 lg:mb-4">Explore</h3>
          <ul className="lg:space-y-2 text-sm">
            {navItems.map(item => <li key={item.path}><Link to={item.path} className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">{item.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2 lg:mb-4">Listen</h3>
          <ul className="lg:space-y-2 text-sm">
            {services.map(s => <li key={s.id}><a href={s.artist} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors"><BrandLogo brand={s.id} color={s.color} />{s.name}</a></li>)}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2 lg:mb-4">Official Links</h3>
          <ul className="lg:space-y-2 text-sm">
            <li><a href="https://morganwallen.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">morganwallen.com</a></li>
            <li><a href="https://morganwallenfoundation.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">Morgan Wallen Foundation</a></li>
            <li><a href="https://lasttimeicheckedtour.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">Last Time I Checked Tour</a></li>
            <li><a href="https://vip.lasttimeicheckedtour.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">Official Travel & VIP</a></li>
            <li><a href="https://shop.morganwallen.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">Official store</a></li>
            <li><Link to="/credits" className="inline-flex items-center min-w-[44px] min-h-[44px] lg:min-h-0 hover:text-[#E3D3A3] transition-colors">Photo credits & sources</Link></li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-5">
            {socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="inline-flex items-center justify-center w-11 h-11 border border-white/15 hover:border-[#E3D3A3] text-white/80 hover:text-[#E3D3A3] transition-colors">
                <BrandLogo brand={s.name} />
              </a>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-xs text-center space-y-1">
          <p>{DISCLAIMER}</p>
          <p className="text-white/35">© {new Date().getFullYear()} Morgan Wallen Fans. Facts current as of December 2026.</p>
        </div>
      </div>
    </footer>;
}
