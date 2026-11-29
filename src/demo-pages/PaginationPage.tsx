import { useState } from 'react';
import { Pagination } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const paginationCode = `import { Pagination } from '@crystalplatforms/creu';

<Pagination total={12} defaultPage={4} onChange={(page) => console.log(page)} />`;

export default function PaginationPage() {
  const [page, setPage] = useState(4);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Pagination</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Pagination total={10} page={page} onChange={setPage} />
        </div>
      </section>
      <DocsCodeBlock code={paginationCode} />
    </article>
  );
}
