import { useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  DropdownMenu,
  CardBody,
  CardFooter,
  CardHeader,
  CardMedia,
  IconButton,
  Image,
} from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconArrowRight, IconBook, IconCopy, IconDots, IconDotsVertical, IconLink, IconMapPin, IconPencil, IconSettings, IconTrash } from '@tabler/icons-react';
import { gradientPhoto, portrait } from './demo-media';
import { column, iconProps } from './demo-helpers';

const cover = gradientPhoto('#0f766e', '#fcd34d', 640, 360);

const cardMenu = [
  { value: 'edit', label: 'Edit card', icon: <IconPencil size={16} stroke={1.75} aria-hidden /> },
  { value: 'duplicate', label: 'Duplicate', icon: <IconCopy size={16} stroke={1.75} aria-hidden /> },
  { value: 'link', label: 'Copy link', icon: <IconLink size={16} stroke={1.75} aria-hidden /> },
  { value: 'archive', label: 'Archive', icon: <IconTrash size={16} stroke={1.75} aria-hidden />, destructive: true, divider: true },
];

const cardCode = `import { Button, Card, CardBody, CardFooter, CardHeader, CardMedia } from '@crystalplatforms/creu';

<Card style={{ width: 340 }}>
  <CardMedia
    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=640"
    alt="Rolling hills at golden hour"
  />
  <CardHeader
    title="Field notes from the Atlas"
    description="A week of sketches, maps and slow mornings."
  />
  <CardBody>We followed the ridge north from Imlil, sleeping in refuges.</CardBody>
  <CardFooter justify="between">
    <Button size="sm">Save</Button>
    <Button size="sm" variant="accent">Read</Button>
  </CardFooter>
</Card>`;

