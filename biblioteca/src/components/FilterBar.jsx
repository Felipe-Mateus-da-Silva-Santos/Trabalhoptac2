export default function FilterBar({ genres, activeGenre, onSelectGenre }) {
  return (
    <nav className="mb-4 flex flex-wrap gap-2" aria-label="Filtrar por gênero">
      {genres.map((genre) => {
        const isActive = genre === activeGenre;
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectGenre(genre)}
            className={`rounded-full border px-4 py-1 text-sm hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isActive
                ? "border-slate-800 bg-slate-800 text-white hover:bg-slate-700"
                : "bg-white"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </nav>
  );
}
