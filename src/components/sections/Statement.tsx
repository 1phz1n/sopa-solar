import { site } from '../../data/site'
import { Symbol } from '../ui/Logo'
import { SplitText } from '../ui/Reveal'

/** Faixa de transição com o slogan oficial da marca, na cor Sol. */
export function Statement() {
  return (
    <section aria-label="Slogan" className="relative isolate overflow-hidden bg-sol text-noite">
      <div className="cells pointer-events-none absolute inset-0 -z-10 text-noite opacity-[0.06] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <Symbol variant="branco" className="pointer-events-none absolute top-1/2 -right-24 -z-10 w-[22rem] -translate-y-1/2 opacity-[0.18] sm:w-[30rem] lg:right-0 lg:w-[34rem]" />
      <div className="container-site py-24 sm:py-32 lg:py-40">
        <SplitText
          as="p"
          text={site.slogan}
          highlight={[5, 6]}
          highlightClass="text-white"
          className="max-w-[18ch] text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[5.5rem]"
        />
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-noite/70">
          {site.slogans.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
