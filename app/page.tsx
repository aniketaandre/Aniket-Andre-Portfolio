import ThemeToggle from "./components/ThemeToggle";
import LinktreeApp from "./components/LinktreeApp";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Animated background */}
      <div className="bg-layer">
        <div className="bg-grid" />
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      <ThemeToggle />
      <LinktreeApp />
    </main>
  );
}
