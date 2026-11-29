import { useState } from 'react';
import { Attachment } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const attachmentCode = `import { Attachment } from '@crystalplatforms/creu';

<Attachment
  name="draft-contract.docx"
  size={48213}
  onRemove={() => console.log('removed')}
/>`;

export default function AttachmentPage() {
  const [files, setFiles] = useState([
    { id: 1, name: 'creudocs-spec.pdf', size: 1_284_096 },
    { id: 2, name: 'moodboard.png', size: 845_312 },
    { id: 3, name: 'notes.txt', size: 2_048 },
  ]);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Attachment</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <Attachment name="creudocs-spec.pdf" size={1_284_096} />
          </div>
          <div className="docs-field docs-field--wide">
            <Attachment name="moodboard.png" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>With remove</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <Attachment name="draft-contract.docx" size={48_213} onRemove={() => {}} />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>List</h2>
        <div className="docs-canvas">
          <div style={{ display: 'grid', gap: 8, width: '100%' }}>
            {files.map((file) => (
              <Attachment
                key={file.id}
                name={file.name}
                size={file.size}
                onRemove={() => setFiles(files.filter((item) => item.id !== file.id))}
                removeLabel={`Remove ${file.name}`}
              />
            ))}
            {files.length === 0 ? <Attachment name="All files removed" /> : null}
          </div>
        </div>
      </section>
      <DocsCodeBlock code={attachmentCode} />
    </article>
  );
}
