import { IconCheck, IconCopy } from '@tabler/icons-react';
import { CodeBlock, CopyButton } from '../creu';

interface DocsCodeBlockProps {
  /** Snippet shown in the block and copied by the button. */
  code: string;
  /** Optional section id, so other pages can link straight to the Code section. */
  id?: string;
}

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

/** Last section of a component docs page: the usage snippet with a copy action. */
export default function DocsCodeBlock({ code, id }: DocsCodeBlockProps) {
  return (
    <section id={id} className="docs-section docs-code">
      <h2>Code</h2>
      <div className="docs-code__canvas">
        <CodeBlock label="TSX">{code}</CodeBlock>
        <CopyButton
          className="docs-code__copy"
          size="sm"
          value={code}
          label="Copy code"
          copiedLabel="Copied"
          copiedChildren={<IconCheck {...iconProps} />}
        >
          <IconCopy {...iconProps} />
        </CopyButton>
      </div>
    </section>
  );
}
