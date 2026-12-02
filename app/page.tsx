'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import HeroVideo from '@/components/HeroVideo'
import { sultanShowcase } from '@/lib/sultanShowcase'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

const lines = [
  {
    num: '01',
    img: '/shop-counter.jpg',
    imgAlt: 'Shelves of model kits, trading card boxes and a miniatures cabinet behind an independent hobby shop counter',
    title: 'Invest',
    body: 'We buy established businesses across hobby and collectables: trading card shops, statue and figure dealers, model kit retailers, miniatures stores, comics and memorabilia, online or on a high street.',
    href: '/what-we-invest-in',
    magnet: '/sell-your-business',
    magnetLabel: 'Sell your business',
  },
  {
    num: '02',
    img: '/cards-binder.jpg',
    imgAlt: 'Hands turning the pages of a binder of sleeved trading cards beside a deck box and toploaders',
    title: 'Improve',
    body: 'We work on what actually moves the numbers. Sourcing and purchasing discipline, stock turnover, margin, listing quality across ecommerce and marketplaces, supplier relationships and the daily running of the business.',
    href: '/how-we-work',
    magnet: '/how-we-work',
    magnetLabel: 'How we work',
  },
]

const buildLine = {
  title: 'Build',
  body: 'The objective is a durable retail business with repeat customers and a real community around it. We are building something that trades profitably, not a collection held in the hope it appreciates.',
}

const criteria = [
  'Established revenue and genuine repeat customers',
  'Stock that turns, bought at the right price',
  'A customer community that trusts the business',
  'Supplier and distributor relationships worth keeping',
  'Room to improve ecommerce, listings and fulfilment',
  'An owner considering succession or a change of direction',
]


