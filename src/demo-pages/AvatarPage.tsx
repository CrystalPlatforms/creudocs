import { Avatar, AvatarGroup } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconUserCircle } from '@tabler/icons-react';
import { brokenImage, portrait } from './demo-media';

const people = [
  { name: 'Ava Stone', photo: portrait('#f59e0b', '#ef4444') },
  { name: 'Liam Ortega', photo: portrait('#3b82f6', '#8b5cf6') },
  { name: 'Maya Lindqvist', photo: portrait('#10b981', '#0ea5e9') },
  { name: 'Noah Fischer', photo: portrait('#ec4899', '#f97316') },
  { name: 'Iris Novak', photo: portrait('#6366f1', '#14b8a6') },
  { name: 'Theo Marchetti', photo: portrait('#a855f7', '#64748b') },
];

const avatarCode = `import { Avatar, AvatarGroup } from '@crystalplatforms/creu';

<Avatar name="Ava Stone" status="accent" statusLabel="Online" />
<AvatarGroup label="Team members" total={9}>
  <Avatar name="Ava Stone" />
  <Avatar name="Liam Ortega" />
  <Avatar name="Maya Lindqvist" />
</AvatarGroup>`;

export default function AvatarPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Avatar</h1>
      </header>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <Avatar size="xs" name="Ava Stone" />
          <Avatar size="sm" name="Ava Stone" />
          <Avatar size="md" name="Ava Stone" />
          <Avatar size="lg" name="Ava Stone" />
          <Avatar size="xl" name="Ava Stone" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Shapes</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <Avatar size="xl" shape="circle" src={people[0].photo} alt="Ava Stone" />
          <Avatar size="xl" shape="rounded" src={people[1].photo} alt="Liam Ortega" />
          <Avatar size="xl" shape="square" src={people[2].photo} alt="Maya Lindqvist" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Fallbacks</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <Avatar size="lg" src={brokenImage} name="Ava Stone" />
          <Avatar size="lg" src={brokenImage} icon={<IconUserCircle size={16} stroke={1.75} aria-hidden />} />
          <Avatar size="lg" />
          <Avatar size="lg" name="   " />
        </div>
        <p className="docs-note">
          A broken image falls back to initials, then to a custom icon, then to the default silhouette. Without a
          name or alt the avatar is decorative.
        </p>
      </section>

      <section className="docs-section">
        <h2>Status</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <Avatar size="lg" src={people[0].photo} alt="Ava Stone" status="accent" statusLabel="Online" />
          <Avatar size="lg" src={people[1].photo} alt="Liam Ortega" status="neutral" statusLabel="Away" />
          <Avatar size="lg" src={people[2].photo} alt="Maya Lindqvist" status="destructive" statusLabel="Offline" />
          <Avatar size="md" name="Ava Stone" status="accent" statusLabel="Online" />
          <Avatar size="sm" name="Ava Stone" status="accent" statusLabel="Online" />
          <Avatar size="xs" name="Ava Stone" status="accent" statusLabel="Online" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Group</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <AvatarGroup label="Team members" total={9}>
            {people.slice(0, 5).map((person) => (
              <Avatar key={person.name} src={person.photo} alt={person.name} />
            ))}
          </AvatarGroup>
          <AvatarGroup size="sm" max={3} label="Reviewers">
            {people.slice(3).map((person) => (
              <Avatar key={person.name} name={person.name} />
            ))}
          </AvatarGroup>
          <AvatarGroup size="lg">
            {people.map((person) => (
              <Avatar key={person.name} src={person.photo} alt={person.name} />
            ))}
          </AvatarGroup>
        </div>
      </section>
      <DocsCodeBlock code={avatarCode} />
    </article>
  );
}
