export default function ReservationForm() {
  return (
    <section className="rounded-lg border bg-white p-4">
      <h2 className="mb-2 font-semibold">Reservar por e-mail</h2>
      <input
        type="email"
        placeholder="seu@email.com"
        className="w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </section>
  );
}
