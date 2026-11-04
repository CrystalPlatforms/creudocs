const slugify = (value) => value
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

export const catalogGroups = [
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
      'Combobox', 'Autocomplete', 'Multi Select', 'Transfer List', 'Slider', 'Rating',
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
      'Loader', 'Spinner', 'Loading Dots', 'Skeleton', 'Empty State', 'Empty Field', 'Error State',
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

export const componentPages = Object.fromEntries(
  catalogGroups.flatMap((group) => group.components.map((label) => {
    const value = slugify(label.replaceAll('/', ' '));
    return [value, { label, group: group.label }];
  })),
);

export const menuItems = [
  { value: 'introduction', label: 'Introduction' },
  ...catalogGroups.map((group) => ({
    label: group.label,
    children: group.components.map((label) => ({
      value: slugify(label.replaceAll('/', ' ')),
      label,
    })),
  })),
];

export const getGroupIndex = (value) => menuItems.findIndex((item) =>
  item.children?.some((child) => child.value === value),
);
