import { Button } from "@/components/ui/button";

export default function Header({ loanCount, dark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between gap-2 bg-slate-800 px-4 py-4 text-white dark:bg-slate-950">
      <div>
        <h1 className="text-xl font-bold">Biblioteca Online</h1>
        <span className="hidden text-sm text-slate-300 sm:inline">
          Encontre, empreste e reserve seus livros
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-medium">{`Empréstimos (${loanCount})`}</span>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onToggleTheme}
        >
          {dark ? "☀️ Claro" : "🌙 Escuro"}
        </Button>
      </div>
    </header>
  );
}