export default function HomePage() {
  useReveal()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-14 lg:pb-32 overflow-hidden">
        <HeroVideo />

        <div className="relative max-w-site mx-auto px-6 lg:px-10 w-full pt-24 lg:pt-36 text-center" style={{zIndex:10}}>
          <p className="opacity-0 animate-fade-up" style={{
            fontFamily:'var(--font-sans)',
            fontSize:'clamp(1rem,2.2vw,1.3rem)',
            fontWeight:800,
            letterSpacing:'0.28em',
            textTransform:'uppercase',
            color:'#E8650D',
            marginBottom:'0.75rem',
            textShadow:'none',
            animationDelay:'0.1s',
            animationFillMode:'forwards',
          }}>
            Prosaria
          </p>
          <h1 className="opacity-0 animate-fade-up" style={{
            fontFamily:'var(--font-display)',
            fontSize:'clamp(2.75rem,7.5vw,6.5rem)',
            maxWidth:'1150px',
            marginLeft:'auto',
            marginRight:'auto',
            marginBottom:'1.5rem',
            textShadow:'none',
            animationDelay:'0.2s',
            animationFillMode:'forwards',
          }}>
            <span className="hero-line" style={{color:'#1B4D33'}}>Built for the hobby.</span>
            <span className="hero-line" style={{color:'#E8650D'}}>Run as a business.</span>
          </h1>
          <p className="opacity-0 animate-fade-up" style={{
            fontFamily:'var(--font-sans)',
            fontSize:'1.125rem',
            lineHeight:'1.65',
            color:'#2B2B26',
            maxWidth:'50ch',
            marginLeft:'auto',
            marginRight:'auto',
            marginBottom:'2.75rem',
            textShadow:'none',
            animationDelay:'0.35s',
            animationFillMode:'forwards',
          }}>
            Prosaria owns and acquires businesses across the hobby and collectables industry in the UK. We run what we buy, and we are looking for the next one.
          </p>
          <div className="flex flex-wrap gap-4 justify-center opacity-0 animate-fade-up"
            style={{animationDelay:'0.5s',animationFillMode:'forwards'}}>
            <Link href="/sell-your-business" className="btn-primary">Sell your business</Link>
            <Link href="/how-we-work" className="btn-outline">How we work</Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-20 pt-10 border-t border-[#0F2E1D]/15">
            {[
              { v:'Collectables',  l:'Cards, statues, figures, kits, comics' },
              { v:'Acquisitive',   l:'Actively buying in the UK' },
              { v:'Operators',     l:'We run what we buy' },
              { v:'Long Term',     l:'Built to trade, not to flip' },
            ].map((s, i) => (
              <div key={s.l} className="opacity-0 animate-fade-up"
                style={{animationDelay:`${0.6+i*0.1}s`,animationFillMode:'forwards'}}>
                <p className="mb-1.5" style={{
                  fontFamily:'var(--font-display)',
                  fontWeight:800,
                  textTransform:'uppercase',
                  fontSize:'clamp(1.3rem,2.4vw,1.85rem)',
                  lineHeight:'1.05',
                  color:'#0F2E1D',
                }}>{s.v}</p>
                <p className="text-label uppercase tracking-widest" style={{color:'#E8650D'}}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="bg-[#EFE9DE] border-y border-[#123524]/12 py-4">
        <div className="max-w-site mx-auto px-6 lg:px-10 flex flex-wrap items-center gap-6 lg:gap-12">
          <a href="tel:02030267906" className="flex items-center gap-2 text-sm text-[#4A574C] hover:text-[#123524] transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-[#123524] flex-shrink-0" />
            020 3026 7906
          </a>
          <a href="mailto:hello@prosaria.co.uk" className="flex items-center gap-2 text-sm text-[#4A574C] hover:text-[#123524] transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-[#123524] flex-shrink-0" />
            hello@prosaria.co.uk
          </a>
          <span className="flex items-center gap-2 text-sm text-[#4A574C]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#123524] flex-shrink-0" />
            66 Paul Street, London EC2A 4NA
          </span>
        </div>
      </section>

      {/* THE MARKET */}
      <section className="pt-20 pb-24 lg:pt-28 lg:pb-32 bg-[#F7F3EC]">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="max-w-[60ch] mb-10 reveal">
            <p className="eyebrow mb-4">The market</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] mb-5">
              Hobby and collectables.
            </h2>
            <p className="text-body-md text-[#4A574C]">
              Trading cards, resin statues and anime figures, Gundam and Gunpla kits, miniatures, comics and memorabilia. Sold in shops, online and at events, to customers who know exactly what they are looking at.
            </p>
          </div>
          {/* Container is narrower than the source, so object-cover crops the
              dead wall on the left and holds the shelving in frame. */}
          <div className="relative w-full overflow-hidden rounded-2xl reveal reveal-delay-1"
            style={{aspectRatio:'3 / 2'}}>
            <Image
              src="/shop-wide.jpg"
              alt="A specialist hobby shop interior with shelves of trading card products, collectibles and model kits"
              fill
              sizes="(max-width:1024px) 100vw, 1200px"
              className="object-cover"
              style={{objectPosition:'72% 50%'}}
              priority={false}
            />
          </div>
          <p className="text-label text-[#7E8A7E] mt-3">Illustrative imagery</p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="pb-40 bg-[#F7F3EC] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#123524]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-16 reveal">
            <p className="eyebrow mb-4">Our approach</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[24ch]">
              Invest. Improve. Build.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{background:'rgba(18,53,36,0.08)'}}>
            {lines.map((line, i) => (
              <div key={line.num}
                className={`bg-[#F7F3EC] p-10 lg:p-12 flex flex-col reveal reveal-delay-${i+1} group hover:bg-[#FBF8F2] transition-colors duration-300`}>
                <div className="relative w-full aspect-[16/9] mb-8 overflow-hidden rounded-xl">
                  <Image src={line.img} alt={line.imgAlt} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-500" sizes="(max-width:1024px) 100vw, 50vw" />
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#123524] group-hover:shadow-[0_0_10px_rgba(232,101,13,0.6)] transition-shadow duration-300" />
                  <p className="text-label text-[#123524]">{line.num}</p>
                </div>
                <h3 className="font-serif text-display-sm text-[#0F2E1D] mb-5">{line.title}</h3>
                <p className="text-body-sm text-[#4A574C] leading-relaxed flex-1 mb-8">{line.body}</p>
                <div className="mt-auto pt-6 border-t border-[#123524]/12 space-y-3">
                  <Link href={line.href} className="text-label text-[#4A574C] hover:text-[#4A574C] transition-colors uppercase tracking-widest block">
                    Learn more
                  </Link>
                  <Link href={line.magnet} className="block w-full text-center btn-primary text-[0.75rem] py-3">
                    {line.magnetLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#FBF8F2] border border-[#123524]/12 rounded-2xl p-10 lg:p-12 reveal reveal-delay-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#123524]" />
              <p className="text-label text-[#123524]">03</p>
            </div>
            <h3 className="font-serif text-display-sm text-[#0F2E1D] mb-5">{buildLine.title}</h3>
            <p className="text-body-md text-[#4A574C] leading-relaxed max-w-[62ch]">{buildLine.body}</p>
          </div>
        </div>
      </section>

      {/* WHAT WE LOOK FOR */}
      <section className="py-32 bg-[#FBF8F2]">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal">
            <p className="eyebrow mb-4">What we look for</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[26ch] mb-6">
              One industry. Disciplined on fundamentals.
            </h2>
            <p className="text-body-md text-[#4A574C] max-w-[56ch]">
              We stay inside hobby and collectables and the businesses that supply it. Within that industry we are deliberately broad: the fundamentals matter more than the category.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {criteria.map((item, i) => (
              <div key={item} className={`flex gap-4 items-start bg-white rounded-xl border border-[#123524]/12 px-6 py-5 reveal reveal-delay-${(i % 2) + 1}`}>
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E8650D] flex-shrink-0" />
                <p className="text-body-sm text-[#3C4A40]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="marble-bg py-32">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal">
            <p className="eyebrow mb-4">The portfolio</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[26ch] mb-5">
              One business so far. More to come.
            </h2>
            <p className="text-body-md text-[#4A574C] max-w-[58ch]">
              We own what we talk about. Everything below is a business Prosaria runs, not a client, a mandate or a deal we are working on.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#123524]/12 overflow-hidden reveal reveal-delay-1">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 relative min-h-[260px]">
                <Image
                  src={sultanShowcase[0].src}
                  alt={sultanShowcase[0].alt}
                  fill
                  sizes="(max-width:1024px) 100vw, 400px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-3 p-8 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-label uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{background:'#E8650D',color:'#FBF8F2'}}>Owned and operated</span>
                  <span className="text-label text-[#4A574C]">Since 2026</span>
                </div>
                <h3 className="font-serif text-display-md text-[#0F2E1D] mb-4">
                  Sultan of Statues
                </h3>
                <div className="space-y-4 mb-7">
                  <p className="text-body-md text-[#4A574C]">
                    A UK dealer in pre-owned collectible resin and polystone statues. We buy from collectors, hold the stock ourselves, photograph the actual pieces and deliver them personally, with free London collection and a handover guarantee.
                  </p>
                  <p className="text-body-md text-[#4A574C]">
                    It is a high-value, high-trust corner of the collectables market, and running it is where our understanding of stock, margin and collector demand actually comes from.
                  </p>
                </div>
                {/* Small showcase: live product photography from the store. */}
                <div className="mb-7">
                  <p className="text-label uppercase tracking-widest text-[#4A574C] mb-3">From the collection</p>
                  <div className="grid grid-cols-3 gap-3">
                    {sultanShowcase.map((piece) => (
                      <a key={piece.title}
                        href="https://www.sultanofstatues.com"
                        target="_blank" rel="noopener"
                        className="group block">
                        <div className="relative w-full overflow-hidden rounded-lg border border-[#123524]/10 bg-[#F7F3EC]"
                          style={{aspectRatio:'1 / 1'}}>
                          <Image
                            src={piece.src}
                            alt={piece.alt}
                            fill
                            sizes="(max-width:1024px) 30vw, 150px"
                            className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            loading="lazy"
                          />
                        </div>
                        <p className="text-[0.7rem] leading-tight mt-2 text-[#0F2E1D] font-medium">{piece.title}</p>
                        <p className="text-[0.65rem] leading-tight text-[#4A574C]">{piece.studio}</p>
                      </a>
                    ))}
                  </div>
                </div>

                <a href="https://www.sultanofstatues.com" target="_blank" rel="noopener"
                  className="btn-outline-dark inline-block">
                  Visit Sultan of Statues
                </a>
              </div>
            </div>
          </div>

          <p className="text-body-sm text-[#4A574C] mt-8 max-w-[58ch] reveal reveal-delay-2">
            We are actively looking for the next one. If you own a hobby or collectables business in the UK,{' '}
            <Link href="/sell-your-business" className="underline decoration-[#E8650D] decoration-2 underline-offset-4 hover:text-[#123524]">
              here is what selling to us looks like
            </Link>.
          </p>
        </div>
      </section>

      {/* A DIFFERENT KIND OF BUYER */}
      <section className="py-32 bg-[#FBF8F2]">
        <div className="max-w-site mx-auto px-6 lg:px-10 max-w-[70ch]">
          <p className="eyebrow mb-4 reveal">A different kind of buyer</p>
          <h2 className="font-serif text-display-lg text-[#0F2E1D] mb-8 max-w-[24ch] reveal">
            Built by owners. Understood as such.
          </h2>
          <div className="space-y-5 reveal reveal-delay-1">
            <p className="text-body-md text-[#3C4A40]">
              Most good hobby shops were built by someone who knew the product, looked after their regulars and earned their supplier relationships the slow way.
            </p>
            <p className="text-body-md text-[#3C4A40]">
              We approach those situations directly and practically, as people who intend to run the business rather than resell it.
            </p>
            <p className="text-body-md text-[#3C4A40]">
              Where there is a fit, we aim to understand what the owner wants, agree a sensible transaction and keep what works while improving what does not.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="light-section marble-bg py-32 relative overflow-hidden">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal order-2 lg:order-1">
              <div className="flex flex-col items-center text-center py-6">
                <div className="relative w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border border-[#D8CFC0] shadow-sm">
                  <Image
                    src="/nathan.jpg"
                    alt="Nathan Powell, Prosaria"
                    fill
                    className="object-cover"
                    sizes="224px"
                  />
                </div>
                <p className="font-serif text-lg mt-5" style={{color:'#0F2E1D'}}>Nathan Powell</p>
                <p className="text-label mt-1" style={{color:'#123524'}}>Founder, Prosaria</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="line-accent mb-8 reveal" style={{background:'#E8650D'}} />
              <p className="eyebrow mb-5 reveal" style={{color:'#E8650D'}}>The business</p>
              <h2 className="font-serif text-display-lg mb-8 reveal reveal-delay-1" style={{color:'#0F2E1D'}}>
                Long-term thinking. Practical execution.
              </h2>
              <div className="space-y-5 reveal reveal-delay-2">
                <p className="text-body-md" style={{color:'#3C4A40'}}>
                  Retail rewards the unglamorous things: buying well, holding the right stock, turning it, listing it properly and looking after the customers who come back.
                </p>
                <p className="text-body-md" style={{color:'#3C4A40'}}>
                  That is where we put our capital and our attention. Nathan Powell runs Prosaria. When you get in touch, you speak to the person doing the work.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4 reveal reveal-delay-3">
                <Link href="/about" className="btn-outline-dark">About Prosaria</Link>
                <Link href="/contact" className="btn-primary">Start a conversation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-[#F7F3EC] border-t border-[#123524]/12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(232,101,13,0.08)_0%,transparent_70%)]" />
        <div className="relative max-w-site mx-auto px-6 lg:px-10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="reveal">
            <h2 className="font-serif text-display-md text-[#0F2E1D] max-w-[28ch] mb-3">
              Selling a collectables business in the UK?
            </h2>
            <p className="text-body-md text-[#3C4A40] max-w-[48ch] mb-4">
              Trading cards, statues, figures, model kits, miniatures, comics or memorabilia. Shop, online or both. If you are thinking about selling, stepping back or winding down, speak with us directly.
            </p>
            <p className="text-body-md text-[#4A574C]">
              <a href="tel:02030267906" className="hover:text-[#123524] transition-colors">020 3026 7906</a>
              <span className="mx-3 text-[#4A574C]">·</span>
              <a href="mailto:hello@prosaria.co.uk" className="hover:text-[#123524] transition-colors">hello@prosaria.co.uk</a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 reveal reveal-delay-1 flex-shrink-0">
            <Link href="/sell-your-business" className="btn-primary">Sell your business</Link>
            <Link href="/contact" className="btn-outline-dark">Start a conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
