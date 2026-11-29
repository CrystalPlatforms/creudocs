import { ImageList } from '../creu';
import type { ImageListItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { gradientPhoto } from './demo-media';
import { column } from './demo-helpers';

const trips: ImageListItem[] = [
  { src: gradientPhoto('#065f46', '#fde68a'), alt: 'Kyoto temple in autumn', title: 'Kyoto', subtitle: '12 photos' },
  { src: gradientPhoto('#0c4a6e', '#67e8f9'), alt: 'Fjord in Norway', title: 'Bergen', subtitle: '8 photos' },
  { src: gradientPhoto('#9a3412', '#fdba74'), alt: 'Desert at dusk', title: 'Merzouga', subtitle: '31 photos' },
  { src: gradientPhoto('#312e81', '#c4b5fd'), alt: 'Lavender field', title: 'Valensole', subtitle: '5 photos' },
  { src: gradientPhoto('#14532d', '#86efac'), alt: 'Rainforest canopy', title: 'La Fortuna', subtitle: '19 photos' },
  { src: gradientPhoto('#7f1d1d', '#fca5a5'), alt: 'Harbour at night', title: 'Lisbon', subtitle: '22 photos' },
];

const scenes: ImageListItem[] = [
  { src: gradientPhoto('#1e3a8a', '#93c5fd', 640, 360), alt: 'Blue hour over the bay', title: 'Blue hour', subtitle: '36 shots' },
  { src: gradientPhoto('#3f6212', '#fde047', 640, 360), alt: 'Wheat field at noon', title: 'Noon', subtitle: '14 shots' },
  { src: gradientPhoto('#581c87', '#f0abfc', 640, 360), alt: 'Neon alley after rain', title: 'After rain', subtitle: '27 shots' },
];

const swatches: ImageListItem[] = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'].map(
  (color, index) => ({ src: gradientPhoto(color, '#0f172a', 240, 240), alt: `Swatch ${index + 1}` }),
);

const imageListCode = `import { ImageList } from '@crystalplatforms/creu';

<ImageList
  minColumnWidth={150}
  items={[
    {
      src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400',
      alt: 'Kyoto temple in autumn',
      title: 'Kyoto',
      subtitle: '12 photos',
    },
    {
      src: 'https://images.unsplash.com/photo-1520769945061-0a448c463865?w=400',
      alt: 'Fjord in Norway',
      title: 'Bergen',
      subtitle: '8 photos',
    },
  ]}
/>`;

export default function ImageListPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Image List</h1>
      </header>

      <section className="docs-section">
        <h2>Square tiles</h2>
        <div className="docs-canvas" style={column}>
          <ImageList items={trips} minColumnWidth={150} />
        </div>
        <p className="docs-note">Columns adapt to the available width; titles sit on a gradient overlay.</p>
      </section>

      <section className="docs-section">
        <h2>Wide tiles</h2>
        <div className="docs-canvas" style={column}>
          <ImageList
            items={scenes.map((scene) => ({ ...scene, ratio: 16 / 9 }))}
            minColumnWidth={220}
            gap="lg"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Fixed columns</h2>
        <div className="docs-canvas" style={column}>
          <ImageList items={swatches} columns={4} gap="sm" overlay="none" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Links</h2>
        <div className="docs-canvas" style={column}>
          <ImageList
            items={trips.slice(0, 3).map((trip) => ({ ...trip, ratio: 16 / 10, href: '/components/image-list' }))}
            columns={3}
            zoomOnHover
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Overlay on hover</h2>
        <div className="docs-canvas" style={column}>
          <ImageList items={trips.slice(3)} columns={3} overlay="hover" zoomOnHover />
        </div>
        <p className="docs-note">Hover or focus a tile to reveal its caption.</p>
      </section>
      <DocsCodeBlock code={imageListCode} />
    </article>
  );
}
