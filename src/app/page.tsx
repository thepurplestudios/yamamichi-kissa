import Background from "@/components/background/Background";
import RadioPlayer from "@/components/radio/RadioPlayer";
import TopBar from "@/components/ui/TopBar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />

      <TopBar />

      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.35em] text-white/70">
            Mountain Road Café
          </p>

          <h1
            className="mt-10! text-6xl text-white md:text-8xl"
            style={{
              fontFamily: "Stella, serif",
            }}
          >
            山道喫茶
          </h1>

          <p className="mt-5! text-sm tracking-[0.3em] text-white/70">
            YAMAMICHI KISSA
          </p>
        </div>
      </div>

      <RadioPlayer />
    </main>
  );
}
