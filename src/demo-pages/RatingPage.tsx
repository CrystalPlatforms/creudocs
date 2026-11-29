import { useState } from 'react';
import { Rating, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const ratingCode = `import { Rating } from '@crystalplatforms/creu';

<Rating
  defaultValue={3}
  onValueChange={(value) => console.log(value)}
  aria-label="Score"
/>`;

export default function RatingPage() {
  const [score, setScore] = useState(3);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Rating</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <Rating aria-label="Unrated" />
            <Rating defaultValue={3} aria-label="Rated 3" />
            <Rating defaultValue={5} aria-label="Rated 5" />
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Rating size="sm" defaultValue={4} aria-label="Small rating" />
            <Rating size="md" defaultValue={4} aria-label="Medium rating" />
            <Rating size="lg" defaultValue={4} aria-label="Large rating" />
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <Rating value={score} onValueChange={setScore} aria-label="Score" />
            <Pill variant="accent">{score > 0 ? `Score: ${score}/5` : 'No score'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Rating defaultValue={2} disabled aria-label="Disabled rating" />
          </div>
        </section>
      <DocsCodeBlock code={ratingCode} />
    </article>
  );
}
