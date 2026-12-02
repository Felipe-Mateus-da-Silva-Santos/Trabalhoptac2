export default function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t px-4 py-4 text-sm text-slate-600 sm:flex-row sm:justify-between">
      <p>Funcionamento: seg a sex, 8h às 18h</p>
      <nav className="flex gap-4">
        <a href="#" className="hover:underline">
          Regulamento
        </a>
        <a href="#" className="hover:underline">
          Contato
        </a>
      </nav>
    </footer>
  );
}
