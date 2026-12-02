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
            className={`rounded-full border px-4 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isActive
                ? "border-slate-800 bg-slate-800 text-white hover:bg-slate-700 dark:border-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
                : "bg-white hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </nav>
  );
}
