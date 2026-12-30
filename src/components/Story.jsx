import { dishes } from '../data/dishes'

export default function Story({ id, background }) {
  const dish = dishes.find((dish) => dish.id === id)

  return (
    <section
      id={id}
      className={`flex min-h-screen flex-col items-center gap-12 px-6 py-24 lg:flex-row lg:p-16 ${background}`}
    >
      <img
        src={dish.image}
        alt={dish.alt}
        className={
          'aspect-square w-full max-w-sm shrink-0 rounded-full object-cover outline-2 outline-offset-2 outline-dashed lg:w-2/5 lg:max-w-2xl'
        }
      />
      <article className="flex flex-col gap-8 text-emerald-950 lg:gap-12">
        <h2 className="text-center text-4xl font-bold lg:text-6xl">
          {dish.name}
        </h2>

        <p className="font-serif text-lg whitespace-pre-line lg:text-justify lg:text-2xl">
          {dish.story}
        </p>

        <a
          href={dish.recipe}
          className="self-center rounded-full bg-amber-500 p-3 shadow-sm shadow-black/20 transition hover:bg-amber-600 active:bg-amber-400"
        >
          Link para a <span className="font-bold">receita</span>
        </a>
      </article>
    </section>
  )
}
