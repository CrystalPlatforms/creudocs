import { useState } from 'react';
import { Checkbox } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const checkboxCode = `import { Checkbox } from '@crystalplatforms/creu';

<Checkbox defaultChecked>Email notifications</Checkbox>
<Checkbox indeterminate>Some notifications</Checkbox>`;

export default function CheckboxPage() {
  const [all, setAll] = useState(false);
  const [items, setItems] = useState([true, false, false]);
  const selected = items.filter(Boolean).length;

  const syncAll = (nextAll: boolean) => {
    setAll(nextAll);
    setItems(items.map(() => nextAll));
  };

  const syncItem = (index: number, checked: boolean) => {
    const next = items.map((item, i) => (i === index ? checked : item));
    setItems(next);
    setAll(next.every(Boolean));
  };

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Checkbox</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <Checkbox>Email notifications</Checkbox>
            <Checkbox defaultChecked>Email notifications</Checkbox>
            <Checkbox indeterminate>Some notifications</Checkbox>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Checkbox size="sm" defaultChecked>Small</Checkbox>
            <Checkbox size="md" defaultChecked>Medium</Checkbox>
            <Checkbox size="sm">Small</Checkbox>
            <Checkbox size="md">Medium</Checkbox>
          </div>
        </section>

        <section className="docs-section">
          <h2>Select all</h2>
          <div className="docs-canvas">
            <div style={{ display: 'grid', gap: 10 }}>
              <Checkbox
                checked={all}
                indeterminate={selected > 0 && selected < items.length}
                onCheckedChange={syncAll}
              >
                Select all
              </Checkbox>
              <Checkbox checked={items[0]} onCheckedChange={(checked) => syncItem(0, checked)}>
                Design updates
              </Checkbox>
              <Checkbox checked={items[1]} onCheckedChange={(checked) => syncItem(1, checked)}>
                Release notes
              </Checkbox>
              <Checkbox checked={items[2]} onCheckedChange={(checked) => syncItem(2, checked)}>
                Community posts
              </Checkbox>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Checkbox disabled>Disabled unchecked</Checkbox>
            <Checkbox disabled defaultChecked>Disabled checked</Checkbox>
            <Checkbox disabled indeterminate>Disabled indeterminate</Checkbox>
          </div>
        </section>
      <DocsCodeBlock code={checkboxCode} />
    </article>
  );
}
