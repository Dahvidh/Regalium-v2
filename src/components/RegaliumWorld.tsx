import { useState } from 'react';
import { ArrowUpRight, Gamepad2, Hammer, Network, Sparkles } from 'lucide-react';

const experiences = [
  {
    id: 'arena',
    number: '01',
    name: 'Regalium Arena',
    category: 'ACTION PLATFORMER',
    status: 'PLAY EXPERIENCE',
    title: 'Prove your place in the Arena.',
    description: 'A skill-first game experience in the Regalium universe. Gameplay comes first; blockchain reward integration will be introduced only when it is ready.',
    action: 'Enter the Arena',
    href: 'https://combatgame.vercel.app',
    icon: Gamepad2,
    art: 'arena-art',
    live: true,
  },
  {
    id: 'forge',
    number: '02',
    name: 'The Forge',
    category: 'CREATION & CRAFT',
    status: 'IN DEVELOPMENT',
    title: 'Shape what comes next.',
    description: 'A planned realm for creation, progression and player-made experiences. Details will be published as the experience takes shape.',
    action: 'Explore the vision',
    href: '#arena',
    icon: Hammer,
    art: 'forge-art',
    live: false,
  },
  {
    id: 'nexus',
    number: '03',
    name: 'The Nexus',
    category: 'COMMUNITY & DISCOVERY',
    status: 'PLANNED REALM',
    title: 'A universe connected by players.',
    description: 'A planned home for discovery and community experiences across the wider Regalium ecosystem.',
    action: 'Discover the realm',
    href: '#arena',
    icon: Network,
    art: 'nexus-art',
    live: false,
  },
];

export default function RegaliumWorld() {
  const [active, setActive] = useState('arena');
  const selected = experiences.find((item) => item.id === active) ?? experiences[0];
  const SelectedIcon = selected.icon;

  return (
    <section id="games" className="regalium-world-section">
      <div className="regalium-world-inner">
        <div className="world-overline"><span><Sparkles size={13}/> THE REALM OF REGALIUM</span><span>DISCOVER / PLAY / PROGRESS</span></div>
        <div className="world-intro">
          <div>
            <p className="world-kicker">THE WORLD IS YOURS TO EXPLORE</p>
            <h2>More than a token.<br/><em>A world in motion.</em></h2>
          </div>
          <p className="world-intro-copy">Regalium is being built as a connected GameFi universe. Explore the experiences taking shape, discover the vision behind each realm, and follow the journey as it grows.</p>
        </div>

        <div className="world-feature">
          <div className={`world-artwork ${selected.art}`} aria-hidden="true">
            <div className="world-art-grid"/>
            <div className="world-art-sun"/>
            <div className="world-art-rune">R</div>
            <div className="world-art-orbit orbit-a"/>
            <div className="world-art-orbit orbit-b"/>
            <div className="world-art-horizon"/>
            <div className="world-art-caption"><span>REGALIUM / REALM {selected.number}</span><b>{selected.name.toUpperCase()}</b></div>
          </div>
          <div id="world-feature-panel" className="world-feature-panel" role="tabpanel">
            <div className="world-feature-top"><span>FEATURED EXPERIENCE</span><span className={selected.live ? 'world-status is-live' : 'world-status'}>{selected.status}</span></div>
            <div className="world-feature-icon"><SelectedIcon size={19}/><span>{selected.category}</span></div>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <a href={selected.href} target={selected.live ? '_blank' : undefined} rel={selected.live ? 'noreferrer' : undefined} className="world-action">{selected.action}<ArrowUpRight size={17}/></a>
            <div className="world-feature-foot"><span>RGLM ECOSYSTEM</span><span>{selected.number} / 03</span></div>
          </div>
        </div>

        <div className="world-experience-list" role="tablist" aria-label="Regalium realms">
          {experiences.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return <button key={item.id} type="button" role="tab" aria-selected={isActive} aria-controls="world-feature-panel" onClick={() => setActive(item.id)} className={`world-experience-tab ${isActive ? 'active' : ''}`}>
              <span className="world-tab-number">{item.number}</span><span className="world-tab-icon"><Icon size={18}/></span><span className="world-tab-copy"><b>{item.name}</b><small>{item.category}</small></span><span className="world-tab-state">{item.live ? 'EXPERIENCE' : 'COMING INTO VIEW'}</span><ArrowUpRight className="world-tab-arrow" size={16}/>
            </button>;
          })}
        </div>
        <div className="world-disclaimer">Experiences and timelines are subject to development. Planned realms are not represented as currently playable features.</div>
      </div>
    </section>
  );
}
