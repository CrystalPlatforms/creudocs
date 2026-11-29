/*
 * Landing CreuDocs — strona główna bez powłoki dokumentacji.
 * Wszystko budowane na komponentach z ../creu; shader hero dołącza się
 * dynamicznym importem (HeroShaderCanvas), żeby nie obciążał reszty bundle'a.
 */
import { lazy, Suspense, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Heading,
  IconButton,
  Link,
  Rating,
  StatCard,
  StatusDot,
  Switch,
  Text,
  Toggle,
  ToggleGroup,
} from '../creu';
import type { CreuResolvedTheme } from '../creu';
import {
  IconLayoutGrid,
  IconPackage,
  IconSunMoon,
  IconWand,
} from '@tabler/icons-react';
import { MoonIcon, SunIcon } from '../components/ThemeIcons';
import './landing.css';

// Jedyny dynamiczny import w landingu — paczka shaderów ląduje w osobnym chunku.
const HeroShaderCanvas = lazy(() => import('./HeroShaderCanvas'));

const repoUrl = 'https://github.com/CrystalPlatforms/creudocs';

const advantageIconProps = { size: 20, stroke: 1.6, 'aria-hidden': true } as const;

const deploys = [3, 5, 4, 6, 8, 7, 9, 12, 10, 13, 15, 14, 17, 16];

interface LandingPageProps {
  theme: CreuResolvedTheme;
  logoSrc: string;
  onToggleTheme: () => void;
}

