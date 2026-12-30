import { dishes } from '../data/dishes'

export default function Card({ id }) {
  const dish = dishes.find((dish) => dish.id === id)

  return (
    <a
      href={`#${id}`}
      className="relative aspect-3/4 cursor-pointer overflow-hidden rounded-4xl border-2 border-emerald-700 shadow-xl shadow-emerald-950/40 transition duration-150 hover:scale-105 active:scale-95"
    >
      <img
        className="h-full w-full object-cover"
        src={dish.image}
        alt={dish.alt}
      />
      <div className="absolute inset-x-0 bottom-0 flex h-1/7 items-center justify-start bg-linear-to-t from-black/70 to-transparent p-6">
        <p className="text-2xl font-bold text-white">{dish.name}</p>
      </div>
    </a>
  )
}
