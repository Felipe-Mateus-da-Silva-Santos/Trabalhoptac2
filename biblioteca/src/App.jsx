import { useState } from "react";
import { books, genres } from "@/data/books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Todos");
  const [loans, setLoans] = useState([]);
  const [dark, setDark] = useState(false);

  function handleSelectGenre(genre) {
    setActiveGenre(genre);
    emit(`Filtro aplicado: ${genre}`);
  }

  function handleLoan(book) {
    if (!book.available || loans.some((loan) => loan.id === book.id)) return;
    setLoans((prev) =>
      prev.some((loan) => loan.id === book.id) ? prev : [...prev, book],
    );
    emit(`Livro emprestado: ${book.title}`);
  }

  function handleReturn(book) {
    setLoans((prev) => prev.filter((loan) => loan.id !== book.id));
    emit(`Livro devolvido: ${book.title}`);
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        <Header
          loanCount={loans.length}
          dark={dark}
          onToggleTheme={() => setDark((prev) => !prev)}
        />
        <main className="flex-1 space-y-6 p-4">
          <FilterBar
            genres={genres}
            activeGenre={activeGenre}
            onSelectGenre={handleSelectGenre}
          />
          <BookGrid
            books={books}
            activeGenre={activeGenre}
            loans={loans}
            onLoan={handleLoan}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <LoanPanel loans={loans} onReturn={handleReturn} />
            <ReservationForm />
            <ActivityPanel />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
