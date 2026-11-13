import { useState } from 'react';
import type { AriaAttributes, ReactNode } from 'react';
import { IconChevronRight } from './icons';
import './TreeView.css';

/** Jeden węzeł drzewa. */
export interface TreeNode {
  /** Unikalna wartość węzła. */
  value: string;
  /** Tekst węzła. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Węzły podrzędne — ich obecność włącza rozwijanie gałęzi. */
  children?: TreeNode[];
  /** Wyłączony węzeł. */
  disabled?: boolean;
}

export interface TreeViewProps extends AriaAttributes {
  /** Korzeń drzewa — jeden lub kilka węzłów najwyższego poziomu. */
  nodes: TreeNode[];
  /** Rozwinięte gałęzie — tryb kontrolowany. */
  expandedValues?: string[];
  /** Rozwinięte gałęzie na start — tryb niekontrolowany. */
  defaultExpandedValues?: string[];
  /** Aktywny węzeł — tryb kontrolowany. */
  activeValue?: string;
  /** Aktywny węzeł na start — tryb niekontrolowany. */
  defaultActiveValue?: string;
  /** Wywoływane po kliknięciu węzła (nie gałęzi przy zwijaniu). */
  onSelect?: (node: TreeNode) => void;
  /** Wywoływane po rozwinięciu/zwinięciu gałęzi (tryb kontrolowany). */
  onExpandedChange?: (expandedValues: string[]) => void;
  'aria-label'?: string;
  className?: string;
}

/** Drzewo nawigacji — gałęzie rozwijane chevronem, węzły z ikonami i aktywnym stanem. */
export const TreeView = function TreeView({
  nodes,
  expandedValues,
  defaultExpandedValues,
  activeValue,
  defaultActiveValue,
  onSelect,
  onExpandedChange,
  'aria-label': ariaLabel,
  className,
}: TreeViewProps) {
  const [internalExpanded, setInternalExpanded] = useState<string[]>(
    () => defaultExpandedValues ?? [],
  );
  const [internalActive, setInternalActive] = useState(() => defaultActiveValue ?? '');

  const expanded = expandedValues ?? internalExpanded;
  const active = activeValue ?? internalActive;

  const toggleExpanded = (value: string) => {
    const next = expanded.includes(value)
      ? expanded.filter((item) => item !== value)
      : [...expanded, value];
    if (expandedValues === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const pick = (node: TreeNode) => {
    if (node.disabled) return;
    if (activeValue === undefined) setInternalActive(node.value);
    onSelect?.(node);
  };

  const renderNodes = (list: TreeNode[], depth: number) => (
    <ul role={depth === 0 ? 'tree' : 'group'} className="creu-tree__group" aria-label={ariaLabel}>
      {list.map((node) => {
        const hasChildren = !!node.children?.length;
        const isOpen = hasChildren && expanded.includes(node.value);
        const isActive = node.value === active;
        return (
          <li
            key={node.value}
            role="treeitem"
            aria-expanded={hasChildren ? isOpen : undefined}
            aria-disabled={node.disabled || undefined}
            aria-selected={isActive || undefined}
            className="creu-tree__node"
          >
            <button
              type="button"
              className={[
                'creu-tree__item',
                isActive ? 'creu-tree__item--active' : '',
              ].filter(Boolean).join(' ')}
              style={{ paddingInlineStart: 10 + depth * 18 }}
              disabled={node.disabled}
              onClick={() => {
                if (hasChildren) toggleExpanded(node.value);
                pick(node);
              }}
            >
              {hasChildren ? (
                <span aria-hidden className={['creu-tree__chevron', isOpen ? 'creu-tree__chevron--open' : ''].filter(Boolean).join(' ')}>
                  <IconChevronRight size={14} />
                </span>
              ) : (
                <span aria-hidden className="creu-tree__chevron-spacer" />
              )}
              {node.icon ? <span className="creu-tree__icon">{node.icon}</span> : null}
              <span className="creu-tree__label">{node.label}</span>
            </button>
            {isOpen && node.children ? renderNodes(node.children, depth + 1) : null}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className={['creu-tree', className].filter(Boolean).join(' ')}>
      {renderNodes(nodes, 0)}
    </div>
  );
};
