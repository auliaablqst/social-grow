type StarburstProps = {
  color?: string
  size?: number
  rotation?: number
  className?: string
}

function Starburst({
  color = 'currentColor',
  size = 64,
  rotation = 0,
  className = '',
}: StarburstProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path
        fill={color}
        d="M50 0 57 37 83 11 64 43 100 36 68 50 100 64 64 57 83 89 57 63 50 100 43 63 17 89 36 57 0 64 32 50 0 36 36 43 17 11 43 37Z"
      />
    </svg>
  )
}

export default Starburst
