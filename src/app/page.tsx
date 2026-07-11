import Navbar from "@/app/components/Navbar";
import InteractionForm from "@/app/components/InteractionForm";
import ChatAssistant from "@/app/components/ChatAssistant";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">

          <InteractionForm />

          <ChatAssistant />

        </div>

      </div>

    </main>
  );
}