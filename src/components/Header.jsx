import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUtensils, faIdCardClip } from '@fortawesome/free-solid-svg-icons'

import PageIcon from './PageIcon'

export default function Header() {
  return (
    <header className="group fixed inset-x-0 top-0 z-50 h-16 md:h-24">
      <div className="flex h-full -translate-y-full items-center gap-6 bg-emerald-900 px-6 text-emerald-100 shadow-emerald-950/40 transition duration-200 group-hover:translate-y-0 group-hover:shadow-lg md:gap-24 md:px-24 pointer-coarse:translate-y-0">
        <a href="#hero" aria-label="Voltar ao início" className="group/icon">
          <PageIcon className="w-10 overflow-visible transition-colors hover:text-white md:w-14" />
        </a>

        <div className="h-6/10 w-0.5 bg-emerald-100"></div>

        <nav className="flex flex-row gap-8 text-2xl md:gap-14 md:text-4xl">
          <a
            href="#feijoada"
            aria-label="Histórias"
            className="transition hover:text-white active:text-emerald-300"
          >
            <FontAwesomeIcon icon={faUtensils} />
          </a>
          <a
            href="#footer"
            aria-label="Assinatura"
            className="transition hover:text-white active:text-emerald-300"
          >
            <FontAwesomeIcon icon={faIdCardClip} />
          </a>
        </nav>
      </div>
    </header>
  )
}
