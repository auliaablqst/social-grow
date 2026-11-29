export type PlatformIconName = 'whatsapp' | 'instagram' | 'tiktok'

type PlatformIconProps = {
  name: PlatformIconName
}

function PlatformIcon({ name }: PlatformIconProps) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {name === 'whatsapp' ? (
        <>
          <path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-3.8a8.2 8.2 0 1 1 15-4.6Z" />
          <path d="M8.2 7.8c.2-.5.4-.5.7-.5h.6l.9 1.9c.1.3.1.5-.1.7l-.7.8a7 7 0 0 0 2.9 2.9l.8-.7c.2-.2.5-.2.7-.1l1.9.9c.3.1.4.4.3.7-.2.7-.6 1.2-1.3 1.5-.8.3-1.9.1-3.2-.5-2.1-1-3.8-2.7-4.6-4.6-.5-1.3-.5-2.3-.1-3Z" />
        </>
      ) : name === 'instagram' ? (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M14 4v10.2a3.3 3.3 0 1 1-2.5-3.2" />
          <path d="M14 4c.5 2.8 2.2 4.4 5 4.6" />
        </>
      )}
    </svg>
  )
}

export default PlatformIcon
