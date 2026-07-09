import ParticleCanvas from "@/components/ui/particle-background";

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ParticleCanvas />
      {children}
    </>
  );
}
