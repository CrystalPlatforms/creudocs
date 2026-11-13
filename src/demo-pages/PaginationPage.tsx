import { useState } from 'react';
import { Pagination } from '../creu';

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
    </article>
  );
}
