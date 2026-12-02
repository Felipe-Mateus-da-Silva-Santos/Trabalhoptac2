import Header from "@/components/Header";
import BookGrid from "@/components/BookGrid";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 p-4">
        <BookGrid />
      </main>
      <Footer />
    </div>
  );
}
