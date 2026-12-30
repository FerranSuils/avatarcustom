/*!
 * Registry of the Suils seed-composed styles (hand-authored SVG parts).
 * Each module exports render(seed, options) and traits(seed). Add a style by
 * dropping a new module here and importing it below (also add its name to the
 * editor's CUSTOM_STYLES and the docs StyleCustomList).
 */
import * as suils from './suils.js';
import * as anime from './anime.js';
import * as kawaii from './kawaii.js';
import * as minimal from './minimal.js';
import * as furry from './furry.js';
// faces
import * as pixel from './pixel.js';
import * as robot from './robot.js';
import * as monster from './monster.js';
import * as alien from './alien.js';
import * as zombie from './zombie.js';
import * as skeleton from './skeleton.js';
import * as emoji from './emoji.js';
import * as clown from './clown.js';
import * as ninja from './ninja.js';
import * as pirate from './pirate.js';
import * as wizard from './wizard.js';
import * as vampire from './vampire.js';
import * as astronaut from './astronaut.js';
import * as cyborg from './cyborg.js';
import * as superhero from './superhero.js';
import * as doodle from './doodle.js';
// abstract / pattern
import * as blobs from './blobs.js';
import * as orbit from './orbit.js';
import * as mosaic from './mosaic.js';
import * as aura from './aura.js';
// warriors, historical & fantasy characters
import * as viking from './viking.js';
import * as cowboy from './cowboy.js';
import * as samurai from './samurai.js';
import * as steampunk from './steampunk.js';
import * as chef from './chef.js';
import * as punk from './punk.js';
import * as royal from './royal.js';
import * as ghost from './ghost.js';
import * as knight from './knight.js';
import * as witch from './witch.js';
import * as angel from './angel.js';
import * as devil from './devil.js';
import * as mermaid from './mermaid.js';
import * as genie from './genie.js';
import * as caveman from './caveman.js';
import * as graduate from './graduate.js';
import * as mummy from './mummy.js';
import * as pharaoh from './pharaoh.js';
import * as medusa from './medusa.js';
import * as scientist from './scientist.js';
import * as detective from './detective.js';
import * as jester from './jester.js';
import * as werewolf from './werewolf.js';
import * as leprechaun from './leprechaun.js';
import * as sailor from './sailor.js';
import * as gladiator from './gladiator.js';
import * as surfer from './surfer.js';
import * as hippie from './hippie.js';
import * as cyclops from './cyclops.js';
import * as dragon from './dragon.js';
import * as snowman from './snowman.js';
import * as gnome from './gnome.js';
import * as santa from './santa.js';
import * as elf from './elf.js';
import * as fairy from './fairy.js';
import * as frankenstein from './frankenstein.js';
import * as yeti from './yeti.js';
import * as cyberpunk from './cyberpunk.js';
import * as doctor from './doctor.js';
import * as pilot from './pilot.js';
import * as firefighter from './firefighter.js';
import * as police from './police.js';
import * as artist from './artist.js';
import * as dj from './dj.js';
import * as biker from './biker.js';
import * as reaper from './reaper.js';
import * as troll from './troll.js';
import * as mime from './mime.js';
import * as monk from './monk.js';
import * as scarecrow from './scarecrow.js';
// batch 2 — professions
import * as baker from './baker.js';
import * as farmer from './farmer.js';
import * as lumberjack from './lumberjack.js';
import * as miner from './miner.js';
import * as nurse from './nurse.js';
import * as teacher from './teacher.js';
import * as judge from './judge.js';
import * as programmer from './programmer.js';
import * as gamer from './gamer.js';
import * as photographer from './photographer.js';
import * as barista from './barista.js';
import * as bartender from './bartender.js';
import * as fisher from './fisher.js';
import * as gardener from './gardener.js';
import * as florist from './florist.js';
import * as postman from './postman.js';
import * as plumber from './plumber.js';
import * as mechanic from './mechanic.js';
import * as referee from './referee.js';
import * as lifeguard from './lifeguard.js';
// batch 2 — performers & sports
import * as luchador from './luchador.js';
import * as magician from './magician.js';
import * as ringmaster from './ringmaster.js';
import * as rockstar from './rockstar.js';
import * as rapper from './rapper.js';
import * as cheerleader from './cheerleader.js';
import * as drummer from './drummer.js';
import * as ballerina from './ballerina.js';
import * as bard from './bard.js';
import * as boxer from './boxer.js';
import * as racer from './racer.js';
import * as soccer from './soccer.js';
import * as basketball from './basketball.js';
import * as skater from './skater.js';
import * as snowboarder from './snowboarder.js';
import * as climber from './climber.js';
import * as cyclist from './cyclist.js';
import * as sumo from './sumo.js';
import * as karate from './karate.js';
import * as scubadiver from './scubadiver.js';
// batch 2 — fantasy & mythology
import * as goblin from './goblin.js';
import * as ogre from './ogre.js';
import * as orc from './orc.js';
import * as dwarf from './dwarf.js';
import * as golem from './golem.js';
import * as slime from './slime.js';
import * as gremlin from './gremlin.js';
import * as phoenix from './phoenix.js';
import * as unicorn from './unicorn.js';
import * as griffin from './griffin.js';
import * as druid from './druid.js';
import * as zeus from './zeus.js';
import * as poseidon from './poseidon.js';
import * as anubis from './anubis.js';
import * as minotaur from './minotaur.js';
import * as sphinx from './sphinx.js';
import * as valkyrie from './valkyrie.js';
import * as necromancer from './necromancer.js';
import * as paladin from './paladin.js';
import * as shaman from './shaman.js';
import * as oracle from './oracle.js';
import * as archer from './archer.js';
import * as alchemist from './alchemist.js';
import * as banshee from './banshee.js';
// batch 2 — animals
import * as cat from './cat.js';
import * as dog from './dog.js';
import * as panda from './panda.js';
import * as fox from './fox.js';
import * as penguin from './penguin.js';
import * as owl from './owl.js';
import * as bear from './bear.js';
import * as lion from './lion.js';
import * as tiger from './tiger.js';
import * as koala from './koala.js';
import * as bunny from './bunny.js';
import * as frog from './frog.js';
import * as monkey from './monkey.js';
import * as sloth from './sloth.js';
import * as hedgehog from './hedgehog.js';
import * as raccoon from './raccoon.js';
import * as pig from './pig.js';
import * as duck from './duck.js';
// batch 2 — seasonal, sci-fi & cryptids
import * as jackolantern from './jackolantern.js';
import * as gingerbread from './gingerbread.js';
import * as cupid from './cupid.js';
import * as nutcracker from './nutcracker.js';
import * as plaguedoctor from './plaguedoctor.js';
import * as gargoyle from './gargoyle.js';
import * as mecha from './mecha.js';
import * as android from './android.js';
import * as ufo from './ufo.js';
import * as hologram from './hologram.js';
import * as glitch from './glitch.js';
import * as vaporwave from './vaporwave.js';
import * as timetraveler from './timetraveler.js';
import * as wastelander from './wastelander.js';
import * as bountyhunter from './bountyhunter.js';
import * as spacepirate from './spacepirate.js';
import * as mothman from './mothman.js';
import * as swamp from './swamp.js';
import * as real from './real.js';

