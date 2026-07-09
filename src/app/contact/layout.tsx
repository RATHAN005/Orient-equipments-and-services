import ParticleCanvas from "@/components/ui/particle-background";

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ParticleCanvas />
      {children}
    </>
  );
}
