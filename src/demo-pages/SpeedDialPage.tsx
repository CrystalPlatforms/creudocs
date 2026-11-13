import { useState } from 'react';
import {
  IconPencil,
  IconPhotoPlus,
  IconFolderPlus,
  IconMail,
} from '@tabler/icons-react';
import { SpeedDial } from '../creu';
import type { SpeedDialAction } from '../creu';

const iconProps = { size: 22, stroke: 1.75, 'aria-hidden': true } as const;

const actions: SpeedDialAction[] = [
  { value: 'document', label: 'New document', icon: <IconPencil {...iconProps} /> },
  { value: 'image', label: 'New image', icon: <IconPhotoPlus {...iconProps} /> },
  { value: 'folder', label: 'New folder', icon: <IconFolderPlus {...iconProps} /> },
  { value: 'invite', label: 'Invite people', icon: <IconMail {...iconProps} />, disabled: true },
];

export default function SpeedDialPage() {
  const [picked, setPicked] = useState('nothing yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Speed Dial</h1>
      </header>

      <section className="docs-section">
        <h2>Labels on the right</h2>
        <div className="docs-canvas">
          <SpeedDial
            actions={actions}
            onSelect={(action) => setPicked(action.value)}
            aria-label="Create new"
          />
        </div>
        <p className="docs-hint">Last picked: {picked}</p>
      </section>

      <section className="docs-section">
        <h2>Labels on the left</h2>
        <div className="docs-canvas">
          <SpeedDial
            labelSide="left"
            actions={actions}
            onSelect={(action) => setPicked(action.value)}
            aria-label="Create new with left labels"
          />
        </div>
      </section>
    </article>
  );
}
