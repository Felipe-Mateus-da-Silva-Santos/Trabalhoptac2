export default function BookCard({ book }) {
  const { title, author, genre, pages, available } = book;

  return (
    <article className="group rounded-lg border bg-white p-4 transition-shadow hover:shadow-lg">
      <div className="mb-3 flex h-32 items-center justify-center overflow-hidden rounded bg-slate-200">
        <span className="text-4xl transition-transform duration-300 group-hover:scale-125">
          📘
        </span>
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="text-sm text-slate-600">{author}</p>
      <p className="mt-1 text-xs text-slate-500">
        {genre} · {pages} páginas
      </p>
      <p
        className={`mt-1 text-xs font-medium ${available ? "text-green-700" : "text-red-700"}`}
      >
        {available ? "Disponível" : "Indisponível"}
      </p>
      <button
        type="button"
        className="mt-3 w-full rounded bg-slate-800 px-3 py-2 text-sm text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Emprestar
      </button>
    </article>
  );
}
