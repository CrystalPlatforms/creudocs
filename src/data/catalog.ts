export interface CatalogEntry {
  /** Component label as shown in the sidebar, e.g. "Separator / Divider". */
  label: string;
  /** Group label the component belongs to. */
  group: string;
}

export interface MenuItemChild {
  value: string;
  label: string;
}

export interface MenuItem {
  /** Only leaf entries carry a route value; group headers don't. */
  value?: string;
  label: string;
  children?: MenuItemChild[];
}

interface CatalogGroup {
  label: string;
  components: string[];
}

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Slugs fold the "/" in labels like "Separator / Divider" into a dash first.
const toSlug = (label: string): string => slugify(label.replaceAll('/', ' '));

const catalogGroups: CatalogGroup[] = [
  {
    label: 'Basics',
    components: [
      'Button', 'Icon Button', 'Link', 'Button Group', 'Split Button', 'Floating Action Button',
      'Toggle', 'Toggle Group', 'Badge', 'Chip', 'Pill', 'Status Dot', 'Marker',
      'Icons', 'Typography', 'Heading', 'Text', 'Label', 'Description', 'Separator / Divider',
      'Kbd / Keyboard Input', 'Code Block', 'Snippet', 'Copy Button', 'Book', 'Note',
      'Show More', 'Middle Truncate', 'Relative Time',
    ],
  },
  {
    label: 'Forms',
    components: [
      'Form', 'Form Field', 'Input / Text Field', 'Input Group', 'Textarea', 'Number Field',
      'Search Field', 'Checkbox', 'Radio Group', 'Switch', 'Select', 'Native Select',
      'Combobox', 'Autocomplete', 'Multi Select', 'Slider', 'Rating',
      'Choicebox', 'Input OTP', 'Calendar', 'Date Picker', 'Date Range Picker', 'Time Picker',
      'Date Time Picker', 'File Upload', 'Attachment',
    ],
  },
  {
    label: 'Navigation',
    components: [
      'Sidebar', 'App Bar / Header', 'Navigation Menu', 'Breadcrumbs', 'Tabs', 'Pagination',
      'Stepper', 'Bottom Navigation', 'Menu', 'Menubar', 'Dropdown Menu', 'Context Menu',
      'Command Menu / Palette', 'Tree View', 'Speed Dial',
    ],
  },
  {
    label: 'Layers',
    components: [
      'Dialog / Modal', 'Alert Dialog', 'Drawer', 'Sheet', 'Popover', 'Tooltip', 'Hover Card',
      'Context Card', 'Backdrop',
    ],
  },
  {
    label: 'States',
    components: [
      'Alert', 'Banner', 'Toast / Snackbar', 'Progress', 'Circular Progress', 'Gauge / Meter',
      'Loader', 'Loading Dots', 'Skeleton', 'Empty State', 'Empty Field', 'Error State',
      'Feedback', 'Message', 'Bubble', 'Trace', 'Questionnaire',
    ],
  },
  {
    label: 'Data',
    components: [
      'Avatar', 'Card', 'Item', 'List', 'Table / Data Table', 'Data Grid', 'Chart', 'Timeline',
      'Accordion', 'Collapsible', 'Carousel', 'Scroller / Scroll Area', 'Resizable Panels',
      'Aspect Ratio', 'Image List', 'Image', 'Browser Preview', 'Phone Preview', 'Project Banner',
      'Entity', 'Material',
    ],
  },
  {
    label: 'Layout',
    components: [
      'Box', 'Container', 'Grid', 'Stack', 'Masonry', 'App Shell', 'Stat Card',
      'Destructive Action Modal', 'Theme Switcher',
    ],
  },
];

export const componentPages: Record<string, CatalogEntry> = Object.fromEntries(
  catalogGroups.flatMap((group) => group.components.map((label) => {
    return [toSlug(label), { label, group: group.label }] as const;
  })),
);

export const menuItems: MenuItem[] = [
  { value: 'introduction', label: 'Introduction' },
  ...catalogGroups.map((group) => ({
    label: group.label,
    children: group.components.map((label) => ({
      value: toSlug(label),
      label,
    })),
  })),
];

export const getGroupIndex = (value: string): number =>
  menuItems.findIndex((item) => item.children?.some((child) => child.value === value));
