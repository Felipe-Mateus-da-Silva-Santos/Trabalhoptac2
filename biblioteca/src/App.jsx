import { useState } from "react";
import { books, genres } from "@/data/books";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import Footer from "@/components/Footer";

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Todos");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 space-y-6 p-4">
        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onSelectGenre={setActiveGenre}
        />
        <BookGrid books={books} activeGenre={activeGenre} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <LoanPanel />
          <ReservationForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
