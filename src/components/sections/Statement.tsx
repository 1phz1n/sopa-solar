import { images } from '../../data/assets'
import { site } from '../../data/site'
import { MediaSlot } from '../ui/MediaSlot'
import { SplitText } from '../ui/Reveal'

/** Faixa de transição com o slogan da marca sobre fotografia. */
export function Statement() {
  return (
    <section aria-label="Slogan" className="relative isolate overflow-hidden bg-noite text-areia">
      <MediaSlot slot={images.band} tone="dark" fill parallax={12} className="absolute! inset-0 -z-10" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-noite/95 via-noite/75 to-noite/30" />
      <div className="container-site py-28 sm:py-36 lg:py-44">
        <SplitText
          as="p"
          text={site.slogan}
          highlight={[5, 6]}
          highlightClass="text-sol"
          className="max-w-[16ch] font-display text-[3rem] leading-[0.98] font-extrabold uppercase sm:text-7xl lg:text-[6.5rem]"
        />
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-areia/75">
          {site.slogans.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
