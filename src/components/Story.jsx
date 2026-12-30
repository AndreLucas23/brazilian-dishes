import { dishes } from '../data/dishes'

export default function Story({ id, background }) {
  const dish = dishes.find((dish) => dish.id === id)

  return (
    <section
      id={id}
      className={`flex min-h-screen flex-row items-center gap-12 p-16 ${background}`}
    >
      <img
        src={dish.image}
        alt={dish.alt}
        className={`shadow-2xl ${background === 'bg-white' ? 'shadow-black/30' : 'shadow-emerald-950/40'} aspect-square w-2xl shrink-0 rounded-full object-cover outline-2 outline-offset-2 outline-dashed`}
      />
      <article className="flex flex-col gap-12 text-emerald-950">
        <h2 className="text-center text-6xl font-bold">{dish.name}</h2>

        <p className="text-justify font-serif text-2xl whitespace-pre-line">
          {dish.story}
        </p>

        <a
          href={dish.recipe}
          className="self-center rounded-full bg-amber-500 p-3 shadow-md shadow-black/20"
        >
          Link para a <span className="font-bold">receita</span>
        </a>
      </article>
    </section>
  )
}
