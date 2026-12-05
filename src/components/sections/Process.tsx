import { useEffect, useRef } from 'react'
import { steps } from '../../data/content'
import { gsap, prefersReducedMotion } from '../../lib/scroll'
import { Reveal, SplitText } from '../ui/Reveal'

export function Process() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const animate = (axis: 'scaleX' | 'scaleY') => {
        gsap.fromTo(
          '[data-line-fill]',
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
          },
        )
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) => {
          gsap.fromTo(
            el.querySelector('[data-dot]'),
            { scale: 0.4, backgroundColor: '#e8dfcb' },
            {
              scale: 1,
              backgroundColor: '#f5a623',
              ease: 'back.out(2)',
              duration: 0.6,
              scrollTrigger: { trigger: el, start: axis === 'scaleX' ? 'top 65%' : 'top 70%', toggleActions: 'play none none reverse' },
            },
          )
          gsap.from(el.querySelectorAll('[data-step-text]'), {
            y: 24,
            opacity: 0,
            stagger: 0.08,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 80%' },
          })
        })
      }
      mm.add('(min-width: 1024px)', () => animate('scaleX'))
      mm.add('(max-width: 1023.98px)', () => animate('scaleY'))
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} aria-labelledby="processo-titulo" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow text-tinta">Como funciona</p>
          </Reveal>
          <SplitText id="processo-titulo" text="Do primeiro contato à solução." className="h-section mt-6 text-balance" highlight={[4]} />
        </div>

        <ol data-steps className="relative mt-16 grid gap-12 pl-12 lg:mt-24 lg:grid-cols-4 lg:gap-8 lg:pt-14 lg:pl-0">
          {/* linha conectando as etapas */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-areia-300 lg:top-[0.6875rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
            <span data-line-fill className="absolute inset-0 origin-top bg-sol lg:origin-left" />
          </span>

          {steps.map((s, i) => (
            <li key={s.title} data-step className="relative">
              <span
                data-dot
                aria-hidden
                className="absolute top-0.5 -left-12 grid size-6 place-items-center rounded-full bg-sol ring-8 ring-white lg:-top-14 lg:left-0"
              >
                <span className="size-2 rounded-full bg-white" />
              </span>
              <p data-step-text className="text-sm font-medium text-sol-600 tabular-nums">
                Etapa 0{i + 1}
              </p>
              <h3 data-step-text className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                {s.title}
              </h3>
              <p data-step-text className="mt-3 max-w-xs leading-relaxed text-tinta">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
