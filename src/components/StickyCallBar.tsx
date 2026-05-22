import { Phone } from "lucide-react";

export default function StickyCallBar() {
  return (
    <a
      href="tel:+33667282828"
      className="md:hidden fixed bottom-4 left-4 right-4 z-50 btn-primary shadow-elev"
      aria-label="Appeler 06.67.28.28.28"
    >
      <Phone className="h-4 w-4" />
      Appeler maintenant — 06.67.28.28.28
    </a>
  );
}
