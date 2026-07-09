import ParticleCanvas from "@/components/ui/particle-background";

export default function BrandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ParticleCanvas />
      {children}
    </>
  );
}
