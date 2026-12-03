import { useEffect, useState } from 'react'
import {
  CursedInput,
  EmptyCrypt,
  FogModal,
  Ghost,
  GhostButton,
  HauntedBadge,
  HauntedCard,
  SpiritMeter,
  TombstoneTable,
} from '../kit'
import QuestLogApp from '../apps/quest-log/QuestLogApp'
import CryptShopApp from '../apps/crypt-shop/CryptShopApp'

type Route = 'home' | 'quest-log' | 'crypt-shop'

function routeFromHash(): Route {
  const h = window.location.hash
  if (h.startsWith('#/quest-log')) return 'quest-log'
  if (h.startsWith('#/crypt-shop')) return 'crypt-shop'
  return 'home'
}

function TopBar() {
  return (
    <header className="topbar">
      <a className="topbar__brand" href="#/">
        <Ghost tone="green" size={34} label="Crypt Kit logo" />
        Crypt<span>Kit</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#/">The Kit</a>
        <a href="#/quest-log">Quest Log</a>
        <a href="#/crypt-shop">Crypt Shop</a>
        <a href="https://github.com/defvychristian/crypt-kit">GitHub</a>
      </nav>
    </header>
  )
}

/** Live gallery of every kit component — the kit demonstrates itself. */
function KitGallery() {
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <div className="kit-grid">
      <HauntedCard title="GhostButton" sub="One button, three variants.">
        <div className="kit-demo-row">
          <GhostButton variant="primary">Summon</GhostButton>
          <GhostButton variant="ghost">Haunt</GhostButton>
          <GhostButton variant="danger">Banish</GhostButton>
        </div>
        <p className="kit-demo-note">
          <code>&lt;GhostButton variant="primary" | "ghost" | "danger" /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="HauntedBadge" sub="Status, written as text — never colour-only.">
        <div className="kit-demo-row">
          <HauntedBadge tone="cursed">Cursed</HauntedBadge>
          <HauntedBadge tone="banished">Banished</HauntedBadge>
          <HauntedBadge tone="stock">In stock</HauntedBadge>
          <HauntedBadge tone="low">Only 3 left</HauntedBadge>
          <HauntedBadge tone="soldout">Sold out</HauntedBadge>
        </div>
        <p className="kit-demo-note">
          <code>&lt;HauntedBadge tone="cursed" | "banished" | "stock" | "low" | "soldout" /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="SpiritMeter" sub="One progress bar, two jobs: quest progress and free shipping.">
        <SpiritMeter value={65} label="Banishing progress" text="13 of 20 banished" />
        <p className="kit-demo-note">
          <code>&lt;SpiritMeter value={65} label="…" text="…" /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="CursedInput" sub="Labelled input and select, same look everywhere.">
        <div className="kit-demo-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <CursedInput label="Ghost name" placeholder="e.g. Sir Reginald" defaultValue="" />
        </div>
        <p className="kit-demo-note">
          <code>&lt;CursedInput label="…" /&gt; · &lt;CursedSelect label="…" /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="TombstoneTable" sub="A table styled as tombstones. Generic headers + rows.">
        <TombstoneTable
          headers={['Relic', 'Price']}
          rows={[
            ['Bottled Fog', '$12.00'],
            ['Cursed Candle', '$18.00'],
          ]}
          total={['Total', '$30.00']}
        />
        <p className="kit-demo-note">
          <code>&lt;TombstoneTable headers rows total /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="Ghost" sub="Pure inline SVG — no AI images, no external assets.">
        <div className="kit-demo-row">
          <Ghost tone="white" size={44} label="White ghost" />
          <Ghost tone="pink" size={44} label="Pink ghost" />
          <Ghost tone="amber" size={44} label="Amber ghost" />
          <Ghost tone="blue" size={44} label="Blue ghost" />
          <Ghost tone="green" size={44} label="Green ghost" float />
        </div>
        <p className="kit-demo-note">
          <code>&lt;Ghost tone="white" | "pink" | "amber" | "blue" | "green" /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="FogModal" sub="Fog overlay. Closes on backdrop, Escape, or its buttons.">
        <GhostButton variant="ghost" onClick={() => setModalOpen(true)}>
          Open the fog
        </GhostButton>
        <p className="kit-demo-note">
          <code>&lt;FogModal open onClose title actions /&gt;</code>
        </p>
      </HauntedCard>

      <HauntedCard title="EmptyCrypt" sub="The empty state — a floating ghost, a title, one action.">
        <EmptyCrypt title="Nothing haunts here" message="This is what the kit shows when a list is empty." />
        <p className="kit-demo-note">
          <code>&lt;EmptyCrypt title message action /&gt;</code>
        </p>
      </HauntedCard>

      <FogModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="The fog rolls in"
        actions={
          <GhostButton variant="primary" onClick={() => setModalOpen(false)}>
            Step out of the fog
          </GhostButton>
        }
      >
        <p>This is FogModal — the same dialog the Quest Log uses to confirm a burial and the Crypt Shop uses for checkout.</p>
      </FogModal>
    </div>
  )
}

