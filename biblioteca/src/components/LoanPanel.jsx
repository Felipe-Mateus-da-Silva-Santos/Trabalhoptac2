import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Empréstimos ativos</CardTitle>
      </CardHeader>
      <CardContent>
        {loans.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhum livro emprestado.
          </p>
        ) : (
          <ul className="space-y-2">
            {loans.map((book) => (
              <li
                key={book.id}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span>{book.title}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onReturn(book)}
                >
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
