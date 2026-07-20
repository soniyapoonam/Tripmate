import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { StatCounter } from "@/components/shared/StatCounter";
import { stats } from "@/content/stats";

export function StatsSection() {
  return (
    <section className="bg-white section-y">
      <Container>
        <FadeIn>
          <div className="grid grid-cols-2 gap-8 rounded-[var(--radius-card)] border border-border bg-section px-6 py-10 shadow-soft md:grid-cols-4 md:px-10">
            {stats.map((stat) => (
              <StatCounter
                key={stat.id}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
