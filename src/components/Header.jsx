import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHouse,
  faUtensils,
  faIdCardClip,
} from '@fortawesome/free-solid-svg-icons'

import HeaderIcon from './HeaderIcon'

export default function Header() {
  return (
    <header className="group fixed inset-x-0 top-0 z-50 h-24">
      <div className="flex h-full -translate-y-full items-center gap-24 bg-emerald-900 px-24 shadow-emerald-950/40 transition duration-200 group-hover:translate-y-0 group-hover:shadow-lg">
        <a href="#hero" aria-label="Voltar ao início" className="group/icon">
          <HeaderIcon className="w-14 overflow-visible text-emerald-100 transition-colors hover:text-white" />
        </a>

        <div className="h-6/10 w-0.5 bg-emerald-100"></div>

        <nav className="flex flex-row gap-14 text-4xl">
          <a href="#hero">
            <FontAwesomeIcon icon={faHouse} className="text-emerald-100" />
          </a>
          <a href="#feijoada">
            <FontAwesomeIcon icon={faUtensils} className="text-emerald-100" />
          </a>
          <a href="#footer" className="">
            <FontAwesomeIcon icon={faIdCardClip} className="text-emerald-100" />
          </a>
        </nav>
      </div>
    </header>
  )
}
