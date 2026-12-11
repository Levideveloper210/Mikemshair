import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X, MapPin, Phone, MessageCircle, Star, Clock, Search, ArrowRight, Sparkles, ShoppingBag, HeartHandshake, Store, Check, ChevronDown } from 'lucide-react';

import heroImg from 'container:///mnt/data/src/assets/b59b1a6aa4e6aade-image_d84ea5.png';
import boneStraightImg from 'container:///mnt/data/src/assets/5341a3ef82ef4d4a-image_20261211_180123.webp';
import bodyWaveImg from 'container:///mnt/data/src/assets/5b8b1caec31d7abb-image_20261211_180125.webp';
import deepWaveImg from 'container:///mnt/data/src/assets/76cb31b1d8a9d222-image_20261211_180118.webp';
import waterWaveImg from 'container:///mnt/data/src/assets/d40e0cdd1a6358a2-image_20261211_180121.webp';
import curlyImg from 'container:///mnt/data/src/assets/e3398225bb49e7ee-image_20261211_180119.webp';
import frontalImg from 'container:///mnt/data/src/assets/b26d4c5b844f5268-image_20261211_180114.webp';

type Page = 'home' | 'shop' | 'about' | 'contact';
type Product = { name: string; category: string; description: string; image: string; alt: string; crop?: string };

/* ——— Editable catalogue ——— */
const PRODUCTS: Product[] = [
  { name: 'Bone Straight Hair', category: 'Straight', description: 'Sleek, silky and smooth — a polished everyday classic.', image: boneStraightImg, alt: 'Bone straight hair extension with sleek, silky straight strands' },
  { name: 'Body Wave Hair', category: 'Wave', description: 'Soft, flowing waves with natural movement and volume.', image: bodyWaveImg, alt: 'Body wave hair extension with soft flowing waves' },
  { name: 'Deep Wave Hair', category: 'Wave', description: 'Defined, bouncy deep waves for full, glamorous volume.', image: deepWaveImg, alt: 'Deep wave hair extension with defined bouncy waves' },
  { name: 'Water Wave Hair', category: 'Wave', description: 'Soft water waves with a light, flowing finish.', image: waterWaveImg, alt: 'Water wave hair extension with soft, light waves' },
  { name: 'Curly Hair Extensions', category: 'Curly', description: 'Full, springy curls for bold volume and texture.', image: curlyImg, alt: 'Curly hair extension with full springy curls' },
  { name: 'Frontal Wigs', category: 'Wigs', description: 'Versatile frontal wigs for a seamless, natural-looking hairline.', image: frontalImg, alt: 'Frontal wig styled with a natural-looking hairline' },
  { name: 'Closure Wigs', category: 'Wigs', description: 'Neat, easy-to-wear closure wigs for a polished finish.', image: frontalImg, alt: 'Closure wig with a neat polished finish', crop: 'object-[50%_30%]' },
  { name: 'Other Hair Collections', category: 'All Collections', description: 'Explore more textures and styles — ask us what’s available.', image: heroImg, alt: 'Mikems Hair shop display with mannequins wearing different hair styles', crop: 'object-[50%_35%]' },
];

const PHONE_DISPLAY = '0813 507 9396';
const ADDRESS = 'Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=G22R%2BPP+Owerri';
const WA_BASE = 'https://wa.me/2348135079396?text=';
const waLink = (msg: string) => `${WA_BASE}${encodeURIComponent(msg)}`;
const GENERAL_WA = waLink('Hello Mikems Hair, I am interested in your hair extensions. Please can you share your available collections and prices?');
const productWa = (name: string) => waLink(`Hello Mikems Hair, I am interested in ${name}. Please can you confirm availability and price?`);

const NAV: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="leading-none">
      <span className="font-serif-display text-[26px] sm:text-[30px] font-semibold text-[var(--gold)] tracking-tight">Mikems</span>{' '}
      <span className={`text-[13px] sm:text-[14px] font-medium tracking-[0.42em] ${light ? 'text-white' : 'text-[var(--burgundy)]'}`}>HAIR</span>
    </span>
  );
}