function Landing() {
  return (
    <>
      <section className="hero">
        <h1>
          One haunted UI kit. <em>Two working apps.</em>
        </h1>
        <p>
          Crypt Kit is a reusable haunted design system — tokens, buttons, cards,
          modals, tables and ghosts — with two real apps built on it: a quest log
          that banishes your chores, and a shop that sells the supernatural.
        </p>
        <div className="hero__cta">
          <GhostButton variant="primary" onClick={() => (window.location.hash = '#/quest-log')}>
            Open Quest Log
          </GhostButton>
          <GhostButton variant="ghost" onClick={() => (window.location.hash = '#/crypt-shop')}>
            Open Crypt Shop
          </GhostButton>
        </div>
        <p className="hero__meta">
          No login · No backend · No API key · Everything runs in your browser
        </p>
      </section>

      <section className="section" id="kit">
        <h2>The Kit</h2>
        <p>
          Nine components, one theme. Every component below is live — the same code
          both apps import. Change a token once, and both apps change with it.
        </p>
        <KitGallery />
      </section>

      <section className="section" id="apps">
        <h2>Two apps, one kit</h2>
        <p>
          Same tokens, same components, completely different jobs. That is the whole
          point of a skeleton: the kit does the haunting, the app does the work.
        </p>
        <div className="apps-grid">
          <HauntedCard
            title="Quest Log"
            sub="A haunted task manager. Chores are quests; finishing one banishes its ghost."
            footer={
              <GhostButton variant="primary" onClick={() => (window.location.hash = '#/quest-log')}>
                Open Quest Log
              </GhostButton>
            }
          >
            <div className="app-card__stats">
              <HauntedBadge tone="info">9 kit components</HauntedBadge>
              <HauntedBadge tone="cursed">localStorage</HauntedBadge>
              <HauntedBadge tone="banished">4 seeded quests</HauntedBadge>
            </div>
            <p style={{ margin: 0, color: 'var(--crypt-muted)' }}>
              Summon quests with a difficulty, banish them when done, bury the ones that
              refuse to die. Progress is a SpiritMeter; deletion asks FogModal first.
            </p>
          </HauntedCard>

          <HauntedCard
            title="Crypt Shop"
            sub="A haunted store. Potions, relics and pantry goods — with a cart that works."
            footer={
              <GhostButton variant="primary" onClick={() => (window.location.hash = '#/crypt-shop')}>
                Open Crypt Shop
              </GhostButton>
            }
          >
            <div className="app-card__stats">
              <HauntedBadge tone="info">9 kit components</HauntedBadge>
              <HauntedBadge tone="stock">8 products</HauntedBadge>
              <HauntedBadge tone="low">Free shipping $50+</HauntedBadge>
            </div>
            <p style={{ margin: 0, color: 'var(--crypt-muted)' }}>
              Filter by category, fill your coffin, watch the free-shipping meter climb,
              and summon your order through FogModal checkout. Stock limits are enforced.
            </p>
          </HauntedCard>
        </div>
      </section>

      <section className="section" id="structure">
        <h2>How it is put together</h2>
        <p>
          The kit lives in <code>kit/</code>. Each app lives in its own folder under{' '}
          <code>apps/</code> and imports only from the kit. No app copies kit styles.
        </p>
        <pre className="tree">
{`crypt-kit/
├── kit/                  ← the reusable template
│   ├── tokens.ts         ← colours, radii, shadows
│   ├── kit.css           ← all kit styles
│   ├── index.ts          ← public exports (the only import surface)
│   └── components/       ← GhostButton, HauntedCard, FogModal, …
├── apps/
│   ├── quest-log/        ← App 1: haunted task manager
│   └── crypt-shop/       ← App 2: haunted shop
└── src/                  ← landing page + hash router`}
        </pre>
      </section>

      <footer className="footer">
        Crypt Kit — Kiroween 2026, Skeleton Crew. Built with a spec-first Kiro
        workflow: requirements → design → tasks, all in <code>.kiro/</code>.{' '}
        <a href="https://github.com/defvychristian/crypt-kit">github.com/defvychristian/crypt-kit</a>
      </footer>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash)

  useEffect(() => {
    const onHash = () => {
      setRoute(routeFromHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <div className="shell">
      <TopBar />
      {route === 'home' ? (
        <Landing />
      ) : (
        <>
          <div className="app-page">
            <a className="app-back" href="#/">
              ← Back to the Crypt
            </a>
          </div>
          {route === 'quest-log' ? <QuestLogApp /> : <CryptShopApp />}
          <footer className="footer">
            Crypt Kit — Kiroween 2026, Skeleton Crew.{' '}
            <a href="https://github.com/defvychristian/crypt-kit">github.com/defvychristian/crypt-kit</a>
          </footer>
        </>
      )}
    </div>
  )
}