export default function CardPage() {
  const [lastAction, setLastAction] = useState('none');
  const [likes, setLikes] = useState(24);
  const [menuPick, setMenuPick] = useState('nothing yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Card</h1>
      </header>

      <section className="docs-section">
        <h2>Composition</h2>
        <div className="docs-canvas">
          <Card style={{ width: 340 }}>
            <CardMedia src={cover} alt="Rolling hills at golden hour" />
            <CardHeader
              title="Field notes from the Atlas"
              description="A week of sketches, maps and slow mornings."
              trailing={
                <DropdownMenu
                  className="docs-icon-menu"
                  size="sm"
                  menuAlign="end"
                  options={cardMenu}
                  onSelect={(option) => setMenuPick(option.label)}
                >
                  <IconDotsVertical size={16} stroke={1.75} role="img" aria-label="Card actions" />
                </DropdownMenu>
              }
            />
            <CardBody>
              We followed the ridge north from Imlil, sleeping in refuges and filling two notebooks with
              observations about light, weather and the pace of the villages below.
            </CardBody>
            <CardFooter justify="between">
              <Button size="sm">
                <IconMapPin {...iconProps} /> Imlil, Morocco
              </Button>
              <Button size="sm" variant="accent">
                Read <IconArrowRight {...iconProps} />
              </Button>
            </CardFooter>
          </Card>
        </div>
        <p className="docs-note" aria-live="polite">Menu choice: {menuPick}</p>
      </section>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Card style={{ width: 160 }}>
            <CardBody>Bordered</CardBody>
          </Card>
          <Card variant="raised" style={{ width: 160 }}>
            <CardBody>Raised</CardBody>
          </Card>
          <Card variant="inset" style={{ width: 160 }}>
            <CardBody>Inset</CardBody>
          </Card>
          <Card variant="plain" style={{ width: 160 }}>
            <CardBody>Plain</CardBody>
          </Card>
        </div>
      </section>

      <section className="docs-section">
        <h2>Padding</h2>
        <div className="docs-canvas" style={{ alignItems: 'stretch' }}>
          {(['none', 'sm', 'md', 'lg'] as const).map((padding) => (
            <Card key={padding} padding={padding} style={{ width: 150 }}>
              <CardBody>
                <strong>{padding}</strong>
                <br />
                Same body, different spacing.
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Header slots</h2>
        <div className="docs-canvas">
          <Card style={{ width: 300 }}>
            <CardHeader
              leading={<Avatar name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" />}
              title="Ava Stone"
              description="Product designer"
              trailing={<Badge variant="accent" dot>Online</Badge>}
            />
            <CardBody>Leading, trailing and a description all live in the header.</CardBody>
          </Card>
          <Card variant="raised" style={{ width: 300 }}>
            <CardHeader
              leading={<IconBook size={20} stroke={1.75} aria-hidden />}
              title="Reading list"
              description="12 chapters"
            />
            <CardBody>
              <Card variant="inset" padding="sm" style={{ marginTop: 4 }}>
                <CardHeader title="Nested inset card" description="Cards compose." />
              </Card>
            </CardBody>
          </Card>
        </div>
      </section>

      <section className="docs-section">
        <h2>Media at the bottom</h2>
        <div className="docs-canvas">
          <Card style={{ width: 300 }}>
            <CardHeader title="Dune at dusk" description="Merzouga, Morocco" />
            <CardMedia src={gradientPhoto('#9a3412', '#fdba74', 640, 360)} alt="Dune at dusk" height={120} />
          </Card>
          <Card style={{ width: 220 }}>
            <CardHeader title="Custom media" description="Any node, not only an image." />
            <CardMedia height={96}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: 'var(--creu-fg-muted)',
                  fontSize: 'var(--creu-text-sm)',
                  background: 'linear-gradient(135deg, var(--creu-surface-raised), var(--creu-surface-inset))',
                }}
              >
                <IconDots size={20} stroke={1.75} aria-hidden />
              </div>
            </CardMedia>
          </Card>
        </div>
      </section>

      <section className="docs-section">
        <h2>Hoverable</h2>
        <div className="docs-canvas">
          <Card hoverable style={{ width: 200 }}>
            <CardBody>Hover reveals the border.</CardBody>
          </Card>
          <Card hoverable variant="raised" style={{ width: 200 }}>
            <CardBody>Raised and hoverable.</CardBody>
          </Card>
        </div>
      </section>

      <section className="docs-section">
        <h2>Clickable</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <Card onClick={() => setLastAction('card click')} style={{ width: 260 }}>
            <CardHeader title="Whole card is a button" description="Press it — it insets." />
            <CardBody aria-live="polite">Last action: {lastAction}</CardBody>
          </Card>
          <Card href="/components/card" actionLabel="Open Image documentation" style={{ width: 260 }}>
            <CardHeader title="Whole card is a link" description="It navigates to the Image page." />
            <CardFooter>
              <Button size="sm" onClick={() => setLastAction('inner button')}>
                Inner button still works
              </Button>
            </CardFooter>
          </Card>
          <Card onClick={() => setLikes((count) => count + 1)} style={{ width: 260 }}>
            <CardHeader title="Counter card" trailing={<IconButton size="sm" label="Settings"><IconSettings size={16} stroke={1.75} aria-hidden /></IconButton>} />
            <CardBody aria-live="polite">Likes: {likes}</CardBody>
          </Card>
          <Card onClick={() => {}} disabled style={{ width: 200 }}>
            <CardBody>Disabled card</CardBody>
          </Card>
        </div>
        <p className="docs-note">Tab through: the card itself is the first stop, then its inner controls.</p>
      </section>

      <section className="docs-section">
        <h2>Media only</h2>
        <div className="docs-canvas" style={column}>
          <Card padding="none" style={{ width: 360, overflow: 'hidden' }}>
            <Image src={cover} alt="Rolling hills at golden hour" width="100%" aspectRatio="21 / 9" radius="none" />
          </Card>
        </div>
      </section>
      <DocsCodeBlock code={cardCode} />
    </article>
  );
}
