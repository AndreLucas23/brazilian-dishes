export default function Card({ src, name, alt }) {
  return (
    <div className="relative aspect-3/4 overflow-hidden rounded-4xl border-2 border-emerald-700 shadow-xl shadow-emerald-950/40 hover:scale-125 transition duration-150 cursor-pointer">
      <img className="h-full w-full object-cover" src={src} alt={alt} />
      <div className="absolute inset-x-0 bottom-0 flex h-1/7 items-center justify-start bg-linear-to-t from-black/70 to-transparent p-6">
        <h2 className="text-2xl font-bold text-white">{name}</h2>
      </div>
    </div>
  )
}
