export default function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-start justify-between p-6 text-white md:p-8">
      <div>
        <p className="text-2xl" style={{ fontFamily: "Stella, serif" }}>
          山道喫茶
        </p>

        <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-white/70">
          Yamamichi Kissa
        </p>
      </div>

      <div className="text-right">
        <p className="text-sm tracking-wide">11:47 PM</p>

        <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-white/60">
          JST
        </p>
      </div>
    </header>
  );
}
