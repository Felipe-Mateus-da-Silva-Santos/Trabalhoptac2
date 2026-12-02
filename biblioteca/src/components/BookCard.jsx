import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { checkAvailability } from "@/lib/checkAvailability";
import { emit } from "@/lib/eventBus";

export default function BookCard({ book, isLoaned, onLoan }) {
  const { title, author, genre, pages, available } = book;
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  async function handleCheck() {
    setStatus("loading");
    const isAvailable = await checkAvailability(book);
    setResult(isAvailable);
    setStatus("done");
    emit(`Consulta concluída: ${title}`);
  }

  return (
    <Card className="group transition-shadow hover:shadow-lg">
      <CardContent className="space-y-1">
        <div className="mb-3 flex h-32 items-center justify-center overflow-hidden rounded bg-slate-200 dark:bg-slate-700">
          <span className="text-4xl transition-transform duration-300 group-hover:scale-125">
            📘
          </span>
        </div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{author}</p>
        <p className="text-xs text-muted-foreground">
          {genre} · {pages} páginas
        </p>
        <p
          className={`text-xs font-medium ${available ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
        >
          {available ? "Disponível" : "Indisponível"}
        </p>

        <div className="flex flex-col gap-2 pt-2">
          <Button
            type="button"
            disabled={!available || isLoaned}
            onClick={() => onLoan(book)}
          >
            {isLoaned ? "Emprestado" : "Emprestar"}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={status === "loading"}
            onClick={handleCheck}
          >
            {status === "loading"
              ? "Consultando..."
              : "Consultar disponibilidade"}
          </Button>
          {status === "done" && (
            <p className="text-sm" role="status">
              {result
                ? "Disponível para empréstimo"
                : "Indisponível no momento"}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
