import { Tooltip, Button, IconButton } from '../creu';
import { IconDownload, IconInfoCircle } from '@tabler/icons-react';

export default function TooltipPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Tooltip</h1>
      </header>

      <section className="docs-section">
        <h2>Placements</h2>
        <div className="docs-canvas">
          <Tooltip label="Top tooltip" placement="top">
            <Button variant="bordered">Top</Button>
          </Tooltip>
          <Tooltip label="Bottom tooltip" placement="bottom">
            <Button variant="bordered">Bottom</Button>
          </Tooltip>
          <Tooltip label="Left tooltip" placement="left">
            <Button variant="bordered">Left</Button>
          </Tooltip>
          <Tooltip label="Right tooltip" placement="right">
            <Button variant="bordered">Right</Button>
          </Tooltip>
        </div>
      </section>

      <section className="docs-section">
        <h2>On icons</h2>
        <div className="docs-canvas">
          <Tooltip label="Download file">
            <IconButton variant="bordered" label="Download">
              <IconDownload size={16} stroke={1.75} aria-hidden />
            </IconButton>
          </Tooltip>
          <Tooltip label="More about this field">
            <IconButton variant="plain" label="Info">
              <IconInfoCircle size={16} stroke={1.75} aria-hidden />
            </IconButton>
          </Tooltip>
        </div>
      </section>

      <section className="docs-section">
        <h2>Delay</h2>
        <div className="docs-canvas">
          <Tooltip label="Appears right away (focus) or after 150ms" delay={150}>
            <Button variant="bordered">150ms delay</Button>
          </Tooltip>
          <Tooltip label="Patience required" delay={800}>
            <Button variant="bordered">800ms delay</Button>
          </Tooltip>
        </div>
        <p className="docs-hint">Keyboard focus shows the tooltip without delay.</p>
      </section>
    </article>
  );
}
