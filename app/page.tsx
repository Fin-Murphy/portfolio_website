import ThemeToggle from "@/app/components/ThemeToggle";
import Desk from "@/desk/Desk";
import Hud from "@/desk/Hud";
import Index from "@/desk/Index";
import Loader from "@/desk/Loader";
import Reader from "@/desk/Reader";

const LINK = "underline-offset-4 hover:text-orange-500 hover:underline";

// The whole site: one pane. Intro and index are server-rendered HTML; the desk
// streams in behind them.
export default function Home() {
  return (
    <main className="relative h-dvh overflow-hidden">
      <Desk fallback={<Index visible />} />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-start gap-6 px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="pointer-events-auto max-w-md space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Finnian Murphy</h1>
          <p className="text-sm opacity-80 sm:text-base">
            Math and CS at Georgetown. I build iOS apps, AI-integrated full-stack tools, and CLI utils.
          </p>
          <p className="flex gap-4 text-sm">
            <a href="https://github.com/Fin-Murphy" className={LINK}>
              {"> GitHub"}
            </a>
            <a href="https://www.linkedin.com/in/finnian-murphy-41a91b332/" className={LINK}>
              {"> LinkedIn"}
            </a>
          </p>
        </div>
        <div className="pointer-events-auto ml-auto hidden text-sm sm:flex">
          <ThemeToggle />
        </div>
      </header>

      <Index />
      <Hud />
      <Reader />
      <Loader />
    </main>
  );
}
