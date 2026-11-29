import { useEffect, useState } from 'react';
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react';
import BranchedMenu from './components/BranchedMenu.jsx';
import BlurLens from './components/BlurLens.jsx';
import { MoonIcon, SunIcon } from './components/ThemeIcons';
import { componentPages, getGroupIndex, menuItems } from './data/catalog.js';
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

// Routing: landing (#/, bez hasha), docs start (#/docs), komponent (#/components/<slug>).
// "#/introduction" traktujemy jak dokumentację, żeby stare linki dalej działały.
const readRoute = () => {
  const route = window.location.hash.replace(/^#\/?/, '');
  if (route === 'docs' || route === 'introduction') {
    return { view: 'docs', value: 'introduction' };
  }
  const componentRoute = route.startsWith('components/') ? route.slice('components/'.length) : '';
  if (componentPages[componentRoute]) {
    return { view: 'docs', value: componentRoute };
  }
  // Pusty hash i nieznane hashe to landing — strona główna jest punktem wejścia.
  return { view: 'landing', value: '' };
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  // Tryb motywu prowadzi useCreuTheme (zapis w localStorage: creudocs-theme); tę samą prawdę
  // dostaje przełącznik w rogu i demo Theme Switcher.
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

  const navigate = (value) => {
    window.location.hash = value === 'introduction' ? '/docs' : `/components/${value}`;
  };

  // Landing renderuje się bez powłoki dokumentacji (własny pełnoszerokościowy układ);
  // motyw jest wspólny, bo useCreuTheme żyje tutaj, w App.
  if (route.view === 'landing') {
    return <LandingPage theme={theme} logoSrc={logoSrc} onToggleTheme={() => setThemeMode(theme === 'dark' ? 'light' : 'dark')} />;
  }

  const activeValue = route.value;
  const activeGroup = getGroupIndex(activeValue);
  const defaultOpen = activeGroup >= 0 ? activeGroup : 1;
  const menuColors = theme === 'dark'
    ? { color: '#f5f5f5', accentColor: '#f5f5f5', lineColor: '#3f3f46' }
    : { color: '#27272a', accentColor: '#4f5fbf', lineColor: '#d4d4d8' };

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
        ) : activeValue === 'button' ? (
          <ButtonPage />
        ) : activeValue === 'icon-button' ? (
          <IconButtonPage />
        ) : activeValue === 'link' ? (
          <LinkPage />
        ) : activeValue === 'button-group' ? (
          <ButtonGroupPage />
        ) : activeValue === 'split-button' ? (
          <SplitButtonPage />
        ) : activeValue === 'dropdown-menu' ? (
          <DropdownMenuPage />
        ) : activeValue === 'floating-action-button' ? (
          <FloatingActionButtonPage />
        ) : activeValue === 'toggle' ? (
          <TogglePage />
        ) : activeValue === 'toggle-group' ? (
          <ToggleGroupPage />
        ) : activeValue === 'badge' ? (
          <BadgePage />
        ) : activeValue === 'chip' ? (
          <ChipPage />
        ) : activeValue === 'pill' ? (
          <PillPage />
        ) : activeValue === 'status-dot' ? (
          <StatusDotPage />
        ) : activeValue === 'marker' ? (
          <MarkerPage />
        ) : activeValue === 'icons' ? (
          <IconsPage />
        ) : activeValue === 'typography' ? (
          <TypographyPage />
        ) : activeValue === 'heading' ? (
          <HeadingPage />
        ) : activeValue === 'text' ? (
          <TextPage />
        ) : activeValue === 'label' ? (
          <LabelPage />
        ) : activeValue === 'description' ? (
          <DescriptionPage />
        ) : activeValue === 'separator-divider' ? (
          <SeparatorPage />
        ) : activeValue === 'kbd-keyboard-input' ? (
          <KbdPage />
        ) : activeValue === 'code-block' ? (
          <CodeBlockPage />
        ) : activeValue === 'snippet' ? (
          <SnippetPage />
        ) : activeValue === 'copy-button' ? (
          <CopyButtonPage />
        ) : activeValue === 'book' ? (
          <BookPage />
        ) : activeValue === 'note' ? (
          <NotePage />
        ) : activeValue === 'show-more' ? (
          <ShowMorePage />
        ) : activeValue === 'middle-truncate' ? (
          <MiddleTruncatePage />
        ) : activeValue === 'relative-time' ? (
          <RelativeTimePage />
        ) : activeValue === 'form' ? (
          <FormPage />
        ) : activeValue === 'form-field' ? (
          <FormFieldPage />
        ) : activeValue === 'input-text-field' ? (
          <InputPage />
        ) : activeValue === 'input-group' ? (
          <InputGroupPage />
        ) : activeValue === 'textarea' ? (
          <TextareaPage />
        ) : activeValue === 'number-field' ? (
          <NumberFieldPage />
        ) : activeValue === 'search-field' ? (
          <SearchFieldPage />
        ) : activeValue === 'checkbox' ? (
          <CheckboxPage />
        ) : activeValue === 'radio-group' ? (
          <RadioGroupPage />
        ) : activeValue === 'switch' ? (
          <SwitchPage />
        ) : activeValue === 'select' ? (
          <SelectPage />
        ) : activeValue === 'native-select' ? (
          <NativeSelectPage />
        ) : activeValue === 'combobox' ? (
          <ComboboxPage />
        ) : activeValue === 'autocomplete' ? (
          <AutocompletePage />
        ) : activeValue === 'multi-select' ? (
          <MultiSelectPage />
        ) : activeValue === 'slider' ? (
          <SliderPage />
        ) : activeValue === 'rating' ? (
          <RatingPage />
        ) : activeValue === 'choicebox' ? (
          <ChoiceboxPage />
        ) : activeValue === 'input-otp' ? (
          <InputOTPPage />
        ) : activeValue === 'calendar' ? (
          <CalendarPage />
        ) : activeValue === 'date-picker' ? (
          <DatePickerPage />
        ) : activeValue === 'date-range-picker' ? (
          <DateRangePickerPage />
        ) : activeValue === 'time-picker' ? (
          <TimePickerPage />
        ) : activeValue === 'date-time-picker' ? (
          <DateTimePickerPage />
        ) : activeValue === 'file-upload' ? (
          <FileUploadPage />
        ) : activeValue === 'attachment' ? (
          <AttachmentPage />
        ) : activeValue === 'sidebar' ? (
          <SidebarPage />
        ) : activeValue === 'app-bar-header' ? (
          <AppBarPage />
        ) : activeValue === 'navigation-menu' ? (
          <NavigationMenuPage />
        ) : activeValue === 'breadcrumbs' ? (
          <BreadcrumbsPage />
        ) : activeValue === 'tabs' ? (
          <TabsPage />
        ) : activeValue === 'pagination' ? (
          <PaginationPage />
        ) : activeValue === 'stepper' ? (
          <StepperPage />
        ) : activeValue === 'bottom-navigation' ? (
          <BottomNavigationPage />
        ) : activeValue === 'menu' ? (
          <MenuPage />
        ) : activeValue === 'menubar' ? (
          <MenubarPage />
        ) : activeValue === 'context-menu' ? (
          <ContextMenuPage />
        ) : activeValue === 'command-menu-palette' ? (
          <CommandMenuPage />
        ) : activeValue === 'tree-view' ? (
          <TreeViewPage />
        ) : activeValue === 'speed-dial' ? (
          <SpeedDialPage />
        ) : activeValue === 'dialog-modal' ? (
          <DialogPage />
        ) : activeValue === 'alert-dialog' ? (
          <AlertDialogPage />
        ) : activeValue === 'drawer' ? (
          <DrawerPage />
        ) : activeValue === 'sheet' ? (
          <SheetPage />
        ) : activeValue === 'popover' ? (
          <PopoverPage />
        ) : activeValue === 'tooltip' ? (
          <TooltipPage />
        ) : activeValue === 'hover-card' ? (
          <HoverCardPage />
        ) : activeValue === 'context-card' ? (
          <ContextCardPage />
        ) : activeValue === 'backdrop' ? (
          <BackdropPage />
        ) : activeValue === 'alert' ? (
          <AlertPage />
        ) : activeValue === 'banner' ? (
          <BannerPage />
        ) : activeValue === 'toast-snackbar' ? (
          <ToastPage />
        ) : activeValue === 'progress' ? (
          <ProgressPage />
        ) : activeValue === 'circular-progress' ? (
          <CircularProgressPage />
        ) : activeValue === 'gauge-meter' ? (
          <GaugeMeterPage />
        ) : activeValue === 'loader' ? (
          <LoaderPage />
        ) : activeValue === 'loading-dots' ? (
          <LoadingDotsPage />
        ) : activeValue === 'skeleton' ? (
          <SkeletonPage />
        ) : activeValue === 'empty-state' ? (
          <EmptyStatePage />
        ) : activeValue === 'empty-field' ? (
          <EmptyFieldPage />
        ) : activeValue === 'error-state' ? (
          <ErrorStatePage />
        ) : activeValue === 'feedback' ? (
          <FeedbackPage />
        ) : activeValue === 'message' ? (
          <MessagePage />
        ) : activeValue === 'bubble' ? (
          <BubblePage />
        ) : activeValue === 'trace' ? (
          <TracePage />
        ) : activeValue === 'questionnaire' ? (
          <QuestionnairePage />
        ) : activeValue === 'avatar' ? (
          <AvatarPage />
        ) : activeValue === 'card' ? (
          <CardPage />
        ) : activeValue === 'item' ? (
          <ItemPage />
        ) : activeValue === 'list' ? (
          <ListPage />
        ) : activeValue === 'table-data-table' ? (
          <TablePage />
        ) : activeValue === 'data-grid' ? (
          <DataGridPage />
        ) : activeValue === 'chart' ? (
          <ChartPage />
        ) : activeValue === 'timeline' ? (
          <TimelinePage />
        ) : activeValue === 'accordion' ? (
          <AccordionPage />
        ) : activeValue === 'collapsible' ? (
          <CollapsiblePage />
        ) : activeValue === 'carousel' ? (
          <CarouselPage />
        ) : activeValue === 'scroller-scroll-area' ? (
          <ScrollerPage />
        ) : activeValue === 'resizable-panels' ? (
          <ResizablePanelsPage />
        ) : activeValue === 'aspect-ratio' ? (
          <AspectRatioPage />
        ) : activeValue === 'image-list' ? (
          <ImageListPage />
        ) : activeValue === 'image' ? (
          <ImagePage />
        ) : activeValue === 'browser-preview' ? (
          <BrowserPreviewPage />
        ) : activeValue === 'phone-preview' ? (
          <PhonePreviewPage />
        ) : activeValue === 'project-banner' ? (
          <ProjectBannerPage />
        ) : activeValue === 'entity' ? (
          <EntityPage />
        ) : activeValue === 'material' ? (
          <MaterialPage />
        ) : activeValue === 'box' ? (
          <BoxPage />
        ) : activeValue === 'container' ? (
          <ContainerPage />
        ) : activeValue === 'grid' ? (
          <GridPage />
        ) : activeValue === 'stack' ? (
          <StackPage />
        ) : activeValue === 'masonry' ? (
          <MasonryPage />
        ) : activeValue === 'stat-card' ? (
          <StatCardPage />
        ) : activeValue === 'app-shell' ? (
          <AppShellPage />
        ) : activeValue === 'destructive-action-modal' ? (
          <DestructiveActionModalPage />
        ) : activeValue === 'theme-switcher' ? (
          <ThemeSwitcherPage mode={themeMode} resolvedTheme={theme} onModeChange={setThemeMode} />
        ) : (
          <p className="not-built">Not built yet.</p>
        )}
      </main>
    </div>
  );
}
