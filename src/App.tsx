import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react';
import BranchedMenu from './components/BranchedMenu';
import BlurLens from './components/BlurLens';
import { MoonIcon, SunIcon } from './components/ThemeIcons';
import { componentPages, getGroupIndex, menuItems } from './data/catalog';
import { IconButton, useCreuTheme } from './creu';
import LandingPage from './landing/LandingPage';
import ButtonPage from './demo-pages/ButtonPage';
import IconButtonPage from './demo-pages/IconButtonPage';
import LinkPage from './demo-pages/LinkPage';
import ButtonGroupPage from './demo-pages/ButtonGroupPage';
import SplitButtonPage from './demo-pages/SplitButtonPage';
import DropdownMenuPage from './demo-pages/DropdownMenuPage';
import FloatingActionButtonPage from './demo-pages/FloatingActionButtonPage';
import TogglePage from './demo-pages/TogglePage';
import ToggleGroupPage from './demo-pages/ToggleGroupPage';
import BadgePage from './demo-pages/BadgePage';
import ChipPage from './demo-pages/ChipPage';
import PillPage from './demo-pages/PillPage';
import StatusDotPage from './demo-pages/StatusDotPage';
import MarkerPage from './demo-pages/MarkerPage';
import IconsPage from './demo-pages/IconsPage';
import TypographyPage from './demo-pages/TypographyPage';
import HeadingPage from './demo-pages/HeadingPage';
import TextPage from './demo-pages/TextPage';
import LabelPage from './demo-pages/LabelPage';
import DescriptionPage from './demo-pages/DescriptionPage';
import SeparatorPage from './demo-pages/SeparatorPage';
import KbdPage from './demo-pages/KbdPage';
import CodeBlockPage from './demo-pages/CodeBlockPage';
import SnippetPage from './demo-pages/SnippetPage';
import CopyButtonPage from './demo-pages/CopyButtonPage';
import BookPage from './demo-pages/BookPage';
import NotePage from './demo-pages/NotePage';
import ShowMorePage from './demo-pages/ShowMorePage';
import MiddleTruncatePage from './demo-pages/MiddleTruncatePage';
import RelativeTimePage from './demo-pages/RelativeTimePage';
import FormPage from './demo-pages/FormPage';
import FormFieldPage from './demo-pages/FormFieldPage';
import InputPage from './demo-pages/InputPage';
import InputGroupPage from './demo-pages/InputGroupPage';
import TextareaPage from './demo-pages/TextareaPage';
import NumberFieldPage from './demo-pages/NumberFieldPage';
import SearchFieldPage from './demo-pages/SearchFieldPage';
import CheckboxPage from './demo-pages/CheckboxPage';
import RadioGroupPage from './demo-pages/RadioGroupPage';
import SwitchPage from './demo-pages/SwitchPage';
import SelectPage from './demo-pages/SelectPage';
import NativeSelectPage from './demo-pages/NativeSelectPage';
import ComboboxPage from './demo-pages/ComboboxPage';
import AutocompletePage from './demo-pages/AutocompletePage';
import MultiSelectPage from './demo-pages/MultiSelectPage';
import SliderPage from './demo-pages/SliderPage';
import RatingPage from './demo-pages/RatingPage';
import ChoiceboxPage from './demo-pages/ChoiceboxPage';
import InputOTPPage from './demo-pages/InputOTPPage';
import CalendarPage from './demo-pages/CalendarPage';
import DatePickerPage from './demo-pages/DatePickerPage';
import DateRangePickerPage from './demo-pages/DateRangePickerPage';
import TimePickerPage from './demo-pages/TimePickerPage';
import DateTimePickerPage from './demo-pages/DateTimePickerPage';
import FileUploadPage from './demo-pages/FileUploadPage';
import AttachmentPage from './demo-pages/AttachmentPage';
import SidebarPage from './demo-pages/SidebarPage';
import AppBarPage from './demo-pages/AppBarPage';
import NavigationMenuPage from './demo-pages/NavigationMenuPage';
import BreadcrumbsPage from './demo-pages/BreadcrumbsPage';
import TabsPage from './demo-pages/TabsPage';
import PaginationPage from './demo-pages/PaginationPage';
import StepperPage from './demo-pages/StepperPage';
import BottomNavigationPage from './demo-pages/BottomNavigationPage';
import MenuPage from './demo-pages/MenuPage';
import MenubarPage from './demo-pages/MenubarPage';
import ContextMenuPage from './demo-pages/ContextMenuPage';
import CommandMenuPage from './demo-pages/CommandMenuPage';
import TreeViewPage from './demo-pages/TreeViewPage';
import SpeedDialPage from './demo-pages/SpeedDialPage';
import DialogPage from './demo-pages/DialogPage';
import AlertDialogPage from './demo-pages/AlertDialogPage';
import DrawerPage from './demo-pages/DrawerPage';
import SheetPage from './demo-pages/SheetPage';
import PopoverPage from './demo-pages/PopoverPage';
import TooltipPage from './demo-pages/TooltipPage';
import HoverCardPage from './demo-pages/HoverCardPage';
import ContextCardPage from './demo-pages/ContextCardPage';
import BackdropPage from './demo-pages/BackdropPage';
import AlertPage from './demo-pages/AlertPage';
import BannerPage from './demo-pages/BannerPage';
import ToastPage from './demo-pages/ToastPage';
import ProgressPage from './demo-pages/ProgressPage';
import CircularProgressPage from './demo-pages/CircularProgressPage';
import GaugeMeterPage from './demo-pages/GaugeMeterPage';
import LoaderPage from './demo-pages/LoaderPage';
import LoadingDotsPage from './demo-pages/LoadingDotsPage';
import SkeletonPage from './demo-pages/SkeletonPage';
import EmptyStatePage from './demo-pages/EmptyStatePage';
import EmptyFieldPage from './demo-pages/EmptyFieldPage';
import ErrorStatePage from './demo-pages/ErrorStatePage';
import FeedbackPage from './demo-pages/FeedbackPage';
import MessagePage from './demo-pages/MessagePage';
import BubblePage from './demo-pages/BubblePage';
import TracePage from './demo-pages/TracePage';
import QuestionnairePage from './demo-pages/QuestionnairePage';
import AvatarPage from './demo-pages/AvatarPage';
import CardPage from './demo-pages/CardPage';
import ItemPage from './demo-pages/ItemPage';
import ListPage from './demo-pages/ListPage';
import TablePage from './demo-pages/TablePage';
import DataGridPage from './demo-pages/DataGridPage';
import ChartPage from './demo-pages/ChartPage';
import TimelinePage from './demo-pages/TimelinePage';
import AccordionPage from './demo-pages/AccordionPage';
import CollapsiblePage from './demo-pages/CollapsiblePage';
import CarouselPage from './demo-pages/CarouselPage';
import ScrollerPage from './demo-pages/ScrollerPage';
import ResizablePanelsPage from './demo-pages/ResizablePanelsPage';
import AspectRatioPage from './demo-pages/AspectRatioPage';
import ImageListPage from './demo-pages/ImageListPage';
import ImagePage from './demo-pages/ImagePage';
import BrowserPreviewPage from './demo-pages/BrowserPreviewPage';
import PhonePreviewPage from './demo-pages/PhonePreviewPage';
import ProjectBannerPage from './demo-pages/ProjectBannerPage';
import EntityPage from './demo-pages/EntityPage';
import MaterialPage from './demo-pages/MaterialPage';
import BoxPage from './demo-pages/BoxPage';
import ContainerPage from './demo-pages/ContainerPage';
import GridPage from './demo-pages/GridPage';
import StackPage from './demo-pages/StackPage';
import MasonryPage from './demo-pages/MasonryPage';
import StatCardPage from './demo-pages/StatCardPage';
import AppShellPage from './demo-pages/AppShellPage';
import DestructiveActionModalPage from './demo-pages/DestructiveActionModalPage';
import ThemeSwitcherPage from './demo-pages/ThemeSwitcherPage';

