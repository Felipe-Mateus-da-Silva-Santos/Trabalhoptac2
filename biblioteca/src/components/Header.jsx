export default function Header() {
  return (
    <header className="flex items-center justify-between bg-slate-800 px-4 py-4 text-white">
      <div>
        <h1 className="text-xl font-bold">Biblioteca Online</h1>
        <span className="hidden text-sm text-slate-300 sm:inline">
          Encontre, empreste e reserve seus livros
        </span>
      </div>
      <span className="font-medium">{`Empréstimos (${0})`}</span>
    </header>
  );
}
