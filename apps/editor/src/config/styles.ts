/**
 * Suils avatar styles for the editor.
 *
 * Every style is an API-only Suils style: it has no bundled definition and no
 * per-component option schema, so it is rendered as an <img> pointing at the
 * Suils HTTP API ({@link API_BASE}). Driven purely by a seed (+ optional size
 * and background colour).
 */

/** Base URL of the Suils avatar HTTP API. */
export const API_BASE = 'https://avatars.suils.es';

/** Every Suils style slug, in catalog order. */
export const CUSTOM_STYLES = [
  'suils', 'anime', 'kawaii', 'minimal', 'furry',
  'pixel', 'robot', 'monster', 'alien', 'zombie', 'skeleton', 'emoji', 'clown',
  'ninja', 'pirate', 'wizard', 'vampire', 'astronaut', 'cyborg', 'superhero', 'doodle',
  'blobs', 'orbit', 'mosaic', 'aura',
  // characters & costumes
  'viking', 'cowboy', 'samurai', 'steampunk', 'chef', 'punk', 'royal', 'ghost',
  'knight', 'witch', 'angel', 'devil', 'mermaid', 'genie', 'caveman', 'graduate',
  'mummy', 'pharaoh', 'medusa', 'scientist', 'detective', 'jester', 'werewolf', 'leprechaun',
  'sailor', 'gladiator', 'surfer', 'hippie', 'cyclops', 'dragon', 'snowman', 'gnome',
  'santa', 'elf', 'fairy', 'frankenstein', 'yeti', 'cyberpunk', 'doctor', 'pilot',
  'firefighter', 'police', 'artist', 'dj', 'biker', 'reaper', 'troll', 'mime', 'monk', 'scarecrow',
  // professions & sports
  'baker', 'farmer', 'lumberjack', 'miner', 'nurse', 'teacher', 'judge', 'programmer',
  'gamer', 'photographer', 'barista', 'bartender', 'fisher', 'gardener', 'florist', 'postman',
  'plumber', 'mechanic', 'referee', 'lifeguard', 'luchador', 'magician', 'ringmaster', 'rockstar',
  'rapper', 'cheerleader', 'drummer', 'ballerina', 'bard', 'boxer', 'racer', 'soccer',
  'basketball', 'skater', 'snowboarder', 'climber', 'cyclist', 'sumo', 'karate', 'scubadiver',
  // fantasy & mythology
  'goblin', 'ogre', 'orc', 'dwarf', 'golem', 'slime', 'gremlin', 'phoenix', 'unicorn', 'griffin',
  'druid', 'zeus', 'poseidon', 'anubis', 'minotaur', 'sphinx', 'valkyrie', 'necromancer',
  'paladin', 'shaman', 'oracle', 'archer', 'alchemist', 'banshee',
  // animals
  'cat', 'dog', 'panda', 'fox', 'penguin', 'owl', 'bear', 'lion', 'tiger', 'koala',
  'bunny', 'frog', 'monkey', 'sloth', 'hedgehog', 'raccoon', 'pig', 'duck',
  // seasonal, sci-fi & cryptids
  'jackolantern', 'gingerbread', 'cupid', 'nutcracker', 'plaguedoctor', 'gargoyle',
  'mecha', 'android', 'ufo', 'hologram', 'glitch', 'vaporwave',
  'timetraveler', 'wastelander', 'bountyhunter', 'spacepirate', 'mothman', 'swamp',
  // photorealistic (infinite-seed studio DNI portraits + canonical catalog)
  'real',
] as const;

export type CustomStyleName = (typeof CUSTOM_STYLES)[number];

/** Returns true when the given style name is a known Suils style. */
export function isCustomStyle(styleName: string): boolean {
  return (CUSTOM_STYLES as readonly string[]).includes(styleName);
}
