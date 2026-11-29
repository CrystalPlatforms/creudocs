import { useState } from 'react';
import {
  IconFolder,
  IconFileText,
  IconFileCode,
  IconPhoto,
} from '@tabler/icons-react';
import { TreeView } from '../creu';
import type { TreeNode } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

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

const treeViewCode = `import { IconFolder, IconFileCode, IconFileText } from '@tabler/icons-react';
import { TreeView } from '@crystalplatforms/creu';

<TreeView
  defaultExpandedValues={['src']}
  defaultActiveValue="tokens"
  onSelect={(node) => console.log(node.label)}
  aria-label="Project files"
  nodes={[
    {
      value: 'src',
      label: 'src',
      icon: <IconFolder size={16} stroke={1.75} />,
      children: [
        { value: 'tokens', label: 'tokens.css', icon: <IconFileCode size={16} stroke={1.75} /> },
        { value: 'index', label: 'index.ts', icon: <IconFileCode size={16} stroke={1.75} /> },
      ],
    },
    { value: 'readme', label: 'README.md', icon: <IconFileText size={16} stroke={1.75} /> },
  ]}
/>`;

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
      <DocsCodeBlock code={treeViewCode} />
    </article>
  );
}
