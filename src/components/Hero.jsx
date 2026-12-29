import feijoada from '../assets/feijoada.jpg'
import cuscuz from '../assets/cuscuz.jpg'
import brigadeiro from '../assets/brigadeiro.png'
import acaraje from '../assets/acaraje.jpg'

import Card from './Card'

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-screen max-w-screen flex-col justify-center gap-14 bg-hero p-6"
    >
      <div className="mb-6 flex flex-col items-center gap-2.5 self-center rounded-sm bg-emerald-700 p-8 shadow-lg shadow-emerald-950/40">
        <h1 className="text-4xl font-bold text-emerald-100">
          Comidas típicas brasileiras
        </h1>
        <p className="text-xl font-semibold text-emerald-100">
          Origens inspiradoras e extremamente deliciosas!
        </p>
        <a className="mt-5" href="#receitas">
          <span className="rounded-md bg-amber-600 p-1.5 font-semibold text-emerald-100 shadow-sm shadow-emerald-950/30">
            Conferir histórias
          </span>
        </a>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-20 px-10">
        <Card
          src={feijoada}
          name="Feijoada"
          alt="Prato com feijoada e complementos"
        />

        <Card src={cuscuz} name="Cuscuz" alt="Prato com cuscuz" />

        <Card src={brigadeiro} name="Brigadeiro" alt="Doces de brigadeiro" />

        <Card src={acaraje} name="Acarajé" alt="Prato com acarajé" />
      </div>
    </section>
  )
}
