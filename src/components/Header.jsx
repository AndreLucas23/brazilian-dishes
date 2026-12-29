import HeaderIcon from './HeaderIcon'

export default function Header() {
  return (
    <header className="group fixed inset-x-0 top-0 z-50 h-24">
      <div className="flex h-full -translate-y-full items-center bg-emerald-900 px-18 shadow-emerald-950/40 transition duration-200 group-hover:translate-y-0 group-hover:shadow-lg">
        <a href="#hero" aria-label="Voltar ao início" className="group/icon">
          <HeaderIcon className="w-14 overflow-visible text-emerald-100 transition-colors hover:text-white" />
        </a>
      </div>
    </header>
  )
}