function ProductCard({ product, onOrder }: { product: Product; onOrder?: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white soft-shadow transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--nude-soft)]">
        <img src={product.image} alt={product.alt} className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${product.crop || ''}`} loading="lazy" />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--burgundy)]">{product.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif-display text-[22px] leading-snug text-[var(--brown)]">{product.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{product.description}</p>
        <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-dark)]">Enquire for price</p>
        <a href={productWa(product.name)} target="_blank" rel="noopener" onClick={onOrder} className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--burgundy)] px-4 py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[var(--burgundy-deep)]">
          <MessageCircle className="h-4 w-4 shrink-0" /> Order on WhatsApp
        </a>
      </div>
    </article>
  );
}

function SectionHeading({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-dark)]">{kicker}</p>
      <h2 className="mt-3 font-serif-display text-[clamp(2rem,5vw,3rem)] leading-[1.08] text-[var(--burgundy)]">{title}</h2>
      {copy && <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">{copy}</p>}
      <div className="gold-rule mx-auto mt-6 w-24" />
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  const featured = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2], PRODUCTS[4]];
  const why = [
    { icon: Sparkles, title: 'Beautiful Hair Selections', text: 'A curated range of textures and styles to explore — from sleek straight looks to full, expressive curls.' },
    { icon: ShoppingBag, title: 'Convenient Ordering', text: 'Browse the collection here, then order in a few taps through WhatsApp. No complicated checkout.' },
    { icon: HeartHandshake, title: 'Customer-Focused Service', text: 'Ask questions, compare textures, and get help choosing the style that suits your occasion.' },
    { icon: Store, title: 'Local Owerri Location', text: 'Visit us at Maris Junction in Ikenegbu Layout, or reach us on WhatsApp wherever you are.' },
  ];
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[var(--burgundy-deep)]">
        <img src={heroImg} alt="Inside Mikems Hair shop in Owerri, with four mannequins wearing hair extensions beneath a gold Mikems Hair sign" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[var(--burgundy)]/72" style={{ background: 'linear-gradient(90deg, rgba(48,14,28,.92) 0%, rgba(88,27,50,.78) 52%, rgba(48,14,28,.42) 100%)' }} />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[640px] sm:px-8 sm:py-20">
          <p className="animate-fade-up text-[12px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">Hair Extensions Supplier · Owerri</p>
          <h1 className="animate-fade-up delay-1 mt-5 max-w-2xl font-serif-display text-[clamp(2.7rem,7vw,5rem)] leading-[1.02] text-white">Beautiful Hair.<br /><span className="italic text-[var(--gold)]">Timeless Confidence.</span></h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-xl text-[17px] leading-relaxed text-white/90">Premium hair extensions, thoughtfully selected in Owerri — for everyday elegance, special occasions, and everything in between.</p>
          <div className="animate-fade-up delay-3 mt-8 flex flex-wrap gap-3">
            <button onClick={() => go('shop')} className="flex min-h-[52px] items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-[15px] font-semibold text-[var(--burgundy-deep)] transition hover:bg-[#E5CB8E]">Explore Our Collection <ArrowRight className="h-4 w-4" /></button>
            <a href={GENERAL_WA} target="_blank" rel="noopener" className="flex min-h-[52px] items-center gap-2 rounded-full border border-white/60 px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10"><MessageCircle className="h-4 w-4" /> Chat With Us</a>
          </div>
          <div className="animate-fade-in delay-3 mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-white/85">
            <span>Owerri · Ikenegbu Layout</span><span className="text-[var(--gold)]">•</span><span>Closes 7:00 PM</span><span className="text-[var(--gold)]">•</span><span className="flex items-center gap-1"><Star className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" /> 5.0 stars (1 review)</span>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading kicker="Featured Collection" title="Loved textures, ready to explore" copy="A first look at some of the styles in the collection. Confirm availability and price on WhatsApp before you order." />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.name} product={p} />)}
        </div>
        <div className="mt-10 text-center"><button onClick={() => go('shop')} className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-[var(--burgundy)] px-7 py-3 text-[15px] font-semibold text-[var(--burgundy)] transition hover:bg-[var(--burgundy)] hover:text-white">View the Full Collection <ArrowRight className="h-4 w-4" /></button></div>
      </section>

      {/* WHY */}
      <section className="bg-[var(--nude-soft)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading kicker="Why Choose Mikems Hair?" title="Chosen with care, shared with warmth" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item) => (
              <div key={item.title} className="rounded-[22px] bg-white p-6 soft-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--nude)] text-[var(--burgundy)]"><item.icon className="h-6 w-6" /></div>
                <h3 className="mt-5 font-serif-display text-[21px] leading-snug text-[var(--brown)]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative overflow-hidden rounded-[28px] card-shadow">
          <img src={heroImg} alt="Mannequins inside Mikems Hair showing a range of hair extension styles" className="aspect-[4/3] w-full object-cover" />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3"><p className="text-[12px] uppercase tracking-[0.18em] text-[var(--gold-dark)]">Visit us</p><p className="mt-1 text-[15px] font-medium text-[var(--brown)]">Maris Junction, Ikenegbu Layout</p></div>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-dark)]">Our Shop</p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,5vw,3rem)] leading-[1.08] text-[var(--burgundy)]">A supplier in Owerri, here to help you find your look.</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[var(--muted)]">Mikems Hair is a hair extension supplier at Maris Junction in Ikenegbu Layout, Owerri. Whether you are preparing for an occasion or refreshing your everyday style, you can explore the collection, ask questions, and order easily on WhatsApp.</p>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">We keep things simple: browse, enquire, and get clear answers on availability and price.</p>
          <button onClick={() => go('about')} className="mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[var(--burgundy-deep)]">More About Us <ArrowRight className="h-4 w-4" /></button>
        </div>
      </section>

      {/* LOCATION STRIP */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[var(--burgundy)] px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div className="flex items-start gap-4"><MapPin className="mt-1 h-6 w-6 shrink-0 text-[var(--gold)]" /><div><h2 className="font-serif-display text-[24px] text-white">Find us in Ikenegbu</h2><p className="mt-1 max-w-xl text-[15px] leading-relaxed text-white/85">{ADDRESS} · Plus Code: G22R+PP Owerri</p></div></div>
          <a href={MAPS_URL} target="_blank" rel="noopener" className="flex min-h-[50px] shrink-0 items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-[15px] font-semibold text-[var(--burgundy-deep)]">Get Directions <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-[var(--nude)]">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
          <h2 className="font-serif-display text-[clamp(2.1rem,5vw,3.4rem)] leading-tight text-[var(--burgundy)]">Find the hair you love.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[var(--muted)]">Tell us the texture you have in mind — we will confirm what is available and the price.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={GENERAL_WA} target="_blank" rel="noopener" className="flex min-h-[52px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-7 py-3.5 text-[15px] font-semibold text-white"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
            <button onClick={() => go('shop')} className="flex min-h-[52px] items-center gap-2 rounded-full border-2 border-[var(--burgundy)] px-7 py-3.5 text-[15px] font-semibold text-[var(--burgundy)]">View Collection</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShopPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Straight', 'Wave', 'Curly', 'Wigs', 'All Collections'];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => (category === 'All' || p.category === category) && (!q || `${p.name} ${p.description}`.toLowerCase().includes(q)));
  }, [query, category]);
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-dark)]">Shop the Collection</p>
        <h1 className="mt-3 font-serif-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] text-[var(--burgundy)]">Shop the Collection</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">Sample catalogue — please confirm availability and price on WhatsApp. All products easy to edit.</p>
      </div>

      <div className="mt-10 rounded-[24px] bg-white p-4 soft-shadow sm:p-5">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--muted)]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search bone straight, wigs, curls…" className="h-[52px] w-full rounded-full border border-[var(--nude)] bg-[var(--cream)] pl-11 pr-4 text-[15px] text-[var(--ink)]" />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={`min-h-[42px] rounded-full px-4 py-2 text-[14px] font-medium transition ${category === c ? 'bg-[var(--burgundy)] text-white' : 'bg-[var(--nude-soft)] text-[var(--brown)] hover:bg-[var(--nude)]'}`}>{c}</button>
          ))}
        </div>
      </div>

      <p className="mt-8 text-[14px] font-medium text-[var(--muted)]" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'style' : 'styles'} shown</p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-[24px] border border-dashed border-[var(--gold)] bg-[var(--nude-soft)] px-6 py-14 text-center">
          <h2 className="font-serif-display text-[26px] text-[var(--burgundy)]">No matches</h2>
          <p className="mx-auto mt-3 max-w-md text-[16px] text-[var(--muted)]">No matches — try another search or chat on WhatsApp.</p>
          <a href={GENERAL_WA} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-6 py-3 text-[15px] font-semibold text-white"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => <ProductCard key={p.name} product={p} />)}
        </div>
      )}

      <div className="mt-14 rounded-[24px] bg-[var(--burgundy)] px-6 py-10 text-center sm:px-10">
        <h2 className="font-serif-display text-[28px] text-white sm:text-[32px]">Can’t find what you want?</h2>
        <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-white/85">Send us the texture or style you have in mind and we will let you know what is available.</p>
        <a href={waLink('Hello Mikems Hair, I am looking for a hair style I could not find in the collection. Please can you help me?')} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-[15px] font-semibold text-[var(--burgundy-deep)]"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
      </div>
    </div>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  const expect = [
    { title: 'Help choosing a texture', text: 'Tell us the look you want and we will talk through the options in the collection.' },
    { title: 'Clear enquiry on WhatsApp', text: 'Ask about availability and price directly — no complicated checkout or hidden steps.' },
    { title: 'Visit in-store at Ikenegbu', text: 'Come and see us at Maris Junction, 273 Ikenegbu Layout, Owerri.' },
    { title: 'A warm, personal welcome', text: 'Every enquiry is handled personally, whether you visit in person or message us online.' },
  ];
  const values = [
    { title: 'Quality Selection', text: 'Textures and styles chosen with care for the looks our customers love.' },
    { title: 'Personal Service', text: 'Friendly, one-to-one help — from first question to final choice.' },
    { title: 'Transparency', text: 'Clear answers on price and availability before you decide.' },
    { title: 'Local & Accessible', text: 'Based in Ikenegbu, Owerri — easy to visit and easy to reach on WhatsApp.' },
  ];
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-dark)]">About Us</p>
        <h1 className="mt-3 max-w-3xl font-serif-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] text-[var(--burgundy)]">A welcoming place for beautiful hair.</h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">Mikems Hair is a hair extension supplier in Owerri, Imo State — a shop built around beautiful selections, honest help, and easy ordering.</p>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden rounded-[28px] card-shadow"><img src={heroImg} alt="Inside Mikems Hair in Owerri, with mannequins wearing hair extensions beneath the gold shop sign" className="h-full min-h-[320px] w-full object-cover" /></div>
        <div>
          <h2 className="font-serif-display text-[clamp(1.9rem,4vw,2.6rem)] leading-tight text-[var(--burgundy)]">Our brand story</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">Today, Mikems Hair is a place where customers can explore a thoughtfully chosen collection of hair extensions and wigs — from sleek bone straight styles to full, expressive curls.</p>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">Our focus is simple: beautiful selections, honest help choosing, and easy WhatsApp ordering. Whether you are shopping for everyday elegance or a special occasion, we want choosing your hair to feel calm, personal, and enjoyable.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--nude-soft)] px-5 py-4"><Star className="h-5 w-5 fill-[var(--gold)] text-[var(--gold)]" /><p className="text-[15px] font-medium text-[var(--brown)]">5.0 stars (1 review) on Google</p></div>
        </div>
      </section>

      <section className="bg-[var(--nude-soft)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading kicker="What To Expect" title="What customers can expect" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {expect.map((item, i) => (
              <div key={item.title} className="flex gap-4 rounded-[20px] bg-white p-6 soft-shadow"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--burgundy)] font-serif-display text-[17px] text-white">{i + 1}</span><div><h3 className="font-serif-display text-[20px] text-[var(--brown)]">{item.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{item.text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading kicker="Our Values" title="The values behind every recommendation" />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (<div key={v.title} className="rounded-[22px] border border-[var(--nude)] bg-white p-6"><h3 className="font-serif-display text-[21px] text-[var(--burgundy)]">{v.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{v.text}</p></div>))}
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-[24px] bg-[var(--burgundy)] p-6 sm:p-8 lg:grid-cols-2">
          <div><h2 className="font-serif-display text-[26px] text-white">Visit us in Owerri</h2><p className="mt-3 text-[15px] leading-relaxed text-white/85">{ADDRESS}</p><p className="mt-2 text-[15px] text-white/85">Plus Code: G22R+PP Owerri · Closes at 7:00 PM</p></div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end"><a href={MAPS_URL} target="_blank" rel="noopener" className="flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-[15px] font-semibold text-[var(--burgundy-deep)]"><MapPin className="h-4 w-4" /> Get Directions</a><a href={GENERAL_WA} target="_blank" rel="noopener" className="flex min-h-[50px] items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-[15px] font-semibold text-white"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a></div>
        </div>
        <div className="mt-8 text-center"><button onClick={() => go('shop')} className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-7 py-3 text-[15px] font-semibold text-white">Explore the Collection <ArrowRight className="h-4 w-4" /></button></div>
      </section>
    </div>
  );
}

function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) next.phone = 'Please enter your phone number.';
    else if (digits.length < 10) next.phone = 'Phone number needs at least 10 digits.';
    if (!message.trim()) next.message = 'Please enter your message.';
    setErrors(next);
    if (Object.keys(next).length > 0) { setSent(false); return; }
    const text = `Hello Mikems Hair, my name is ${name.trim()}. My phone is ${phone.trim()}. ${message.trim()}`;
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
  };

  const detailCards = [
    { icon: Phone, title: 'Phone', content: PHONE_DISPLAY, action: { label: 'Call now', href: 'tel:+2348135079396' } },
    { icon: MessageCircle, title: 'WhatsApp', content: PHONE_DISPLAY, action: { label: 'Chat on WhatsApp', href: GENERAL_WA } },
    { icon: MapPin, title: 'Address', content: ADDRESS, action: { label: 'Get Directions', href: MAPS_URL } },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-dark)]">Contact Us</p>
      <h1 className="mt-3 max-w-3xl font-serif-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] text-[var(--burgundy)]">Let’s find your next look.</h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[var(--muted)]">Reach us by phone, WhatsApp, or in person — or send your details below and we will open a prefilled WhatsApp message for you.</p>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {detailCards.map((c) => (
            <div key={c.title} className="rounded-[22px] bg-white p-6 soft-shadow">
              <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--nude)] text-[var(--burgundy)]"><c.icon className="h-5 w-5" /></span><h2 className="font-serif-display text-[21px] text-[var(--brown)]">{c.title}</h2></div>
              <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{c.content}</p>
              <a href={c.action.href} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--burgundy)] px-5 py-2.5 text-[14px] font-semibold text-[var(--burgundy)]">{c.action.label} <ArrowRight className="h-4 w-4" /></a>
            </div>
          ))}
          <div className="rounded-[22px] bg-[var(--burgundy)] p-6 text-white">
            <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-[var(--gold)]" /><h2 className="font-serif-display text-[21px]">Good to know</h2></div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">Closes at 7:00 PM</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">Facebook: <span className="font-medium text-white">Mikemshair</span></p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">Plus Code: G22R+PP Owerri</p>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 soft-shadow sm:p-8 lg:col-span-3">
          <h2 className="font-serif-display text-[26px] text-[var(--burgundy)]">Send an enquiry</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">Your details open in WhatsApp — nothing is sent until you press send there.</p>
          <div className="mt-7 space-y-5">
            <div><label htmlFor="name" className="mb-2 block text-[14px] font-semibold text-[var(--brown)]">Name *</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="h-[52px] w-full rounded-2xl border border-[var(--nude)] bg-[var(--cream)] px-4 text-[15px]" aria-invalid={!!errors.name} /><p className="mt-1.5 min-h-[18px] text-[13px] text-red-700" role="alert">{errors.name || ''}</p></div>
            <div><label htmlFor="phone" className="mb-2 block text-[14px] font-semibold text-[var(--brown)]">Phone Number *</label><input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="e.g. 0813 507 9396" className="h-[52px] w-full rounded-2xl border border-[var(--nude)] bg-[var(--cream)] px-4 text-[15px]" aria-invalid={!!errors.phone} /><p className="mt-1.5 min-h-[18px] text-[13px] text-red-700" role="alert">{errors.phone || ''}</p></div>
            <div><label htmlFor="message" className="mb-2 block text-[14px] font-semibold text-[var(--brown)]">Message *</label><textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Tell us the style, texture or wig you are interested in…" className="w-full rounded-2xl border border-[var(--nude)] bg-[var(--cream)] px-4 py-3 text-[15px]" aria-invalid={!!errors.message} /><p className="mt-1.5 min-h-[18px] text-[13px] text-red-700" role="alert">{errors.message || ''}</p></div>
            <button type="button" onClick={submit} className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[var(--burgundy)] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[var(--burgundy-deep)]"><MessageCircle className="h-5 w-5" /> Send via WhatsApp</button>
            {sent && <div className="flex items-start gap-3 rounded-2xl bg-[var(--nude-soft)] px-4 py-4" role="status"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--burgundy)] text-white"><Check className="h-4 w-4" /></span><p className="text-[15px] leading-relaxed text-[var(--brown)]">Your message is ready in WhatsApp. Press send in WhatsApp to deliver it to Mikems Hair.</p></div>}
          </div>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-[28px] bg-white soft-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          <div className="p-6 sm:p-8 lg:col-span-2"><h2 className="font-serif-display text-[26px] text-[var(--burgundy)]">Find us on the map</h2><p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{ADDRESS}</p><p className="mt-3 text-[15px] text-[var(--muted)]">Plus Code: <span className="font-medium text-[var(--brown)]">G22R+PP Owerri</span></p><a href={MAPS_URL} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-6 py-3 text-[15px] font-semibold text-white">Open in Google Maps <ArrowRight className="h-4 w-4" /></a></div>
          <div className="relative min-h-[280px] lg:col-span-3"><img src={heroImg} alt="The front of Mikems Hair shop in Owerri, with mannequins in the window and the gold Mikems Hair sign" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-[var(--burgundy)]"><MapPin className="h-4 w-4" /> Maris Junction · Ikenegbu</span></div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.title = 'Mikems Hair | Hair Extensions Supplier in Owerri, Imo State';
    const meta = document.querySelector('meta[name="description"]') || document.createElement('meta');
    meta.setAttribute('name', 'description');
    meta.setAttribute('content', 'Mikems Hair — hair extensions supplier in Owerri. Bone straight, body wave, deep wave, curly extensions, frontal & closure wigs at Maris Junction, Ikenegbu Layout. Order on WhatsApp.');
    if (!meta.parentNode) document.head.appendChild(meta);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMenuOpen(false);
  }, [page]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (p: Page) => setPage(p);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }} className="min-h-screen overflow-x-clip bg-[var(--cream)] text-[var(--ink)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--burgundy)] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>

      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className="sticky z-50 border-b border-[var(--nude)] bg-[var(--cream)]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <button onClick={() => go('home')} aria-label="Mikems Hair — go to Home" className="shrink-0"><Wordmark /></button>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <button key={item.id} onClick={() => go(item.id)} aria-current={page === item.id ? 'page' : undefined} className={`rounded-full px-4 py-2.5 text-[15px] font-medium transition ${page === item.id ? 'bg-[var(--burgundy)] text-white' : 'text-[var(--brown)] hover:bg-[var(--nude-soft)]'}`}>{item.label}</button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={GENERAL_WA} target="_blank" rel="noopener" className="hidden min-h-[46px] items-center gap-2 rounded-full bg-[var(--burgundy)] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[var(--burgundy-deep)] sm:flex"><MessageCircle className="h-4 w-4" /> WhatsApp Enquiry</a>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[var(--nude)] text-[var(--burgundy)] lg:hidden">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-[var(--nude)] bg-[var(--cream)] px-5 pb-6 pt-3 lg:hidden">
            {NAV.map((item) => (
              <button key={item.id} onClick={() => go(item.id)} aria-current={page === item.id ? 'page' : undefined} className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-[16px] font-medium ${page === item.id ? 'bg-[var(--burgundy)] text-white' : 'text-[var(--brown)] hover:bg-[var(--nude-soft)]'}`}>{item.label}<ArrowRight className="h-4 w-4" /></button>
            ))}
            <a href={GENERAL_WA} target="_blank" rel="noopener" className="mt-3 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[var(--burgundy)] px-6 py-3 text-[15px] font-semibold text-white"><MessageCircle className="h-4 w-4" /> WhatsApp Enquiry</a>
            <p className="mt-4 text-center text-[14px] text-[var(--muted)]">{PHONE_DISPLAY} · Closes 7:00 PM</p>
          </nav>
        )}
      </header>

      <main id="main">
        {page === 'home' && <HomePage go={go} />}
        {page === 'shop' && <ShopPage />}
        {page === 'about' && <AboutPage go={go} />}
        {page === 'contact' && <ContactPage />}
      </main>

      <footer className="bg-[var(--brown)] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          <div><Wordmark light /><p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">Premium hair extensions, thoughtfully selected in Owerri.</p><p className="mt-4 flex items-center gap-2 text-[14px] text-white/75"><Star className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" /> 5.0 stars (1 review)</p></div>
          <nav aria-label="Footer navigation"><h2 className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">Explore</h2><ul className="mt-4 space-y-2.5">{NAV.map((n) => <li key={n.id}><button onClick={() => go(n.id)} className="text-[15px] text-white/85 hover:text-white">{n.label}</button></li>)}</ul></nav>
          <div><h2 className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">Visit & Contact</h2><p className="mt-4 text-[15px] leading-relaxed text-white/85">{ADDRESS}</p><p className="mt-3 text-[15px] text-white/85">Phone / WhatsApp: <a href="tel:+2348135079396" className="font-medium text-white underline decoration-[var(--gold)] underline-offset-4">{PHONE_DISPLAY}</a></p><p className="mt-3 text-[15px] text-white/85">Facebook: Mikemshair</p><p className="mt-3 text-[15px] text-white/85">Closes at 7:00 PM · Plus Code: G22R+PP Owerri</p></div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[13px] text-white/65 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© 2026 Mikems Hair. All rights reserved.</span><span>Prices and availability — please confirm on WhatsApp.</span></div></div>
      </footer>

      <a href={WA_BASE} target="_blank" rel="noopener" aria-label="Chat with Mikems Hair on WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#1FA855] text-white shadow-2xl transition hover:scale-105"><MessageCircle className="h-7 w-7" /></a>
      {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-24 right-5 z-50 flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--nude)] bg-white text-[var(--burgundy)] shadow-xl"><ChevronDown className="h-5 w-5 rotate-180" /></button>}
    </div>
  );
}
