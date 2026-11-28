import { useCallback, useEffect, useRef, useState } from 'react'

type ActiveSectionResult = {
  activeId: string
  lockActiveSection: (id: string) => void
}

function useActiveSection(ids: string[]): ActiveSectionResult {
  const [activeId, setActiveId] = useState(() => {
    const hashId = window.location.hash.slice(1)
    return ids.includes(hashId) ? hashId : (ids[0] ?? '')
  })
  const [lockedSection, setLockedSection] = useState<string | null>(null)
  const lockedSectionRef = useRef<string | null>(null)

  const lockActiveSection = useCallback((id: string) => {
    lockedSectionRef.current = id
    setLockedSection(id)
    setActiveId((current) => (current === id ? current : id))
  }, [])

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0 || !('IntersectionObserver' in window)) return

    const visibleSections = new Map<string, IntersectionObserverEntry>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry)
          } else {
            visibleSections.delete(entry.target.id)
          }
        })

        if (lockedSectionRef.current !== null || visibleSections.size === 0) {
          return
        }

        const activationPoint = window.innerHeight * 0.45
        const activeEntry = [...visibleSections.values()].reduce(
          (closest, entry) =>
            Math.abs(entry.boundingClientRect.top - activationPoint) <
            Math.abs(closest.boundingClientRect.top - activationPoint)
              ? entry
              : closest,
        )
        const nextId = activeEntry.target.id
        setActiveId((current) => (current === nextId ? current : nextId))
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  useEffect(() => {
    if (lockedSection === null) return

    let settleTimer = 0
    let noScrollTimer = 0
    let hasScrolled = false

    function releaseLock() {
      lockedSectionRef.current = null
      setLockedSection(null)
    }

    function handleScroll() {
      hasScrolled = true
      window.clearTimeout(noScrollTimer)
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(releaseLock, 180)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('scrollend', releaseLock)
    noScrollTimer = window.setTimeout(() => {
      if (!hasScrolled) releaseLock()
    }, 300)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('scrollend', releaseLock)
      window.clearTimeout(noScrollTimer)
      window.clearTimeout(settleTimer)
    }
  }, [lockedSection])

  return { activeId, lockActiveSection }
}

export default useActiveSection
