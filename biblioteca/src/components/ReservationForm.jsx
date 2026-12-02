import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { emit } from "@/lib/eventBus";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setEmail(event.target.value);
    setError("");
    setSuccess("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Digite seu e-mail para continuar.");
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError("Digite um e-mail válido, como nome@dominio.com.");
      return;
    }

    setError("");
    setSuccess(`Reserva enviada para ${trimmed}.`);
    emit(`Reserva enviada: ${trimmed}`);
    setEmail("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar por e-mail</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <Input
            type="email"
            placeholder="seu@email.com"
            aria-label="E-mail para reserva"
            aria-invalid={error ? "true" : "false"}
            value={email}
            onChange={handleChange}
          />
          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          {success && (
            <p
              role="status"
              className="text-sm text-green-700 dark:text-green-400"
            >
              {success}
            </p>
          )}
          <Button type="submit">Reservar</Button>
        </form>
      </CardContent>
    </Card>
  );
}
