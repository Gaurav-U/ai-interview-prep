import Hero from "../components/Hero";
import InterviewForm from "../components/InterviewForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/20 blur-[140px] rounded-full"></div>

      <div className="relative z-10 flex flex-col items-center px-6 py-20">

        <Hero />

        <InterviewForm />

      </div>

    </main>
  );
}