import { Avatar, Badge, Button, Image, ProjectBanner } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconExternalLink, IconSettings, IconStar, IconUsers } from '@tabler/icons-react';
import { gradientPhoto, portrait } from './demo-media';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 20 } as const;
const cover = gradientPhoto('#1e3a8a', '#f472b6', 1200, 400);

const projectBannerCode = `import { Button, ProjectBanner } from '@crystalplatforms/creu';

<ProjectBanner
  title="Atlas Field Notes"
  description="A shared research space for the spring expeditions."
  meta={<span>14 members · Updated 2 hours ago</span>}
  actions={
    <>
      <Button size="sm">Star</Button>
      <Button size="sm" variant="accent">Open project</Button>
    </>
  }
/>`;

export default function ProjectBannerPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Project Banner</h1>
      </header>

      <section className="docs-section">
        <h2>Neutral</h2>
        <div className="docs-canvas" style={column}>
          <ProjectBanner
            leading={<Avatar size="xl" name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" />}
            title="Atlas Field Notes"
            description="A shared research space for the spring expeditions: routes, sketches, equipment lists and observations collected on the road."
            meta={
              <>
                <Badge variant="accent" dot>Active</Badge>
                <span>Updated 2 hours ago</span>
                <span>·</span>
                <span>14 members</span>
              </>
            }
            actions={
              <>
                <Button size="sm">
                  <IconStar {...iconProps} /> Star
                </Button>
                <Button size="sm" variant="accent">
                  <IconExternalLink {...iconProps} /> Open project
                </Button>
              </>
            }
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Accent tone</h2>
        <div className="docs-canvas" style={column}>
          <ProjectBanner
            tone="accent"
            leading={<Avatar size="xl" variant="accent" name="Creu Design System" shape="rounded" />}
            title="Creu Design System"
            description="Components, tokens and patterns for every Creu product."
            meta={
              <>
                <span>v2.4</span>
                <span>·</span>
                <span>Internal</span>
              </>
            }
            actions={
              <Button size="sm" variant="accent">
                <IconSettings {...iconProps} /> Settings
              </Button>
            }
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Image cover</h2>
        <div className="docs-canvas" style={column}>
          <ProjectBanner
            cover={<Image src={cover} alt="" height="100%" radius="none" />}
            leading={<Avatar size="xl" shape="square" name="Northwind" />}
            title="Northwind Traders"
            description="Wholesale operations across four regions."
            meta={<span>132 orders this week</span>}
            actions={
              <>
                <Button size="sm">
                  <IconUsers {...iconProps} /> Team
                </Button>
                <Button size="sm" variant="accent">Dashboard</Button>
              </>
            }
          />
        </div>
        <p className="docs-note">The cover is decorative here, so its alt is empty.</p>
      </section>

      <section className="docs-section">
        <h2>Without leading</h2>
        <div className="docs-canvas" style={column}>
          <ProjectBanner
            title="Research backlog"
            description="Short description only."
            coverHeight={96}
            actions={<Button size="sm" variant="accent">Plan sprint</Button>}
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Narrow</h2>
        <div className="docs-canvas">
          <div style={{ width: 340, maxWidth: '100%' }}>
            <ProjectBanner
              title="Mobile app refresh"
              description="Q4 initiative across iOS and Android."
              actions={
                <>
                  <Button size="sm">Share</Button>
                  <Button size="sm" variant="accent">Open</Button>
                </>
              }
            />
          </div>
        </div>
        <p className="docs-note">Actions wrap under the text when there is no room beside it.</p>
      </section>
      <DocsCodeBlock code={projectBannerCode} />
    </article>
  );
}
