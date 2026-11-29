import { useState } from 'react';
import { FileUpload, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const fileUploadCode = `import { FileUpload } from '@crystalplatforms/creu';

<FileUpload
  multiple
  accept="image/*"
  label="Drop images here or click to browse"
  onValueChange={(files) => console.log(files)}
  aria-label="Images"
/>`;

export default function FileUploadPage() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>File Upload</h1>
      </header>

      <section className="docs-section">
        <h2>Single</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <FileUpload aria-label="Single file upload" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Multiple</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <FileUpload multiple label="Drop files here or click to browse" aria-label="Multiple file upload" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Accepted types</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <FileUpload multiple accept="image/*" label="Drop images here or click to browse" aria-label="Image upload" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <FileUpload multiple value={files} onValueChange={setFiles} aria-label="Controlled file upload" />
          </div>
          <Pill variant="accent">{files.length > 0 ? `${files.length} file${files.length > 1 ? 's' : ''}` : 'No files'}</Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <FileUpload disabled label="Upload is unavailable" aria-label="Disabled file upload" />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={fileUploadCode} />
    </article>
  );
}
