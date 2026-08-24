export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/backgrounds/bg-1.webp')",
        }}
      />

      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
