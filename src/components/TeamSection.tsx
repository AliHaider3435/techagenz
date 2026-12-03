import type { TeamMember } from "@/content";

export default function TeamSection({ members }: { members: TeamMember[] }) {
  return (
    <section>
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-muted-foreground">Our team</p>
        <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">People behind the work</h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          A group of designers and engineers working across software, automation, and data.
        </p>
      </header>

      <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <article key={member.id} className="border-t border-border py-5">
            <h3 className="text-base font-medium">{member.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{member.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
