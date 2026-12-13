import messages from "@/messages/es.json";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-3 p-6">
      <h1 className="text-3xl font-semibold">{messages.home.title}</h1>
      <p className="text-lg text-slate-600">{messages.home.subtitle}</p>
    </main>
  );
}
