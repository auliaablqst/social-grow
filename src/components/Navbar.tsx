import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useActiveSection from '../hooks/useActiveSection'
import Logo from './Logo'

type NavigationItem = {
  label: string
  id: string
}

type IndicatorPosition = {
  left: number
  top: number
  width: number
  height: number
}

const navigationItems: NavigationItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Service', id: 'service' },
  { label: 'Portofolio', id: 'portofolio' },
  { label: 'Review', id: 'review' },
  { label: 'Contact', id: 'contact' },
]

const navigationSectionIds = navigationItems.map((item) => item.id)
const whatsappUrl = 'https://wa.me/6287824962012'

function getLinkClasses(item: NavigationItem, activeId: string) {
  const active = item.id === activeId

  return `relative z-10 inline-flex min-h-11 items-center justify-center rounded-full px-3 py-2.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy xl:px-3.5 xl:text-sm ${
    active ? 'text-periwinkle' : 'text-navy hover:text-periwinkle'
  }`
}

function Navbar() {
  const { activeId, lockActiveSection } =
    useActiveSection(navigationSectionIds)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [indicator, setIndicator] = useState<IndicatorPosition>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  })
  const navRef = useRef<HTMLElement>(null)
  const desktopMenuRef = useRef<HTMLUListElement>(null)
  const desktopLinkRefs = useRef(new Map<string, HTMLAnchorElement>())

  useLayoutEffect(() => {
    const menu = desktopMenuRef.current
    const activeLink = desktopLinkRefs.current.get(activeId)
    if (!menu || !activeLink) return

    let frame = 0
    const measureActiveLink = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const menuRect = menu.getBoundingClientRect()
        const linkRect = activeLink.getBoundingClientRect()
        setIndicator({
          left: linkRect.left - menuRect.left,
          top: linkRect.top - menuRect.top,
          width: linkRect.width,
          height: linkRect.height,
        })
      })
    }

    measureActiveLink()
    window.addEventListener('resize', measureActiveLink, { passive: true })

    const resizeObserver =
      'ResizeObserver' in window ? new ResizeObserver(measureActiveLink) : null
    resizeObserver?.observe(menu)
    resizeObserver?.observe(activeLink)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', measureActiveLink)
      resizeObserver?.disconnect()
    }
  }, [activeId])

  useEffect(() => {
    if (!isMenuOpen) return

    const nav = navRef.current
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !nav?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    function handleResize() {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  function navigateToSection(id: string) {
    lockActiveSection(id)
    setIsMenuOpen(false)
  }

  return (
    <header className="floating-navbar pointer-events-none fixed inset-x-0 top-4 z-50">
      <nav
        ref={navRef}
        aria-label="Navigasi utama"
        className="pointer-events-auto relative mx-auto flex w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between gap-2 rounded-full border border-lavender/70 bg-white/80 px-3 py-2.5 shadow-[0_12px_35px_rgba(11,15,92,0.12)] backdrop-blur-md sm:gap-3 sm:px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4"
      >
        <Logo className="max-[374px]:gap-1.5" />

        <ul
          ref={desktopMenuRef}
          className="relative hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          <li
            aria-hidden="true"
            role="presentation"
            className="pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-lavender/60 transition-[transform,width,height] duration-300 ease-out will-change-transform"
            style={{
              width: indicator.width,
              height: indicator.height,
              transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            }}
          />
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                ref={(element) => {
                  if (element) desktopLinkRefs.current.set(item.id, element)
                  else desktopLinkRefs.current.delete(item.id)
                }}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'true' : undefined}
                onClick={() => navigateToSection(item.id)}
                className={getLinkClasses(item, activeId)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 justify-self-end items-center rounded-full bg-periwinkle px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#6b63e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:inline-flex"
        >
          Let&apos;s Grow Together
        </a>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          aria-controls="floating-mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-periwinkle text-white transition-colors hover:bg-[#6b63e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span className="relative h-5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                isMenuOpen
                  ? '-translate-y-1/2 rotate-45'
                  : '-translate-y-[0.5rem]'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-current transition-opacity duration-200 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                isMenuOpen
                  ? '-translate-y-1/2 -rotate-45'
                  : 'translate-y-[0.5rem]'
              }`}
            />
          </span>
        </button>

        <div
          id="floating-mobile-navigation"
          aria-label="Navigasi utama"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`absolute left-0 right-0 top-full mt-2 flex flex-col gap-2 rounded-3xl border border-lavender/70 bg-white p-3 shadow-[0_12px_35px_rgba(11,15,92,0.14)] transition-[opacity,transform] duration-250 ease-out will-change-transform sm:p-4 lg:hidden ${
            isMenuOpen
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {navigationItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => navigateToSection(item.id)}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 30}ms` : '0ms',
                  }}
                  className={`flex min-h-11 w-full items-center justify-start rounded-full px-4 py-2.5 text-sm font-medium transition-[opacity,transform,color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    isMenuOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0'
                  } ${
                    activeId === item.id
                      ? 'bg-lavender/60 text-periwinkle'
                      : 'text-navy hover:bg-lavender/40 hover:text-periwinkle'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isMenuOpen ? 0 : -1}
            className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-periwinkle px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#6b63e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Let&apos;s Grow Together
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
