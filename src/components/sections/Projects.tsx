import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { projectCategories, projects, type Project, type ProjectCategory } from '../../data/projects'
import { requestService } from '../../lib/events'
import { stopScroll } from '../../lib/scroll'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const
type Filter = 'Todos' | ProjectCategory


export function Projects() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [open, setOpen] = useState<Project | null>(null)
  const list = projects.filter((p) => filter === 'Todos' || p.category === filter)

  return (
    <section id="trabalhos" aria-labelledby="trabalhos-titulo" className="bg-areia py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <header className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SplitText id="trabalhos-titulo" text="Nosso trabalho na prática." className="h-section max-w-[14ch] text-balance" highlight={[3]} highlightClass="text-sol-600" />
          </div>

          {projects.length > 0 && (
          <Reveal delay={0.1}>
            <LayoutGroup>
              <div role="group" aria-label="Filtrar por categoria" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                {(['Todos', ...projectCategories] as Filter[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={filter === c}
                    onClick={() => setFilter(c)}
                    className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors duration-300 ${
                      filter === c ? 'text-areia' : 'text-tinta hover:text-noite'
                    }`}
                  >
                    {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-noite" transition={{ duration: 0.5, ease }} />}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </Reveal>
          )}
        </header>

        {projects.length > 0 ? (
          <ul className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.id}
                  className="mb-5 break-inside-avoid"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease, delay: i * 0.03 }}
                >
                  <ProjectCard project={p} onOpen={() => setOpen(p)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <Reveal className="mt-14">
            <div className="grid gap-10 rounded-[1.75rem] bg-white p-8 ring-1 ring-noite/5 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="h-card text-3xl uppercase sm:text-4xl">Registros dos nossos serviços em breve.</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-tinta">
                  Em breve você poderá acompanhar aqui relocações, instalações, manutenções e padronizações realizadas
                  pela nossa equipe. Enquanto isso, fale com a gente e conte o que o seu sistema precisa.
                </p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                <Button size="lg" onClick={() => requestService()}>
                  Solicitar atendimento
                </Button>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <AnimatePresence>{open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const title = project.title || `${project.category}: trabalho a publicar`
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full overflow-hidden rounded-3xl bg-white text-left ring-1 ring-noite/5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(15,42,68,0.35)]"
      aria-label={`Ver detalhes: ${title}`}
    >
      <div className="relative">
        <MediaSlot slot={project.cover} hoverZoom sizes="(min-width:1024px) 50vw, 100vw" />
        <span className="absolute top-4 left-4 rounded-full bg-areia/90 px-3 py-1 text-xs font-medium text-noite backdrop-blur">
          {project.category}
        </span>
        <span className="absolute top-4 right-4 grid size-10 scale-75 place-items-center rounded-full bg-sol text-noite opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
          <Maximize2 className="size-4" aria-hidden />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <h3 className="h-card text-xl uppercase">{title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-tinta/80">{project.description || 'Descrição do serviço a ser adicionada.'}</p>
        </div>
        {project.location && (
          <span className="flex shrink-0 items-center gap-1 text-xs text-tinta/70">
            <MapPin className="size-3.5" aria-hidden />
            {project.location}
          </span>
        )}
      </div>
    </button>
  )
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const all = [project.cover, ...project.gallery]
  const [index, setIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const title = project.title || `${project.category}: trabalho a publicar`

  useEffect(() => {
    stopScroll(true)
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % all.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + all.length) % all.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      stopScroll(false)
      prev?.focus()
    }
  }, [all.length, onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-noite-950/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-areia sm:rounded-3xl"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-noite text-areia transition-transform hover:rotate-90"
          aria-label="Fechar"
        >
          <X className="size-5" />
        </button>

        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <MediaSlot slot={{ ...all[index], ratio: '16:10' }} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-4 bottom-4 flex justify-between">
            <button type="button" aria-label="Imagem anterior" onClick={() => setIndex((i) => (i - 1 + all.length) % all.length)} className="grid size-11 place-items-center rounded-full bg-areia/90 text-noite backdrop-blur hover:bg-sol">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Próxima imagem" onClick={() => setIndex((i) => (i + 1) % all.length)} className="grid size-11 place-items-center rounded-full bg-areia/90 text-noite backdrop-blur hover:bg-sol">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-block rounded-full bg-noite px-3 py-1 text-xs font-medium text-areia">{project.category}</span>
            <h3 id="dialog-title" className="h-card mt-4 text-3xl uppercase sm:text-4xl">
              {title}
            </h3>
            {project.location && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-tinta">
                <MapPin className="size-4" aria-hidden /> {project.location}
              </p>
            )}
            <p className="mt-4 max-w-xl leading-relaxed text-tinta">{project.description || 'Descrição do serviço a ser adicionada.'}</p>
          </div>
          <ul className="flex gap-2 md:flex-col" aria-label="Imagens do trabalho">
            {all.map((img, i) => (
              <li key={img.src} className="w-20 md:w-24">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ver imagem ${i + 1} de ${all.length}`}
                  aria-current={i === index}
                  className={`block w-full overflow-hidden rounded-lg ring-2 transition ${i === index ? 'ring-sol' : 'ring-transparent opacity-70 hover:opacity-100'}`}
                >
                  <MediaSlot slot={{ ...img, ratio: '4:3' }} compact />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}
