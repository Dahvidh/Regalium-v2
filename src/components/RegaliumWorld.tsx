import { ArrowUpRight, Gamepad2, Hammer, Network, Sparkles } from 'lucide-react';

const experiences = [
  {
    id: 'arena',
    number: '01',
    name: 'Regalium Arena',
    category: 'ACTION PLATFORMER',
    status: 'PLAY NOW',
    description: 'Enter the trial. Master the levels. Prove your skill in the first playable experience from the Regalium universe.',
    href: 'https://combatgame.vercel.app',
    icon: Gamepad2,
    art: 'world-game-arena',
    available: true,
  },
  {
    id: 'forge',
    number: '02',
    name: 'The Forge',
    category: 'CREATE · CRAFT · PROGRESS',
    status: 'IN DEVELOPMENT',
    description: 'A future realm for crafting, progression and the tools that let players shape their own journey.',
    href: '#',
    icon: Hammer,
    art: 'world-game-forge',
    available: false,
  },
  {
    id: 'nexus',
    number: '03',
    name: 'The Nexus',
    category: 'COMMUNITY · DISCOVERY',
    status: 'COMING LATER',
    description: 'The meeting point of the Regalium universe: discover experiences, find your people and explore what comes next.',
    href: '#',
    icon: Network,
    art: 'world-game-nexus',
    available: false,
  },
];

export default function RegaliumWorld() {
  return (
    <section id="games" className="regalium-world-section">
      <div className="regalium-world-inner">
        <div className="world-overline">
          <span><Sparkles size={13}/> THE REGALIUM UNIVERSE</span>
          <span>EXPLORE · PLAY · BUILD</span>
        </div>
        <div className="world-intro">
          <div>
            <p className="world-kicker">A UNIVERSE OF EXPERIENCES</p>
            <h2>Choose your<br/><em>next adventure.</em></h2>
          </div>
          <p className="world-intro-copy">Regalium is more than a token. It is a growing game universe where every realm has its own challenges, stories and ways to take part. Start with the Arena and follow the world as it expands.</p>
        </div>
        <div className="world-game-grid">
          {experiences.map((item) => {
            const Icon = item.icon;
            const card = (
              <>
                <div className="world-game-art">
                  <div className="world-game-art-shade"/>
                  <span className="world-game-number">{item.number} / REALM</span>
                  <span className={item.available ? 'world-game-status available' : 'world-game-status'}>{item.status}</span>
                  <span className="world-game-glyph"><Icon size={24}/></span>
                  <span className="world-game-art-title">{item.name}</span>
                </div>
                <div className="world-game-copy">
                  <span>{item.category}</span>
                  <p>{item.description}</p>
                  <b>{item.available ? 'ENTER EXPERIENCE' : 'FOLLOW DEVELOPMENT'} <ArrowUpRight size={16}/></b>
                </div>
              </>
            );
            return item.available ? (
              <a key={item.id} className={`world-game-card ${item.art}`} href={item.href} target="_blank" rel="noreferrer">{card}</a>
            ) : (
              <article key={item.id} className={`world-game-card ${item.art} is-planned`}>{card}</article>
            );
          })}
        </div>
        <div className="world-disclaimer">The Arena is an available play experience. The Forge and Nexus are planned experiences and are not currently playable. RGLM reward integration is not implied to be live in any game unless separately announced.</div>
      </div>
    </section>
  );
}
