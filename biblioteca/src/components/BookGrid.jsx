import BookCard from "@/components/BookCard";

export default function BookGrid({ books, activeGenre, loans, onLoan }) {
  const visibleBooks =
    activeGenre === "Todos"
      ? books
      : books.filter((book) => book.genre === activeGenre);

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {visibleBooks.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loans.some((loan) => loan.id === book.id)}
          onLoan={onLoan}
        />
      ))}
    </section>
  );
}
