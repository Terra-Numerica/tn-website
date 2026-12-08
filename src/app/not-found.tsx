import { Button } from "@/components/ui/Button";
import { NetworkCanvas } from "@/components/NetworkCanvas";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80dvh] place-items-center overflow-hidden bg-tn-navy px-4 pt-24 text-center text-white">
      <NetworkCanvas className="opacity-60" />
      <div className="relative">
        <p className="text-8xl font-bold text-gradient sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Ce nœud n’est relié à rien…</h1>
        <p className="mt-3 text-white/70">La page que vous cherchez n’existe pas (ou plus).</p>
        <div className="mt-8"><Button href="/">Retour à l’accueil</Button></div>
      </div>
    </section>
  );
}
