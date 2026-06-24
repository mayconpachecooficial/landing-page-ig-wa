import Header from "./components/Header";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <h1 className="text-4xl text-center text-accent">Landing Page</h1>
      </div>
    </main>
  );
}