export const styles = {
  suils, anime, kawaii, minimal, furry,
  pixel, robot, monster, alien, zombie, skeleton, emoji, clown,
  ninja, pirate, wizard, vampire, astronaut, cyborg, superhero, doodle,
  blobs, orbit, mosaic, aura,
  // characters & costumes
  viking, cowboy, samurai, steampunk, chef, punk, royal, ghost,
  knight, witch, angel, devil, mermaid, genie, caveman, graduate,
  mummy, pharaoh, medusa, scientist, detective, jester, werewolf, leprechaun,
  sailor, gladiator, surfer, hippie, cyclops, dragon, snowman, gnome,
  santa, elf, fairy, frankenstein, yeti, cyberpunk, doctor, pilot,
  firefighter, police, artist, dj, biker, reaper, troll, mime, monk, scarecrow,
  // batch 2 — professions & sports (avataaars-grade expressions)
  baker, farmer, lumberjack, miner, nurse, teacher, judge, programmer, gamer, photographer,
  barista, bartender, fisher, gardener, florist, postman, plumber, mechanic, referee, lifeguard,
  luchador, magician, ringmaster, rockstar, rapper, cheerleader, drummer, ballerina, bard,
  boxer, racer, soccer, basketball, skater, snowboarder, climber, cyclist, sumo, karate, scubadiver,
  // batch 2 — fantasy & mythology
  goblin, ogre, orc, dwarf, golem, slime, gremlin, phoenix, unicorn, griffin, druid,
  zeus, poseidon, anubis, minotaur, sphinx, valkyrie, necromancer, paladin, shaman, oracle,
  archer, alchemist, banshee,
  // batch 2 — animals
  cat, dog, panda, fox, penguin, owl, bear, lion, tiger, koala,
  bunny, frog, monkey, sloth, hedgehog, raccoon, pig, duck,
  // batch 2 — seasonal, sci-fi & cryptids
  jackolantern, gingerbread, cupid, nutcracker, plaguedoctor, gargoyle,
  mecha, android, ufo, hologram, glitch, vaporwave,
  timetraveler, wastelander, bountyhunter, spacepirate, mothman, swamp,
  // photorealistic (infinite-seed studio DNI portraits + canonical catalog)
  real,
};
