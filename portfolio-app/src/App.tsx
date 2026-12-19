import Badge from "./ui/Badge.tsx";
import Button from "./ui/Button.tsx";
import Card from "./ui/Card.tsx";
import CardHeader from "./ui/CardHeader.tsx";
import Chip from "./ui/Chip.tsx";
import StatGrid from "./ui/StatGrid.tsx";
import { me, facts, lead, projects, stack, type Project } from "./content.ts";

const GitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17 17 7M8 7h9v9"/></svg>
);
const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
);

function Tags({ tags }: { tags: string[] }) {
  return <div className="tags">{tags.map(t => <Chip key={t}>{t}</Chip>)}</div>;
}

function ProjectLinks({ p }: { p: Project }) {
  return (
    <div className="card-actions">
      {p.demo && <Button variant="primary" size="sm" href={p.demo} newTab iconEnd={<Arrow />}>Live demo</Button>}
      {p.source && <Button variant="soft" size="sm" href={p.source} newTab icon={<GitHub />}>Source</Button>}
    </div>
  );
}

export default function App() {
  return (
    <>
      <main className="page">
        <header className="top">
          <div>
            <h1>{me.name}</h1>
            <p className="role">{me.role}</p>
          </div>
          {me.status && <Badge tone="accent">{me.status}</Badge>}
        </header>

        <div className="board">
          <Card className="intro">
            <CardHeader title="Hello" as="h2" />
            <p className="lede">{me.intro}</p>
            <div className="card-actions">
              {me.email && <Button variant="primary" href={`mailto:${me.email}`} icon={<Mail />}>Get in touch</Button>}
              {me.github && <Button variant="soft" href={me.github} newTab icon={<GitHub />}>GitHub</Button>}
              {me.linkedin && <Button variant="soft" href={me.linkedin} newTab>LinkedIn</Button>}
              {me.cv && <Button variant="soft" href={me.cv} newTab>CV</Button>}
            </div>
          </Card>

          <Card className="facts">
            <StatGrid stats={facts} />
          </Card>

          <Card className="lead">
            {lead.image && <img className="shot" src={lead.image} alt={`${lead.title} dashboard`} loading="lazy" />}
            <div className="lead-body">
              <CardHeader title={lead.title} subtitle="Featured project" as="h2" />
              <p>{lead.blurb}</p>
              <Tags tags={lead.tags} />
              <ProjectLinks p={lead} />
            </div>
          </Card>

          {projects.map(p => (
            <Card key={p.title} className="project">
              <CardHeader title={p.title} as="h2" />
              <p>{p.blurb}</p>
              <Tags tags={p.tags} />
              <ProjectLinks p={p} />
            </Card>
          ))}

          <Card className="stack">
            <CardHeader title="Stack" as="h2" />
            {Object.entries(stack).map(([group, items]) => (
              <div key={group} className="stack-group">
                <h3>{group}</h3>
                <Tags tags={items} />
              </div>
            ))}
          </Card>
        </div>

        <footer>
          <span>© {new Date().getFullYear()} {me.name}</span>
          <span>UI kit adapted from <a href="https://github.com/RuneHerreman/bloom-workout-tracker">Bloom</a></span>
        </footer>
      </main>
    </>
  );
}
