import Card from './Card'

import { dishes } from '../data/dishes'

export default function Hero({ background }) {
  return (
    <section
      id="hero"
      className={`flex min-h-screen max-w-screen flex-col justify-center gap-14 ${background} px-6 pt-24 pb-10 md:p-6`}
    >
      <div className="mb-6 flex flex-col items-center gap-2.5 self-center rounded-sm bg-emerald-700 p-8 shadow-lg shadow-emerald-950/40">
        <h1 className="text-center text-4xl font-bold text-emerald-100">
          Comidas típicas brasileiras
        </h1>
        <p className="text-center text-xl font-semibold text-emerald-100">
          Origens inspiradoras e extremamente deliciosas!
        </p>
        <a className="mt-5" href="#feijoada">
          <span className="rounded-md bg-amber-600 p-2 font-semibold text-emerald-100 shadow-sm shadow-emerald-950/30 transition hover:bg-amber-700 active:bg-amber-500">
            Conferir histórias
          </span>
        </a>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8 md:gap-20 md:px-10">
        {dishes.map((dish) => (
          <Card key={dish.id} id={dish.id} />
        ))}
      </div>
    </section>
  )
}
