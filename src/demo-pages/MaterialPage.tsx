import { useState } from 'react';
import type { ReactNode } from 'react';
import { formatFileSize, Image, IconButton, Material } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconArchive,
  IconBallpen,
  IconFileSpreadsheet,
  IconFileText,
  IconFileZip,
  IconPhoto,
  IconPresentation,
  IconTrash,
} from '@tabler/icons-react';
import { gradientPhoto } from './demo-media';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 10 } as const;
const preview = gradientPhoto('#4c1d95', '#f472b6', 320, 240);

type File = { id: string; name: string; typeLabel: string; size: number; date: string; icon?: ReactNode };

const initialFiles: File[] = [
  { id: 'brief', name: 'Atlas brief.pdf', typeLabel: 'PDF', size: 2_418_000, date: '12 Nov 2026', icon: <IconFileText {...iconProps} /> },
  { id: 'budget', name: 'Budget FY27.xlsx', typeLabel: 'XLSX', size: 812_000, date: '11 Nov 2026', icon: <IconFileSpreadsheet {...iconProps} /> },
  { id: 'deck', name: 'Kickoff deck.key', typeLabel: 'KEY', size: 14_600_000, date: '9 Nov 2026', icon: <IconPresentation {...iconProps} /> },
  { id: 'assets', name: 'Brand assets.zip', typeLabel: 'ZIP', size: 48_200_000, date: '5 Nov 2026', icon: <IconFileZip {...iconProps} /> },
  { id: 'notes', name: 'Interview notes.docx', typeLabel: 'DOCX', size: 96_000, date: '2 Nov 2026', icon: <IconBallpen {...iconProps} /> },
];

const metaFor = (file: File) => <>{file.date} · {formatFileSize(file.size)}</>;

const materialCode = `import { IconFileText } from '@tabler/icons-react';
import { Material } from '@crystalplatforms/creu';

<Material
  name="Atlas brief.pdf"
  typeLabel="PDF"
  icon={<IconFileText size={16} stroke={1.75} aria-hidden />}
  meta="12 Nov 2026 · 2.4 MB"
  onOpen={() => console.log('open')}
  onDownload={() => console.log('download')}
  onRemove={() => console.log('remove')}
/>`;

export default function MaterialPage() {
  const [files, setFiles] = useState(initialFiles);
  const [lastAction, setLastAction] = useState('none');
  const [picked, setPicked] = useState<string[]>(['brief']);

  const toggle = (id: string, next: boolean) =>
    setPicked((current) => (next ? [...current, id] : current.filter((item) => item !== id)));

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Material</h1>
      </header>

      <section className="docs-section">
        <h2>With actions</h2>
        <div className="docs-canvas" style={column}>
          {files.map((file) => (
            <Material
              key={file.id}
              name={file.name}
              icon={file.icon}
              typeLabel={file.typeLabel}
              meta={metaFor(file)}
              onOpen={() => setLastAction(`open ${file.name}`)}
              onDownload={() => setLastAction(`download ${file.name}`)}
              onRemove={() => {
                setFiles((current) => current.filter((item) => item.id !== file.id));
                setLastAction(`remove ${file.name}`);
              }}
              removeLabel={`Remove ${file.name}`}
            />
          ))}
          <p className="docs-note" style={{ marginTop: 4 }} aria-live="polite">
            Last action: {lastAction}
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Vertical tiles</h2>
        <div className="docs-canvas">
          {initialFiles.slice(0, 3).map((file) => (
            <Material
              key={file.id}
              orientation="vertical"
              name={file.name}
              icon={file.icon}
              typeLabel={file.typeLabel}
              meta={formatFileSize(file.size)}
              style={{ width: 150 }}
              onDownload={() => setLastAction(`download ${file.name}`)}
            />
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Selectable</h2>
        <div className="docs-canvas" style={column}>
          <Material
            orientation="vertical"
            name="Cover photo.png"
            typeLabel="PNG"
            icon={<IconPhoto {...iconProps} />}
            meta={<>{formatFileSize(1_240_000)} · 2400 × 1600</>}
            selected={picked.includes('cover')}
            onSelectedChange={(next) => toggle('cover', next)}
            style={{ width: 160, alignSelf: 'flex-start' }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Material
              name="Brand assets.zip"
              typeLabel="ZIP"
              icon={<IconArchive {...iconProps} />}
              meta={formatFileSize(48_200_000)}
              selected={picked.includes('assets')}
              onSelectedChange={(next) => toggle('assets', next)}
              style={{ width: 260 }}
            />
            <Material
              name="Atlas brief.pdf"
              typeLabel="PDF"
              meta="2.4 MB · 12 Nov 2026"
              selected={picked.includes('brief')}
              onSelectedChange={(next) => toggle('brief', next)}
              style={{ width: 260 }}
            />
          </div>
          <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
            {picked.length} selected. Click a card to toggle it; the check mark and the border follow.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom actions and image tile</h2>
        <div className="docs-canvas" style={column}>
          <Material
            name="Cover photo.png"
            typeLabel="PNG"
            meta="1.2 MB · 2400 × 1600"
            actions={
              <>
                <IconButton size="sm" label="Delete permanently">
                  <IconTrash size={16} stroke={1.75} aria-hidden />
                </IconButton>
              </>
            }
          >
            <Image src={preview} alt="" width={96} aspectRatio={4 / 3} radius="sm" style={{ marginTop: 8 }} />
          </Material>
        </div>
        <p className="docs-note">Children render under the meta; the image here is a 4 / 3 preview.</p>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas" style={column}>
          <Material name="Locked brief.pdf" typeLabel="PDF" meta="2.4 MB" selected disabled onSelectedChange={() => {}} />
        </div>
      </section>
      <DocsCodeBlock code={materialCode} />
    </article>
  );
}
