import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { SectionHead } from '../components/chrome'

type Post = { title: string; link: string; date: string; minutes: number; thumb: string | null; tags: string[] }

const MEDIUM = 'https://medium.com/@Jaypatelbond'
const FEED = 'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@jaypatelbond'

const strip = (html = '') => {
  const d = document.createElement('div')
  d.innerHTML = html
  return (d.textContent || '').replace(/\s+/g, ' ').trim()
}
const https = (u?: string) => (u && /^https:\/\//i.test(u) ? u : null)
const firstImage = (html: string) => {
  const src = new DOMParser().parseFromString(html, 'text/html').querySelector('img')?.getAttribute('src') ?? ''
  // Medium's 1x1 tracking pixel is not a preview
  return /stat\?event|_\/stat/.test(src) ? null : https(src)
}

function usePosts() {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    fetch(FEED)
      .then((r) => r.json())
      .then((d) => {
        if (d.status !== 'ok' || !Array.isArray(d.items) || !d.items.length) throw new Error('feed')
        setPosts(
          d.items.slice(0, 5).map((it: Record<string, unknown>) => {
            const text = strip(String(it.content ?? it.description ?? ''))
            const date = new Date(String(it.pubDate).replace(' ', 'T'))
            return {
              title: String(it.title),
              link: https(String(it.link)) ?? MEDIUM,
              date: isNaN(+date) ? '' : date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
              minutes: Math.max(1, Math.round(text.split(' ').length / 225)),
              thumb: https(String(it.thumbnail ?? '')) || firstImage(String(it.content ?? '')),
              tags: Array.isArray(it.categories) ? (it.categories as string[]).slice(0, 2) : [],
            }
          }),
        )
      })
      .catch(() => setFailed(true))
  }, [])
  return { posts, failed }
}

export function Writing() {
  const { posts, failed } = usePosts()
  const [hovered, setHovered] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 22 })
  const sy = useSpring(y, { stiffness: 200, damping: 22 })
  const thumb = hovered !== null ? posts?.[hovered]?.thumb : null

  return (
    <section id="writing" className="relative py-28 md:py-40" aria-label="Writing">
      <div className="container-x">
        <SectionHead index="05" label="Writing" title="Notes from the" accent="trenches." />

        <div
          className="relative"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            x.set(e.clientX - r.left)
            y.set(e.clientY - r.top)
          }}
          onPointerLeave={() => setHovered(null)}
        >
          {/* floating preview that follows the pointer */}
          <AnimatePresence>
            {thumb && (
              <motion.img
                key={thumb}
                src={thumb}
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 z-20 hidden w-72 rounded-2xl border border-white/10 object-cover shadow-2xl md:block"
                style={{ x: sx, y: sy, translateX: '-50%', translateY: '-115%' }}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.35 }}
              />
            )}
          </AnimatePresence>

          <ul className="border-t border-line">
            {!posts && !failed &&
              [0, 1, 2].map((k) => (
                <li key={k} className="flex animate-pulse items-center gap-6 border-b border-line py-8">
                  <span className="h-3 w-16 rounded bg-white/10" />
                  <span className="h-6 flex-1 rounded bg-white/[0.07]" />
                </li>
              ))}

            {failed && (
              <li className="border-b border-line py-10 text-muted">
                The feed didn’t load just now.{' '}
                <a href={MEDIUM} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-accent underline-offset-4">
                  Read everything on Medium ↗
                </a>
              </li>
            )}

            {posts?.map((p, i) => (
              <motion.li
                key={p.link}
                onPointerEnter={() => setHovered(i)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Read"
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-7 md:gap-10 md:py-9"
                  >
                    <span className="eyebrow w-16 md:w-24">{p.date}</span>
                    <span className="text-xl font-medium tracking-tight transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-accent md:text-3xl">
                      {p.title}
                    </span>
                    <span className="flex items-center gap-4 text-sm text-muted">
                      <span className="hidden md:inline">{p.minutes} min</span>
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                        ↗
                      </span>
                    </span>
                  </a>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex justify-end">
          <a href={MEDIUM} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            All articles on Medium <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
