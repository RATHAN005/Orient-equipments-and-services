"use client";

import { usePathname } from "next/navigation";
import ParticleCanvas from "./particle-background";

/**
 * Renders the particle animation on every page EXCEPT the homepage ("/").
 * The homepage has its own scroll-driven canvas animation and doesn't need particles.
 */
export default function ConditionalParticle() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return <ParticleCanvas />;
}
