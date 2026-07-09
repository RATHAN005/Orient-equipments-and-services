import ParticleCanvas from "@/components/ui/particle-background";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ParticleCanvas />
      {children}
    </>
  );
}
