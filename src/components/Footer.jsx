import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquareGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

export default function Footer({ background }) {
  return (
    <footer
      id="footer"
      className={`flex min-h-[10vh] flex-col items-center justify-center gap-2 p-2 text-emerald-500 ${background}`}
    >
      <p className="text-xl">
        Desenvolvido por <span className="font-bold">André Lucas</span>
      </p>
      <div className="flex gap-3 text-4xl">
        <a
          className="flex hover:text-emerald-600 transition active:text-emerald-400"
          href="https://github.com/AndreLucas23"
        >
          <FontAwesomeIcon icon={faSquareGithub} />
        </a>
        <a
          className="flex hover:text-emerald-600 transition active:text-emerald-400"
          href="https://www.linkedin.com/in/andrelucas-lima/"
        >
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
      </div>
    </footer>
  )
}
