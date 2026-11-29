import { Card, CardBody, CardHeader, CardMedia, Masonry } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { gradientPhoto } from './demo-media';
import { Labelled } from './demo-helpers';

const notes = [
  { title: 'Ridge at dawn', text: 'Left the refuge before five; the valley was still under cloud.', photo: gradientPhoto('#0f766e', '#fcd34d', 320, 200), height: 120 },
  { title: 'Water', text: 'Every stream marked on the map was dry except one.', photo: gradientPhoto('#1d4ed8', '#93c5fd', 320, 160), height: 70 },
  { title: 'Village shop', text: 'Bread, mint tea and a spare gas canister.' },
  { title: 'Scree field', text: 'Two hundred metres of loose rock below the col. Slow going, and the helmets stayed on until the path levelled out again.', photo: gradientPhoto('#9a3412', '#fdba74', 320, 240), height: 110 },
  { title: 'Weather', text: 'Wind from the north-west by noon.' },
  { title: 'Night camp', text: 'Sheltered ledge, 2,900 m. The stove struggled but the tent held.', photo: gradientPhoto('#4c1d95', '#f472b6', 320, 200), height: 100 },
  { title: 'Permit check', text: 'Rangers at the checkpoint; papers in order.' },
];

const noteCards = notes.map((note) => (
  <Card key={note.title} padding="sm">
    {note.photo ? <CardMedia src={note.photo} alt="" height={note.height} /> : null}
    <CardHeader title={note.title} titleAs="span" />
    <CardBody style={{ paddingTop: 4, fontSize: 'var(--creu-text-sm)', lineHeight: 1.45 }}>{note.text}</CardBody>
  </Card>
));

const textTiles = (items: string[]) =>
  items.map((text) => (
    <Card key={text} padding="sm">
      <CardBody>{text}</CardBody>
    </Card>
  ));

const masonryCode = `import { Card, CardBody, Masonry } from '@crystalplatforms/creu';

<Masonry columns="auto" minColumnWidth={180} gap="md">
  <Card padding="sm">
    <CardBody>Ridge at dawn — left the refuge before five.</CardBody>
  </Card>
  <Card padding="sm">
    <CardBody>Every stream marked on the map was dry except one.</CardBody>
  </Card>
  <Card padding="sm">
    <CardBody>Bread, mint tea and a spare gas canister.</CardBody>
  </Card>
</Masonry>`;

export default function MasonryPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Masonry</h1>
      </header>

      <section className="docs-section">
        <h2>Automatic columns</h2>
        <div className="docs-canvas">
          <Labelled label="columns = auto, minColumnWidth = 180">
            <Masonry columns="auto" minColumnWidth={180}>
              {noteCards}
            </Masonry>
          </Labelled>
        </div>
        <p className="docs-note">
          Tiles fill the first column from the top, then the next one to the right. The DOM order is the reading order, so a screen reader follows it top to bottom, column by column.
        </p>
      </section>

      <section className="docs-section">
        <h2>Fixed columns</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start', gap: 14 }}>
          <Labelled label="columns = 2" width={340}>
            <div className="docs-frame">
              <Masonry columns={2} gap="sm">
                {textTiles(['Atlas brief', 'Route plan v3', 'Gear list', 'Permits', 'Budget', 'Contacts'])}
              </Masonry>
            </div>
          </Labelled>
          <Labelled label="columns = 3" width={340}>
            <div className="docs-frame">
              <Masonry columns={3} gap="xs">
                {textTiles(['Atlas brief', 'Route plan v3', 'Gear list', 'Permits', 'Budget', 'Contacts'])}
              </Masonry>
            </div>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Gap</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start', gap: 14 }}>
          <Labelled label="gap = xs" width={340}>
            <Masonry columns="auto" minColumnWidth={140} gap="xs">
              {textTiles(['Himalayas', 'Atlas', 'Caucasus', 'Andes'])}
            </Masonry>
          </Labelled>
          <Labelled label="gap = xl" width={340}>
            <Masonry columns="auto" minColumnWidth={140} gap="xl">
              {textTiles(['Himalayas', 'Atlas', 'Caucasus', 'Andes'])}
            </Masonry>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Narrow</h2>
        <div className="docs-canvas">
          <Labelled label="columns = auto in a 300 px frame — one column" width={300}>
            <div className="docs-frame docs-frame--narrow">
              <Masonry columns="auto" minColumnWidth={180} gap="sm">
                {noteCards.slice(0, 3)}
              </Masonry>
            </div>
          </Labelled>
        </div>
      </section>
      <DocsCodeBlock code={masonryCode} />
    </article>
  );
}
