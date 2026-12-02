'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { sellerFaq } from '@/lib/sellerFaq'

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

const weBuy = [
  { t: 'Trading card shops',        d: 'Pokémon, Magic, Yu-Gi-Oh, One Piece, sports cards. Single sites, multi-site or online only.' },
  { t: 'Statue and figure dealers', d: 'Resin and polystone statues, anime figures, high-value collectibles sold to collectors.' },
  { t: 'Model kit retailers',       d: 'Gunpla, scale models, tools and paints, whether shop-based or shipping nationwide.' },
  { t: 'Miniatures and wargaming',  d: 'Warhammer and other systems, with or without gaming space and events.' },
  { t: 'Comic and memorabilia',     d: 'Back issues, graded slabs, film and TV memorabilia, signed and limited pieces.' },
  { t: 'Online and marketplace',    d: 'eBay, Etsy, Shopify and Amazon businesses in any of the categories above.' },
]

const steps = [
  { n:'01', t:'You get in touch', d:'A few lines is enough. What the business sells, roughly what it turns over, and what you are thinking about.' },
  { n:'02', t:'We reply honestly', d:'Usually within a day or two, with a straight answer on whether it is a fit. If it is not, we say so rather than stringing it out.' },
  { n:'03', t:'A proper conversation', d:'A call or a visit. We want to understand the stock, the customers, the suppliers and what you want to happen to the business.' },
  { n:'04', t:'Something in writing', d:'If it still makes sense for both of us, we put an outline to you covering price, structure and timing, with the reasoning behind it.' },
]

export default function SellYourBusinessPage() {
  useReveal()

  return (
    <>
      {/* HERO */}
      <section className="marble-bg pt-40 pb-24 lg:pt-48 lg:pb-32">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-6">For owners</p>
          <h1 className="font-serif text-display-xl text-[#0F2E1D] max-w-[20ch] mb-6">
            Sell your collectables business
          </h1>
          <p className="text-body-lg text-[#3C4A40] max-w-[58ch] mb-4">
            Prosaria buys hobby and collectables businesses in the UK and runs them. Trading cards, statues and figures, model kits, miniatures, comics and memorabilia, online or on a high street.
          </p>
          <p className="text-body-md text-[#4A574C] max-w-[58ch] mb-10">
            If you are thinking about selling, stepping back or winding down, we would like to hear from you. Talking to us is direct, confidential and costs nothing.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?type=owner" className="btn-primary">Start a conversation</Link>
            <Link href="/how-we-work" className="btn-outline-dark">How we work</Link>
          </div>
        </div>
      </section>

      {/* DIRECT ANSWER */}
      <section className="py-24 bg-[#F7F3EC]">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal">
              <p className="eyebrow mb-4">Who we are</p>
              <h2 className="font-serif text-display-md text-[#0F2E1D] mb-5 max-w-[22ch]">
                A buyer who is already in this industry.
              </h2>
              <div className="space-y-4">
                <p className="text-body-md text-[#4A574C]">
                  Prosaria owns and operates <a href="https://www.sultanofstatues.com" target="_blank" rel="noopener" className="underline decoration-[#E8650D] decoration-2 underline-offset-4 hover:text-[#123524]">Sultan of Statues</a>, a UK dealer in pre-owned collectible resin statues. We buy stock from collectors, hold it, photograph it, price it and deliver it ourselves.
                </p>
                <p className="text-body-md text-[#4A574C]">
                  So when we ask about your sell-through, your dead stock or which lines actually carry the margin, it is not a due diligence checklist. We are asking because we deal with the same things every week.
                </p>
                <p className="text-body-md text-[#4A574C]">
                  This is also the industry the founder collects in personally. That is the reason Prosaria is here rather than in any other sector.
                </p>
              </div>
            </div>
            <div className="relative w-full overflow-hidden rounded-2xl reveal reveal-delay-1"
              style={{aspectRatio:'4 / 3'}}>
              <Image
                src="/cards-binder.jpg"
                alt="Hands turning the pages of a binder of sleeved trading cards beside a deck box and toploaders"
                fill
                sizes="(max-width:1024px) 100vw, 600px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUY */}
      <section className="py-24 bg-[#FBF8F2]">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal">
            <p className="eyebrow mb-4">What we buy</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[24ch] mb-5">
              Anything in hobby and collectables.
            </h2>
            <p className="text-body-md text-[#4A574C] max-w-[56ch]">
              We are deliberately broad within one industry. If it sells to collectors and hobbyists and it trades, it is worth a conversation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {weBuy.map((b, i) => (
              <div key={b.t} className={`bg-white rounded-xl border border-[#123524]/12 p-7 reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="w-1.5 h-1.5 rounded-full bg-[#E8650D] mb-5" />
                <h3 className="font-serif text-display-sm text-[#0F2E1D] mb-3">{b.t}</h3>
                <p className="text-body-sm text-[#4A574C]">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="marble-bg py-24">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal">
            <p className="eyebrow mb-4">What happens next</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[24ch]">
              Four steps, no obligation.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <div key={s.n} className={`bg-white rounded-xl border border-[#123524]/12 p-8 reveal reveal-delay-${(i % 2) + 1}`}>
                <p className="text-label text-[#E8650D] mb-4">{s.n}</p>
                <h3 className="font-serif text-display-sm text-[#0F2E1D] mb-3">{s.t}</h3>
                <p className="text-body-sm text-[#4A574C]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#F7F3EC]">
        <div className="max-w-site mx-auto px-6 lg:px-10">
          <div className="mb-12 reveal">
            <p className="eyebrow mb-4">Questions owners ask</p>
            <h2 className="font-serif text-display-lg text-[#0F2E1D] max-w-[24ch]">
              Straight answers.
            </h2>
          </div>
          <div className="max-w-[80ch] space-y-4">
            {sellerFaq.map((item, i) => (
              <details key={item.q}
                className={`group bg-white rounded-xl border border-[#123524]/12 reveal reveal-delay-${(i % 2) + 1}`}
                open={i === 0}>
                <summary className="cursor-pointer list-none px-7 py-6 flex items-start gap-4">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E8650D] flex-shrink-0 transition-transform duration-200 group-open:scale-150" />
                  <h3 className="font-serif text-display-sm text-[#0F2E1D] flex-1">{item.q}</h3>
                </summary>
                <div className="px-7 pb-7 pl-[3.1rem]">
                  <p className="text-body-sm text-[#4A574C]">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#FBF8F2] border-t border-[#123524]/12">
        <div className="max-w-site mx-auto px-6 lg:px-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div className="reveal">
            <h2 className="font-serif text-display-md text-[#0F2E1D] max-w-[26ch] mb-4">
              Thinking about it is reason enough to get in touch.
            </h2>
            <p className="text-body-md text-[#4A574C] max-w-[52ch] mb-4">
              You do not need accounts, a valuation or a decision. A few lines about the business is plenty to start.
            </p>
            <p className="text-body-md text-[#4A574C]">
              <a href="tel:02030267906" className="hover:text-[#123524] transition-colors">020 3026 7906</a>
              <span className="mx-3">·</span>
              <a href="mailto:hello@prosaria.co.uk" className="hover:text-[#123524] transition-colors">hello@prosaria.co.uk</a>
            </p>
          </div>
          <Link href="/contact?type=owner" className="btn-primary flex-shrink-0 reveal reveal-delay-1">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  )
}
