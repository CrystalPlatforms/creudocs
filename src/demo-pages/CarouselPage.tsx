import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button, Card, CardBody, CardFooter, CardHeader, Carousel, Image, Item, List } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconMapPin, IconStar } from '@tabler/icons-react';
import { gradientPhoto } from './demo-media';
import { column, iconProps } from './demo-helpers';

const destinations = [
  { title: 'Kyoto', subtitle: 'Temples in autumn', photo: gradientPhoto('#065f46', '#fde68a', 960, 540) },
  { title: 'Bergen', subtitle: 'Fjords and rain', photo: gradientPhoto('#0c4a6e', '#67e8f9', 960, 540) },
  { title: 'Merzouga', subtitle: 'Dunes at dusk', photo: gradientPhoto('#9a3412', '#fdba74', 960, 540) },
];

function Photo({ title, subtitle, photo }: { title: string; subtitle: string; photo: string }) {
  return (
    <div style={{ position: 'relative' }}>
      <Image src={photo} alt={`${title} — ${subtitle}`} width="100%" aspectRatio="16 / 9" radius="none" />
      <div
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          left: 0,
          padding: '36px 16px 14px',
          background: 'linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0))',
          color: '#fff',
        }}
      >
        <div style={{ fontSize: 'var(--creu-text-lg)', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 'var(--creu-text-sm)', color: 'rgba(255, 255, 255, 0.88)' }}>{subtitle}</div>
      </div>
    </div>
  );
}

const panels: { title: string; body: string; action: string }[] = [
  { title: 'Inbox', body: '4 unread threads, 2 need a reply today.', action: 'Open inbox' },
  { title: 'Review queue', body: '7 changes waiting for your approval.', action: 'Review' },
  { title: 'Reports', body: 'Weekly summary is ready to share.', action: 'Share' },
];

function Panel({ title, body, action }: { title: string; body: string; action: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ padding: 16 }}>
      <Card variant="raised" style={{ width: 320, maxWidth: '100%', margin: '0 auto' }}>
        <CardHeader title={title} description={done ? 'Done' : 'Pending'} />
        <CardBody>{body}</CardBody>
        <CardFooter>
          <Button size="sm" variant={done ? 'bordered' : 'accent'} onClick={() => setDone((value) => !value)}>
            {done ? 'Undo' : action}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

const extraSlide: ReactNode = (
  <div style={{ padding: 16 }}>
    <List variant="bordered" size="sm">
      <Item leading={<IconStar {...iconProps} />} title="Save places" description="Keep a shortlist for the next trip" />
      <Item leading={<IconMapPin {...iconProps} />} title="Offline maps" description="Download regions before you fly" />
    </List>
  </div>
);

const carouselCode = `import { Carousel, Image } from '@crystalplatforms/creu';

<Carousel label="Destinations" loop autoplay autoplayInterval={3000}>
  <Image
    src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=960"
    alt="Temples in autumn"
    width="100%"
    aspectRatio="16 / 9"
    radius="none"
  />
  <Image
    src="https://images.unsplash.com/photo-1520769945061-0a448c463865?w=960"
    alt="Fjords and rain"
    width="100%"
    aspectRatio="16 / 9"
    radius="none"
  />
</Carousel>`;

export default function CarouselPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Carousel</h1>
      </header>

      <section className="docs-section">
        <h2>Default</h2>
        <div className="docs-canvas" style={column}>
          <Carousel label="Destinations" style={{ width: 460, maxWidth: '100%' }}>
            {destinations.map((place) => (
              <Photo key={place.title} {...place} />
            ))}
          </Carousel>
        </div>
        <p className="docs-note">Arrow keys work anywhere inside the carousel; swipe with a pointer or finger. Previous is disabled on the first slide.</p>
      </section>

      <section className="docs-section">
        <h2>Loop and autoplay</h2>
        <div className="docs-canvas" style={column}>
          <Carousel loop autoplay autoplayInterval={3000} label="Featured destinations" style={{ width: 460, maxWidth: '100%' }}>
            {destinations.map((place) => (
              <Photo key={place.title} {...place} />
            ))}
          </Carousel>
        </div>
        <p className="docs-note">Autoplay pauses on hover and focus and stays off under prefers-reduced-motion.</p>
      </section>

      <section className="docs-section">
        <h2>Slides with interactive content</h2>
        <div className="docs-canvas" style={column}>
          <Carousel label="Daily panels" showIndicators={false}>
            {panels.map((panel) => (
              <Panel key={panel.title} {...panel} />
            ))}
            {extraSlide}
          </Carousel>
        </div>
        <p className="docs-note">Only the active slide is focusable; buttons inside other slides are skipped by Tab.</p>
      </section>

      <section className="docs-section">
        <h2>Indicators only</h2>
        <div className="docs-canvas" style={column}>
          <Carousel showControls={false} label="Compact destinations" style={{ width: 300, maxWidth: '100%' }}>
            {destinations.map((place) => (
              <Photo key={place.title} {...place} />
            ))}
          </Carousel>
        </div>
      </section>
      <DocsCodeBlock code={carouselCode} />
    </article>
  );
}
