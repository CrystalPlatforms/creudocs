export default function ChangelogPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Changelog</h1>
      </header>

      {/* Newest version first: prepend future releases above this section. */}
      <section className="docs-section">
        <h2>
          1.0.1 <span className="docs-version-tag">current</span>
        </h2>
        <div className="docs-prose">
          <p>First public release.</p>
          <ul>
            <li>
              The docs site went live: the component catalog with live demos and copyable code
              snippets.
            </li>
            <li>
              The <code>@crystalplatforms/creu</code> npm package was published.
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
