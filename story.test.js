import test from 'node:test'; import assert from 'node:assert/strict';
import {act,createState,HERBS,validateStoryGraph} from './story.js';
const step=(s,id,c='')=>act(s,id,c).state;
function complete(){let s=createState();s=step(s,'marker');s=step(s,'stag');s=step(s,'gate');s=step(s,'letter');s=step(s,'book');s=step(s,'doorGarden');for(const h of HERBS)s=step(s,`plot-${h.id}`,h.id);s=step(s,'doorStill');for(const id of ['vat','still','oak','filter'])s=step(s,id);s=step(s,'doorCellar');s=step(s,'journal');s=step(s,'barrel');s=step(s,'seal');s=step(s,'doorDawn');s=step(s,'stagDawn');return s;}
test('le graphe contient les interactions et les trois fins sont atteignables',()=>{const g=validateStoryGraph();assert.equal(g.ok,true,g.errors.join(', '));assert.equal(g.endingReachable,true)});
test('progression complète et trois choix terminaux',()=>{for(const ending of ['transmettre','proteger','effacer']){const s=complete();assert.equal(s.chapter,5);const done=act(s,'ending',ending).state;assert.equal(done.ending,ending);assert.equal(done.flags.ended,true)}});
test('identification erronée ne consomme pas la plante',()=>{let s=createState();s.chapter=2;const out=act(s,'plot-anis','orange');assert.equal(out.changed,false);assert.equal(out.state.herbs.length,0)});