export default function LandingPage({ theme, logoSrc, onToggleTheme }: LandingPageProps) {
  const [subscribed, setSubscribed] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Skip link bez zmiany hasha (hash jest routingiem) — przenosi fokus programowo.
  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    mainRef.current?.focus();
  };

  return (
    <div className="landing">
      <a className="landing-skip" href="#landing-main" onClick={skipToContent}>
        Skip to content
      </a>

      <header className="landing-header">
        <div className="landing-container landing-header__inner">
          <a className="landing-brand" href="#/" aria-label="CreuDocs home">
            <img src={logoSrc} alt="Creu" />
          </a>
          <nav className="landing-nav" aria-label="Site">
            <Link href="#/docs">Documentation</Link>
            <Link href={repoUrl} external>GitHub</Link>
            <IconButton
              size="sm"
              label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <SunIcon key="sun" /> : <MoonIcon key="moon" />}
            </IconButton>
          </nav>
        </div>
      </header>

      <main id="landing-main" ref={mainRef} tabIndex={-1} className="landing-main">
        {/* ------------------------------- Hero ------------------------------- */}
        <section className="landing-hero" aria-labelledby="landing-hero-title">
          <div className="landing-container landing-hero__grid">
            <div className="landing-hero__content">
              <h1 id="landing-hero-title" className="landing-hero__title">
                Creumorphism Design System
              </h1>
              <p className="landing-hero__desc">
                Creu is a React component library in a light neumorphic style: 126 components,
                dark and light themes built in, no runtime dependencies. Every component has a
                live demo in the docs.
              </p>
              <div className="landing-hero__actions">
                {/* Nawigacja, więc <a> w klasach przycisku Creu (creu-button) */}
                <a className="creu-button creu-button--accent creu-button--lg" href="#/docs">
                  Download
                </a>
                <a
                  className="creu-button creu-button--bordered creu-button--lg"
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Wizual: czysto dekoracyjny (aria-hidden), nie focusowalny — bez pułapki na klawiaturę */}
            <div className="landing-hero__visual" aria-hidden="true">
              <div className="landing-shader-disc">
                <Suspense fallback={<div className="landing-shader-fallback" />}>
                  <HeroShaderCanvas variant="disc" />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Pas shadera za treścią na mobile */}
          <div className="landing-shader-strip" aria-hidden="true">
            <Suspense fallback={null}>
              <HeroShaderCanvas variant="strip" />
            </Suspense>
            <div className="landing-shader-strip__fade" />
          </div>
        </section>

        {/* ---------------------------- Live showcase ---------------------------- */}
        <section className="landing-section" aria-labelledby="landing-showcase-title">
          <div className="landing-container">
            <Heading level={2} id="landing-showcase-title">Live showcase</Heading>
            <Text tone="muted" className="landing-section__lead">
              Every piece below is a real component from the library, running on this page.
            </Text>

            <div className="landing-showcase">
              <Card className="landing-showcase__main">
                <CardHeader
                  title="Weekly digest"
                  description="Build activity for your projects, summarized every Monday morning."
                  trailing={<Badge variant="accent" dot>Live</Badge>}
                />
                <CardBody>
                  <div className="landing-chip-row">
                    <Chip size="sm" defaultSelected>Releases</Chip>
                    <Chip size="sm" defaultSelected>Deploys</Chip>
                    <Chip size="sm">Incidents</Chip>
                  </div>
                  <Text tone="muted" size="sm">
                    Sections you follow move to the top of the digest.
                  </Text>
                  <ul className="landing-feed" aria-label="Recent build activity">
                    <li>
                      <StatusDot variant="accent" label="Succeeded" />
                      <span>web v1.4.2 deployed</span>
                      <Text tone="muted" size="xs">12 min ago</Text>
                    </li>
                    <li>
                      <StatusDot variant="accent" label="Succeeded" />
                      <span>api v2.0.1 deployed</span>
                      <Text tone="muted" size="xs">1 h ago</Text>
                    </li>
                    <li>
                      <StatusDot label="Queued" />
                      <span>docs v0.9.0 building</span>
                      <Text tone="muted" size="xs">just now</Text>
                    </li>
                  </ul>
                </CardBody>
                <CardFooter justify="between">
                  <AvatarGroup max={3} total={9} size="sm" label="9 people get this digest">
                    <Avatar name="Ava Stone" variant="accent" />
                    <Avatar name="Ben Ortiz" variant="accent" status="accent" statusLabel="Online" />
                    <Avatar name="Mia Chen" variant="accent" />
                    <Avatar name="Leo Marsh" variant="accent" />
                  </AvatarGroup>
                  <Button
                    size="sm"
                    variant={subscribed ? 'bordered' : 'accent'}
                    aria-pressed={subscribed}
                    onClick={() => setSubscribed((current) => !current)}
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </Button>
                </CardFooter>
              </Card>

              <div className="landing-showcase__side">
                <StatCard
                  label="Deploys this month"
                  value="128"
                  trend="up"
                  delta="+12%"
                  sparkline={deploys}
                  sparklineLabel="Deploys per day, rising over the last 30 days"
                  footer="Last 30 days"
                />
                <Card>
                  <CardBody className="landing-controls">
                    <ToggleGroup defaultValue="week" size="sm" aria-label="Digest range">
                      <Toggle value="day">Day</Toggle>
                      <Toggle value="week">Week</Toggle>
                      <Toggle value="month">Month</Toggle>
                    </ToggleGroup>
                    <Switch size="sm" defaultChecked>Email me when a build fails</Switch>
                    <Rating defaultValue={4} size="sm" aria-label="Rate the digest" />
                  </CardBody>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------- Advantages ----------------------------- */}
        <section className="landing-section" aria-labelledby="landing-why-title">
          <div className="landing-container">
            <Heading level={2} id="landing-why-title">Why Creu</Heading>
            <ul className="landing-advantages">
              <li className="landing-advantage">
                <span className="landing-advantage__icon" aria-hidden="true">
                  <IconLayoutGrid {...advantageIconProps} />
                </span>
                <h3>126 components</h3>
                <p>Each one has a docs page with a live demo, from Button to Data Grid.</p>
              </li>
              <li className="landing-advantage">
                <span className="landing-advantage__icon" aria-hidden="true">
                  <IconPackage {...advantageIconProps} />
                </span>
                <h3>No runtime dependencies</h3>
                <p>The library is plain React and CSS, so nothing extra ships with it.</p>
              </li>
              <li className="landing-advantage">
                <span className="landing-advantage__icon" aria-hidden="true">
                  <IconSunMoon {...advantageIconProps} />
                </span>
                <h3>Dark and light themes</h3>
                <p>Both live in the tokens. One attribute on the root element switches the whole system.</p>
              </li>
              <li className="landing-advantage">
                <span className="landing-advantage__icon" aria-hidden="true">
                  <IconWand {...advantageIconProps} />
                </span>
                <h3>Creumorphism</h3>
                <p>A light neumorphic language: soft surfaces, states that press in, a single green accent.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* ------------------------------- Tiles ------------------------------- */}
        <section className="landing-section" aria-labelledby="landing-catalog-title">
          <div className="landing-container">
            <Heading level={2} id="landing-catalog-title">From the catalog</Heading>
            <ul className="landing-tiles">
              <li>
                <a className="landing-tile" href="#/components/button">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock landing-mock-button">Button</span>
                  </span>
                  <span className="landing-tile__name">Button</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/switch">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock-switch"><span className="landing-mock-switch__knob" /></span>
                  </span>
                  <span className="landing-tile__name">Switch</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/chart">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <svg className="landing-mock-spark" viewBox="0 0 96 36" width="96" height="36">
                      <polyline points="2,30 14,26 26,27 38,20 50,22 62,14 74,16 86,8 94,10" />
                    </svg>
                  </span>
                  <span className="landing-tile__name">Chart</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/avatar">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock-avatars">
                      <span>AS</span><span>BO</span><span>MC</span>
                    </span>
                  </span>
                  <span className="landing-tile__name">Avatar</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/slider">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock-slider">
                      <span className="landing-mock-slider__fill" />
                      <span className="landing-mock-slider__knob" />
                    </span>
                  </span>
                  <span className="landing-tile__name">Slider</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/checkbox">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <svg className="landing-mock-check" viewBox="0 0 36 36" width="36" height="36">
                      <path d="M11 18.5l5 5 9-11" />
                    </svg>
                  </span>
                  <span className="landing-tile__name">Checkbox</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/progress">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock-progress"><span /></span>
                  </span>
                  <span className="landing-tile__name">Progress</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/input-text-field">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock-input">Email</span>
                  </span>
                  <span className="landing-tile__name">Input</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/badge">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <span className="landing-mock landing-mock-badge"><span />Stable</span>
                  </span>
                  <span className="landing-tile__name">Badge</span>
                </a>
              </li>
              <li>
                <a className="landing-tile" href="#/components/rating">
                  <span className="landing-tile__preview" aria-hidden="true">
                    <svg className="landing-mock-stars" viewBox="0 0 124 24" width="124" height="24">
                      <path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 16.8 6.2 19.8l1.1-6.4L2.6 8.8l6.5-.9z" />
                      <path d="M37 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L37 16.8l-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" />
                      <path d="M62 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L62 16.8l-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" />
                      <path d="M87 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L87 16.8l-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" />
                      <path className="landing-mock-stars__empty" d="M112 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" />
                    </svg>
                  </span>
                  <span className="landing-tile__name">Rating</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* ------------------------------- Footer ------------------------------- */}
      <footer className="landing-footer">
        <div className="landing-container">
          <nav className="landing-footer__nav" aria-label="Footer">
            <Link href="#/docs">Documentation</Link>
            <Link href={repoUrl} external>GitHub</Link>
            <Link href={repoUrl} external>License</Link>
            {/* Placeholder do czasu decyzji o polityce prywatności */}
            <Link href="#">Privacy</Link>
          </nav>
          <Text size="sm" tone="muted" className="landing-footer__note">
            Creu components come from the open-source repository{' '}
            <Link href={repoUrl} external>CrystalPlatforms/creudocs</Link>. © Crystal Platforms.
          </Text>
        </div>
      </footer>
    </div>
  );
}
