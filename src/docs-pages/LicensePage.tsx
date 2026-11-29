export default function LicensePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>License</h1>
      </header>

      <section className="docs-section docs-section--first">
        <h2>The library</h2>
        <div className="docs-prose">
          <p>
            Creu and this docs site are free software, licensed{' '}
            <code>GPL-3.0-or-later</code>. The full license text is the{' '}
            <a href="https://github.com/CrystalPlatforms/creudocs/blob/main/LICENSE">
              LICENSE file
            </a>{' '}
            of the source repository. The components themselves come straight from that
            open-source repository,{' '}
            <a href="https://github.com/CrystalPlatforms/creudocs">
              CrystalPlatforms/creudocs
            </a>.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Third-party assets</h2>
        <div className="docs-prose">
          <ul>
            <li>
              <strong>Tabler Icons</strong> by Paweł Kuna, MIT License. The built-in icon set
              reuses Tabler drawings: 47 of the 62 icon paths are verbatim copies.
            </li>
            <li>
              <strong>Fonts.</strong> ABeeZee, IBM Plex Mono and Source Serif 4 are licensed
              under the SIL Open Font License 1.1. The license texts ship next to the font
              files in this site's <code>public/fonts/</code> directory.
            </li>
          </ul>
        </div>
      </section>

      <section className="docs-section">
        <h2>Code examples</h2>
        <div className="docs-prose">
          <p>
            The code snippets on these docs pages are released under the MIT License, so you
            can copy them into any project, commercial or not.
          </p>
        </div>
      </section>
    </article>
  );
}
