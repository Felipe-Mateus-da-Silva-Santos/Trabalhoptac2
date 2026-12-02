import { books } from "@/data/books";

export default function BookGrid() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => {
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