type Route = { view: 'docs' | 'landing'; value: string };

// Routing: landing is the home route (#/ and any unknown hash), the docs shell
// lives on #/docs, and one component per #/components/<slug>. "#/introduction"
// maps to the docs start page so old links keep working.
const readRoute = (): Route => {
  const route = window.location.hash.replace(/^#\/?/, '');
  if (route === 'docs' || route === 'introduction') {
    return { view: 'docs', value: 'introduction' };
  }
  const componentRoute = route.startsWith('components/') ? route.slice('components/'.length) : '';
  if (componentPages[componentRoute]) {
    return { view: 'docs', value: componentRoute };
  }
  return { view: 'landing', value: '' };
};

// Slug -> demo page, the rendering side of data/catalog.ts. Theme Switcher is
// the one exception: its demo needs the docs shell's live theme state.
const demoPages: Record<string, ComponentType> = {
  'button': ButtonPage,
  'icon-button': IconButtonPage,
  'link': LinkPage,
  'button-group': ButtonGroupPage,
  'split-button': SplitButtonPage,
  'dropdown-menu': DropdownMenuPage,
  'floating-action-button': FloatingActionButtonPage,
  'toggle': TogglePage,
  'toggle-group': ToggleGroupPage,
  'badge': BadgePage,
  'chip': ChipPage,
  'pill': PillPage,
  'status-dot': StatusDotPage,
  'marker': MarkerPage,
  'icons': IconsPage,
  'typography': TypographyPage,
  'heading': HeadingPage,
  'text': TextPage,
  'label': LabelPage,
  'description': DescriptionPage,
  'separator-divider': SeparatorPage,
  'kbd-keyboard-input': KbdPage,
  'code-block': CodeBlockPage,
  'snippet': SnippetPage,
  'copy-button': CopyButtonPage,
  'book': BookPage,
  'note': NotePage,
  'show-more': ShowMorePage,
  'middle-truncate': MiddleTruncatePage,
  'relative-time': RelativeTimePage,
  'form': FormPage,
  'form-field': FormFieldPage,
  'input-text-field': InputPage,
  'input-group': InputGroupPage,
  'textarea': TextareaPage,
  'number-field': NumberFieldPage,
  'search-field': SearchFieldPage,
  'checkbox': CheckboxPage,
  'radio-group': RadioGroupPage,
  'switch': SwitchPage,
  'select': SelectPage,
  'native-select': NativeSelectPage,
  'combobox': ComboboxPage,
  'autocomplete': AutocompletePage,
  'multi-select': MultiSelectPage,
  'slider': SliderPage,
  'rating': RatingPage,
  'choicebox': ChoiceboxPage,
  'input-otp': InputOTPPage,
  'calendar': CalendarPage,
  'date-picker': DatePickerPage,
  'date-range-picker': DateRangePickerPage,
  'time-picker': TimePickerPage,
  'date-time-picker': DateTimePickerPage,
  'file-upload': FileUploadPage,
  'attachment': AttachmentPage,
  'sidebar': SidebarPage,
  'app-bar-header': AppBarPage,
  'navigation-menu': NavigationMenuPage,
  'breadcrumbs': BreadcrumbsPage,
  'tabs': TabsPage,
  'pagination': PaginationPage,
  'stepper': StepperPage,
  'bottom-navigation': BottomNavigationPage,
  'menu': MenuPage,
  'menubar': MenubarPage,
  'context-menu': ContextMenuPage,
  'command-menu-palette': CommandMenuPage,
  'tree-view': TreeViewPage,
  'speed-dial': SpeedDialPage,
  'dialog-modal': DialogPage,
  'alert-dialog': AlertDialogPage,
  'drawer': DrawerPage,
  'sheet': SheetPage,
  'popover': PopoverPage,
  'tooltip': TooltipPage,
  'hover-card': HoverCardPage,
  'context-card': ContextCardPage,
  'backdrop': BackdropPage,
  'alert': AlertPage,
  'banner': BannerPage,
  'toast-snackbar': ToastPage,
  'progress': ProgressPage,
  'circular-progress': CircularProgressPage,
  'gauge-meter': GaugeMeterPage,
  'loader': LoaderPage,
  'loading-dots': LoadingDotsPage,
  'skeleton': SkeletonPage,
  'empty-state': EmptyStatePage,
  'empty-field': EmptyFieldPage,
  'error-state': ErrorStatePage,
  'feedback': FeedbackPage,
  'message': MessagePage,
  'bubble': BubblePage,
  'trace': TracePage,
  'questionnaire': QuestionnairePage,
  'avatar': AvatarPage,
  'card': CardPage,
  'item': ItemPage,
  'list': ListPage,
  'table-data-table': TablePage,
  'data-grid': DataGridPage,
  'chart': ChartPage,
  'timeline': TimelinePage,
  'accordion': AccordionPage,
  'collapsible': CollapsiblePage,
  'carousel': CarouselPage,
  'scroller-scroll-area': ScrollerPage,
  'resizable-panels': ResizablePanelsPage,
  'aspect-ratio': AspectRatioPage,
  'image-list': ImageListPage,
  'image': ImagePage,
  'browser-preview': BrowserPreviewPage,
  'phone-preview': PhonePreviewPage,
  'project-banner': ProjectBannerPage,
  'entity': EntityPage,
  'material': MaterialPage,
  'box': BoxPage,
  'container': ContainerPage,
  'grid': GridPage,
  'stack': StackPage,
  'masonry': MasonryPage,
  'stat-card': StatCardPage,
  'app-shell': AppShellPage,
  'destructive-action-modal': DestructiveActionModalPage,
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  // useCreuTheme owns the mode (persisted in localStorage under creudocs-theme);
  // the corner toggle and the Theme Switcher demo both read the same truth.
  const { mode: themeMode, resolvedTheme: theme, setMode: setThemeMode } = useCreuTheme({
    storageKey: 'creudocs-theme',
    defaultValue: 'dark',
  });
  const logoSrc = theme === 'dark' ? '/logo-trans.png' : '/logo-light-trans.png';
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#121212' : '#ffffff',
    );
  }, [theme]);

  const navigate = (value: string) => {
    window.location.hash = value === 'introduction' ? '/docs' : `/components/${value}`;
  };

  // Landing renders without the docs shell (its own full-width layout); the
  // theme is shared, because useCreuTheme lives here in App.
  if (route.view === 'landing') {
    return <LandingPage theme={theme} logoSrc={logoSrc} onToggleTheme={() => setThemeMode(theme === 'dark' ? 'light' : 'dark')} />;
  }

  const activeValue = route.value;
  const activeGroup = getGroupIndex(activeValue);
  const defaultOpen = activeGroup >= 0 ? activeGroup : 1;
  const menuColors = theme === 'dark'
    ? { color: '#f5f5f5', accentColor: '#f5f5f5', lineColor: '#3f3f46' }
    : { color: '#27272a', accentColor: '#4f5fbf', lineColor: '#d4d4d8' };
  const Page = demoPages[activeValue];

  return (
    <div className={sidebarCollapsed ? 'app-shell app-shell--collapsed' : 'app-shell'}>
      <aside className={sidebarCollapsed ? 'sidebar sidebar--collapsed' : 'sidebar'}>
        <div className="sidebar__header">
          <a className="sidebar__brand" href="#/docs" aria-label="CreuDocs documentation">
            <img src={logoSrc} alt="Creu" />
          </a>
          <IconButton
            size="sm"
            label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
            aria-controls="sidebar-navigation"
            onClick={() => setSidebarCollapsed((current) => !current)}
          >
            {sidebarCollapsed ? (
              <IconLayoutSidebarLeftExpand key="expand" size={16} stroke={1.6} />
            ) : (
              <IconLayoutSidebarLeftCollapse key="collapse" size={16} stroke={1.6} />
            )}
          </IconButton>
        </div>
        <div className="sidebar__navigation" id="sidebar-navigation">
          <BranchedMenu
            items={menuItems}
            activeValue={activeValue}
            defaultOpen={defaultOpen}
            onSelect={navigate}
            {...menuColors}
          />
        </div>
      </aside>

      <main className={activeValue === 'introduction' ? 'main-content' : 'main-content main-content--docs'}>
        <IconButton
          className="theme-toggle"
          label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => setThemeMode(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <SunIcon key="sun" /> : <MoonIcon key="moon" />}
        </IconButton>
        {activeValue === 'introduction' ? (
          <div className="introduction-logo">
            <BlurLens src={logoSrc} alt="Creu" blur={50} lensSize={0.3} />
          </div>
        ) : activeValue === 'theme-switcher' ? (
          <ThemeSwitcherPage mode={themeMode} resolvedTheme={theme} onModeChange={setThemeMode} />
        ) : Page ? (
          <Page />
        ) : (
          <p className="not-built">Not built yet.</p>
        )}
      </main>
    </div>
  );
}
