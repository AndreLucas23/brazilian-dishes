export default function PageIcon({ className }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="page-icon-bg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#C75B00" />
          <stop offset=".3" stopColor="#E17100" />
          <stop offset=".7" stopColor="#E17100" />
          <stop offset="1" stopColor="#F59A23" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill="url(#page-icon-bg)" />
      <g transform="translate(0 19)">
        <g className="motion-safe:group-hover/icon:animate-steam">
          <path
            transform="translate(198 218) scale(.98) translate(-250 -218)"
            d="M250 218C190 186 194 142 232 112C256 93 262 78 256 54C318 88 326 136 286 168C262 187 252 198 250 218Z"
            fill="#FFFFFF"
          />
          <path
            transform="translate(318 218) scale(.74) translate(-250 -218)"
            d="M250 218C190 186 194 142 232 112C256 93 262 78 256 54C318 88 326 136 286 168C262 187 252 198 250 218Z"
            fill="#FFDFA8"
          />
        </g>
        <path
          d="M120 290H392V300C392 372 344 420 280 420H232C168 420 120 372 120 300Z"
          fill="#FFF6E6"
        />
        <path
          d="M344 290H392V300C392 372 344 420 280 420H236C304 412 344 364 344 290Z"
          fill="#FFDFA8"
        />
        <rect x="81" y="246" width="350" height="54" rx="27" fill="#FFFFFF" />
        <path
          d="M256 313Q251 313 246 316L204 345Q198 350 204 355L246 384Q256 390 266 384L308 355Q314 350 308 345L266 316Q261 313 256 313Z"
          fill="#1E8449"
        />
      </g>
    </svg>
  )
}
