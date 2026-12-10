import { Link } from "@/components/ui/SlashLink";
import BrandLogo from "@/components/ui/BrandLogo";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="GlimmerInk Creations home"
      className="flex items-center rounded-xl transition-colors"
    >
      {/* BrandLogo knocks the wordmark out to white on the dark theme */}
      <BrandLogo className="h-11 sm:h-12 md:h-14" eager />
    </Link>
  );
}
