import { books } from "@/data/books";
import BookCard from "@/components/BookCard";

export default function BookGrid({ books, activeGenre }) {
  const visibleBooks =
    activeGenre === "Todos"
      ? books
      : books.filter((book) => book.genre === activeGenre);

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {visibleBooks.map((book) => {
        <BookCard key={book.id} book={book} />;
        const { id, title, author } = book;
        return (
          <article key={id} className="rounded-lg border p-4">
            <h2 className="font-semibold">{title}</h2>
            <p className="text-sm text-slate-600">{author}</p>
          </article>
        );
      })}
    </section>
  );
}
