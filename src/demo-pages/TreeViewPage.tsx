import { useState } from 'react';
import {
  IconFolder,
  IconFileText,
  IconFileCode,
  IconPhoto,
} from '@tabler/icons-react';
import { TreeView } from '../creu';
import type { TreeNode } from '../creu';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

const nodes: TreeNode[] = [
  {
    value: 'src',
    label: 'src',
    icon: <IconFolder {...iconProps} />,
    children: [
      {
        value: 'creu',
        label: 'creu',
        icon: <IconFolder {...iconProps} />,
        children: [
          { value: 'tokens', label: 'tokens.css', icon: <IconFileCode {...iconProps} /> },
          { value: 'index', label: 'index.ts', icon: <IconFileCode {...iconProps} /> },
          { value: 'button', label: 'Button.tsx', icon: <IconFileCode {...iconProps} /> },
        ],
      },
      { value: 'app', label: 'App.jsx', icon: <IconFileCode {...iconProps} /> },
      { value: 'styles', label: 'styles.css', icon: <IconFileCode {...iconProps} /> },
    ],
  },
  {
    value: 'public',
    label: 'public',
    icon: <IconFolder {...iconProps} />,
    children: [
      { value: 'logo', label: 'logo-trans.png', icon: <IconPhoto {...iconProps} /> },
      { value: 'favicon', label: 'favicon.ico', icon: <IconPhoto {...iconProps} />, disabled: true },
    ],
  },
  { value: 'readme', label: 'README.md', icon: <IconFileText {...iconProps} /> },
];

export default function TreeViewPage() {
  const [picked, setPicked] = useState('nothing yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Tree View</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <TreeView
            nodes={nodes}
            defaultExpandedValues={['src']}
            defaultActiveValue="tokens"
            onSelect={(node) => setPicked(node.label)}
            aria-label="Project files"
          />
        </div>
        <p className="docs-hint">Last picked: {picked}</p>
      </section>
    </article>
  );
}
