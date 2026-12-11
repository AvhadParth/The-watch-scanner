import Image from "next/image";
import logo from "../../../public/images/brand/logo-navy.png";

/** The original Watch Scanner wordmark, unaltered. On dark grounds it is knocked out to white, as on the live site. */
export function Logo({ onDark = false, className = "", priority = false }: { onDark?: boolean; className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt="The Watch Scanner"
      className={`h-auto ${onDark ? "logo-on-dark" : ""} ${className}`}
      sizes="180px"
      loading={priority ? "eager" : "lazy"}
      unoptimized
    />
  );
}
