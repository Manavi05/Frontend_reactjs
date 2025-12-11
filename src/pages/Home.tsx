import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="max-w-[1280px] mx-auto px-6 py-16 grid grid-cols-3 gap-10">
        <FeatureCard
          title="Fast Development"
          description="Build UI quickly with Tailwind utility classes."
          icon="⚡"
        />
        <FeatureCard
          title="Fully Responsive"
          description="Design once, works everywhere."
          icon="📱"
        />
        <FeatureCard
          title="Accessible & Modern"
          description="Meets WCAG 2.1 accessibility standards."
          icon="♿"
        />
      </section>
    </div>
  );
}
