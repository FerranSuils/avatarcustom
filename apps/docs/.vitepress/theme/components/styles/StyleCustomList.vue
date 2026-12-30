<script setup lang="ts">
// The full Suils catalog: 175 hand-authored, seed-composed styles served live
// by the HTTP API. Names are derived from the slug, with a few overrides.
const slugs = [
  'suils', 'anime', 'kawaii', 'minimal', 'furry',
  'pixel', 'robot', 'monster', 'alien', 'zombie', 'skeleton', 'emoji', 'clown',
  'ninja', 'pirate', 'wizard', 'vampire', 'astronaut', 'cyborg', 'superhero', 'doodle',
  'blobs', 'orbit', 'mosaic', 'aura',
  'viking', 'cowboy', 'samurai', 'steampunk', 'chef', 'punk', 'royal', 'ghost',
  'knight', 'witch', 'angel', 'devil', 'mermaid', 'genie', 'caveman', 'graduate',
  'mummy', 'pharaoh', 'medusa', 'scientist', 'detective', 'jester', 'werewolf', 'leprechaun',
  'sailor', 'gladiator', 'surfer', 'hippie', 'cyclops', 'dragon', 'snowman', 'gnome',
  'santa', 'elf', 'fairy', 'frankenstein', 'yeti', 'cyberpunk', 'doctor', 'pilot',
  'firefighter', 'police', 'artist', 'dj', 'biker', 'reaper', 'troll', 'mime', 'monk', 'scarecrow',
  'baker', 'farmer', 'lumberjack', 'miner', 'nurse', 'teacher', 'judge', 'programmer',
  'gamer', 'photographer', 'barista', 'bartender', 'fisher', 'gardener', 'florist', 'postman',
  'plumber', 'mechanic', 'referee', 'lifeguard', 'luchador', 'magician', 'ringmaster', 'rockstar',
  'rapper', 'cheerleader', 'drummer', 'ballerina', 'bard', 'boxer', 'racer', 'soccer',
  'basketball', 'skater', 'snowboarder', 'climber', 'cyclist', 'sumo', 'karate', 'scubadiver',
  'goblin', 'ogre', 'orc', 'dwarf', 'golem', 'slime', 'gremlin', 'phoenix', 'unicorn', 'griffin',
  'druid', 'zeus', 'poseidon', 'anubis', 'minotaur', 'sphinx', 'valkyrie', 'necromancer',
  'paladin', 'shaman', 'oracle', 'archer', 'alchemist', 'banshee',
  'cat', 'dog', 'panda', 'fox', 'penguin', 'owl', 'bear', 'lion', 'tiger', 'koala',
  'bunny', 'frog', 'monkey', 'sloth', 'hedgehog', 'raccoon', 'pig', 'duck',
  'jackolantern', 'gingerbread', 'cupid', 'nutcracker', 'plaguedoctor', 'gargoyle',
  'mecha', 'android', 'ufo', 'hologram', 'glitch', 'vaporwave',
  'timetraveler', 'wastelander', 'bountyhunter', 'spacepirate', 'mothman', 'swamp',
  'real',
] as const;

const nameOverrides: Record<string, string> = {
  dj: 'DJ',
  ufo: 'UFO',
  scubadiver: 'Scuba Diver',
  jackolantern: 'Jack-o-Lantern',
  plaguedoctor: 'Plague Doctor',
  timetraveler: 'Time Traveler',
  wastelander: 'Wastelander',
  bountyhunter: 'Bounty Hunter',
  spacepirate: 'Space Pirate',
  real: 'Real',
};

function displayName(slug: string): string {
  return nameOverrides[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1);
}

const previewSeeds = ['Felix', 'Aneka', 'Milo', 'Luna'] as const;

function previewUrl(slug: string, seed: string): string {
  return `https://avatars.suils.es/${slug}/svg?seed=${encodeURIComponent(seed)}&size=128`;
}
</script>

<template>
  <div class="style-list">
    <div class="style-list-hero">
      <h1><strong>{{ slugs.length }}</strong> avatar styles</h1>
      <p>
        Every Suils style, authored in-house and rendered on demand from the
        API. Pick one, pass any seed, and get a deterministic avatar as SVG,
        PNG, JPG, WebP, AVIF or JSON.
      </p>
    </div>

    <div class="style-list-grid">
      <div v-for="slug in slugs" :key="slug" class="style-card">
        <div class="style-card-avatars">
          <img
            v-for="seed in previewSeeds"
            :key="seed"
            :src="previewUrl(slug, seed)"
            :alt="`${displayName(slug)} — ${seed}`"
            width="64"
            height="64"
            loading="lazy"
          />
        </div>
        <div class="style-card-meta">
          <h3>{{ displayName(slug) }}</h3>
          <code>{{ slug }}</code>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.style-list {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px 80px;
}

.style-list-hero {
  text-align: center;
  padding: 72px 0 44px;
}

.style-list-hero h1 {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
}

.style-list-hero h1 strong {
  color: var(--vp-c-brand-3);
}

.style-list-hero p {
  max-width: 620px;
  margin: 14px auto 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.6;
}

.style-list-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 18px;
}

.style-card {
  border: 1.5px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 18px;
  transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
}

.style-card:hover {
  border-color: var(--vp-c-brand-2);
  transform: translateY(-3px);
  box-shadow: 0 0 14px var(--suils-glow-soft);
}

.style-card-avatars {
  display: flex;
  gap: 10px;
}

.style-card-avatars img {
  width: 62px;
  height: 62px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1.5px solid var(--vp-c-divider);
}

.style-card-meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 14px;
}

.style-card-meta h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  border: none;
  padding: 0;
}

.style-card-meta code {
  font-size: 12px;
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg);
  border-radius: 8px;
  padding: 2px 8px;
}

@media (max-width: 480px) {
  .style-list-grid {
    grid-template-columns: 1fr;
  }
}
</style>
