/* Le Dernier Herbier — état, progression et graph narratif (sans dépendance Three.js). */
export const CHAPTERS = [
  { id:'lisiere', title:'La lisière des serments', place:'Forêt de Wolfenbüttel', dawn:'Nuit profonde', objective:'Suivre la lueur entre les hêtres.' },
  { id:'loge', title:'La maison du garde', place:'Ancienne loge de chasse', dawn:'Avant minuit', objective:'Retrouver la lettre laissée par l’herboriste.' },
  { id:'herbier', title:'Les huit voix du sous-bois', place:'Jardin des simples', dawn:'La nuit bleuit', objective:'Identifier huit plantes à partir des indices du carnet.' },
  { id:'distillerie', title:'Le cœur de cuivre', place:'Distillerie ancienne', dawn:'L’aube approche', objective:'Réunir les quatre gestes de la distillation.' },
  { id:'cave', title:'La mémoire du chêne', place:'Cave des fûts', dawn:'Premiers oiseaux', objective:'Déchiffrer le journal et décider du sort de la recette.' },
  { id:'aurore', title:'L’aube et le cerf', place:'Clairière de Saint-Hubert', dawn:'Aube', objective:'Porter votre choix jusqu’à la clairière.' }
];
export const HERBS = [
 {id:'angelique',name:'Angélique',clue:'Une tige creuse et parfumée, gardienne des confiseries.',family:'racine',symbol:'A'},
 {id:'anis',name:'Anis vert',clue:'Ses graines étoilées rappellent les nuits d’hiver.',family:'graine',symbol:'✳'},
 {id:'gingembre',name:'Gingembre',clue:'Une racine noueuse, chaude comme une braise sous la cendre.',family:'racine',symbol:'G'},
 {id:'cannelle',name:'Cannelle',clue:'L’écorce roulée d’un arbre lointain, douce et vive.',family:'écorce',symbol:'C'},
 {id:'cardamome',name:'Cardamome',clue:'Une gousse verte qui renferme un parfum de forêt après la pluie.',family:'graine',symbol:'K'},
 {id:'orange',name:'Écorce d’orange',clue:'Un éclat d’agrume amer, séché sur le rebord de la fenêtre.',family:'fruit',symbol:'O'},
 {id:'reglisse',name:'Réglisse',clue:'Une racine sombre, douce et longue en bouche.',family:'racine',symbol:'R'},
 {id:'camomille',name:'Camomille',clue:'Une petite fleur qui apaise la veille et les mauvais rêves.',family:'fleur',symbol:'M'}
];
export const OBJECTIVES = {
 lisiere:'Suivre la lueur entre les hêtres.', loge:'Retrouver la lettre et le carnet du garde.',
 herbier:'Identifier les huit plantes du carnet.', distillerie:'Accomplir les quatre gestes : macérer, distiller, laisser mûrir, filtrer.',
 cave:'Résoudre l’énigme du journal, puis choisir ce qui doit être transmis.', aurore:'Rejoindre le cerf et assumer votre choix.'
};
export const STORY_NODES = {
 lisiere:['marker','stag','gate'],loge:['letter','portrait','book','doorGarden'],herbier:['plot-angelique','plot-anis','plot-gingembre','plot-cannelle','plot-cardamome','plot-orange','plot-reglisse','plot-camomille','bench','doorStill'],
 distillerie:['vat','still','oak','filter','doorCellar'],cave:['journal','barrel','seal','doorDawn'],aurore:['stagDawn','ending']
};
export function createState(){ return {version:1,chapter:0,flags:{},herbs:[],inventory:['Carnet vierge'],notes:[],journal:['La brume a avalé le sentier. Une lueur, pareille à une croix entre les bois, m’attend au-delà des hêtres.'],choices:{},playSeconds:0,ending:null,visited:[],lastEvent:'La forêt retient son souffle.'}; }
export function normalizeState(raw){
 const base=createState(); if(!raw||typeof raw!=='object') return base;
 const s={...base,...raw,flags:{...base.flags,...(raw.flags||{})},choices:{...base.choices,...(raw.choices||{})}};
 s.chapter=Math.max(0,Math.min(CHAPTERS.length-1,Number(s.chapter)||0));
 s.herbs=Array.isArray(s.herbs)?[...new Set(s.herbs.filter(id=>HERBS.some(h=>h.id===id)))]:[];
 s.inventory=Array.isArray(s.inventory)?s.inventory.slice(0,40):base.inventory;
 s.notes=Array.isArray(s.notes)?s.notes.slice(-60):[]; s.journal=Array.isArray(s.journal)?s.journal.slice(-80):base.journal;
 s.visited=Array.isArray(s.visited)?s.visited:[]; s.playSeconds=Math.max(0,Number(s.playSeconds)||0); return s;
}
function note(s,text){s.journal.push(text);s.lastEvent=text;}
function addItem(s,item){if(!s.inventory.includes(item))s.inventory.push(item);}
function advance(s,next,text){s.chapter=next;if(!s.visited.includes(CHAPTERS[next].id))s.visited.push(CHAPTERS[next].id);note(s,text);}
export function act(current,id,choice=''){
 const s=normalizeState(current); const chapter=CHAPTERS[s.chapter]?.id;
 const result=(message,dialogue=message)=>({state:s,message,dialogue,changed:true});
 if(chapter==='lisiere'){
  if(id==='marker'){s.flags.marker=true;note(s,'Le cairn porte une entaille en forme de croix. Au revers : « La bête ne fuit pas la lumière qu’elle porte. »');return result('Le cairn révèle une phrase gravée.','« La bête ne fuit pas la lumière qu’elle porte. »')}
  if(id==='stag'){s.flags.sawStag=true;note(s,'Entre les troncs, un cerf immobile. Une croix pâle brille à la naissance de ses bois, sans éclairer la mousse.');return result('Le cerf vous observe, puis s’efface.','La lueur n’est ni feu ni étoile. Elle vous conduit vers une porte de chêne.');}
  if(id==='gate'){if(!s.flags.marker||!s.flags.sawStag)return result('La porte reste close. Examinez le cairn et la clairière.','Deux signes manquent encore : l’inscription du cairn et la vision du cerf.');advance(s,1,'La porte de la loge s’ouvre sans bruit. Une odeur de papier humide et de feu froid vous accueille.');return result('Vous entrez dans la vieille loge.');}
 }
 if(chapter==='loge'){
  if(id==='letter'){s.flags.letter=true;addItem(s,'Lettre de Marta');note(s,'« Si tu lis ces lignes, la forêt t’a choisi·e à son tour. Ne cherche pas la formule entière : écoute les plantes, elles ne parlent jamais seules. » — Marta');return result('La lettre de Marta rejoint votre carnet.','La lettre est datée de 1978. Elle évoque huit familles de plantes, jamais une recette chiffrée.');}
  if(id==='portrait'){s.flags.portrait=true;note(s,'Le portrait montre Marta et un jeune garde devant une distillerie de cuivre. Au dos : « Garder, c’est aussi savoir transmettre. »');return result('Une note au dos du portrait.');}
  if(id==='book'){if(!s.flags.letter)return result('Le carnet est verrouillé par un fermoir.','La lettre donne une petite clé de cuivre — fouillez la table près du foyer.');s.flags.book=true;addItem(s,'Carnet de terrain');note(s,'Le carnet ne donne pas de proportions. Il décrit huit plantes par leurs formes, leurs parfums et leurs usages. Dans le jardin, les étiquettes sont tombées.');return result('Le carnet de terrain peut vous guider.');}
  if(id==='doorGarden'){if(!s.flags.book)return result('Lisez la lettre et ouvrez le carnet avant de sortir.');advance(s,2,'La porte basse donne sur un jardin clos, oublié sous la brume. Huit planches attendent une identification attentive.');return result('Le jardin des simples s’éveille.');}
 }
 if(chapter==='herbier'){
  const herb=HERBS.find(h=>id===`plot-${h.id}`);
  if(herb){if(s.herbs.includes(herb.id))return result(`${herb.name} est déjà consignée.`);
   const answer=String(choice||'').toLowerCase();
   if(answer && answer!==herb.id && answer!==herb.name.toLowerCase())return {state:s,message:'L’identification ne correspond pas à l’indice.',dialogue:`La planche reste muette. Indice : ${herb.clue}`,changed:false,quiz:true,plot:herb.id};
   s.herbs.push(herb.id);addItem(s,herb.name);note(s,`${herb.name} identifiée : ${herb.clue}`);
   const done=s.herbs.length===HERBS.length;
   if(done){s.flags.herbarium=true;note(s,'Huit plantes, huit caractères. Le carnet ne prescrit aucune quantité : il demande l’équilibre.');return result('Les huit planches sont identifiées. La distillerie vous attend.');}
   return result(`${herb.name} ajoutée au carnet (${s.herbs.length}/8).`,`Vous identifiez ${herb.name}. ${herb.clue}`);
  }
  if(id==='bench')return result('Un banc sec sous le noyer. Les feuilles du carnet s’ordonnent par familles : racines, graines, écorce, fruit, fleur.');
  if(id==='doorStill'){if(!s.flags.herbarium)return result(`Il manque encore ${HERBS.length-s.herbs.length} planche(s) à identifier.`);advance(s,3,'Au fond du jardin, une arche de briques mène au cœur de cuivre. Les appareils se taisent depuis des décennies.');return result('Vous pénétrez dans la distillerie.');}
 }
 if(chapter==='distillerie'){
  const stages=[['vat','maceration','Maceration','Les huit plantes sont déposées ensemble dans l’eau-de-vie neutre. Aucun dosage n’est révélé : la leçon est celle de l’équilibre.'],['still','distillation','Distillation','La vapeur traverse le col de cygne. Vous réglez le feu jusqu’à ce que le filet devienne clair et régulier.'],['oak','maturation','Maturation','Le fût de chêne a gardé l’odeur de la forêt. Le temps, lui, ne peut pas être pressé.'],['filter','filtration','Filtration à froid','L’eau glacée et le filtre clarifient le liquide. Le carnet précise : « servir frais, jamais dans la précipitation ».']];
  const stage=stages.find(x=>x[0]===id);if(stage){if(s.flags[stage[1]])return result(`${stage[2]} : étape déjà achevée.`);
   const expected=stages.filter(x=>x[1]&&!s.flags[x[1]])[0]; if(expected&&expected[0]!==id)return result(`Le carnet invite à procéder dans l’ordre. Étape suivante : ${expected[2]}.`);
   s.flags[stage[1]]=true;note(s,stage[3]);const all=stages.every(x=>s.flags[x[1]]);if(all){s.flags.process=true;return result('Les quatre gestes sont accomplis. Un déclic résonne sous les dalles.');}return result(`${stage[2]} : étape consignée.`,'Prenez le temps d’observer la transformation. Le carnet ne donne pas de recette à reproduire, mais une manière de prendre soin.');}
  if(id==='doorCellar'){if(!s.flags.process)return result('Le passage reste scellé. Il manque encore une étape du processus.');advance(s,4,'Sous le dallage, un escalier descend vers les fûts. Une page dépasse d’un tonneau marqué d’un cerf.');return result('L’escalier de la cave s’ouvre.');}
 }
 if(chapter==='cave'){
  if(id==='barrel'){s.flags.barrel=true;note(s,'Sur le fût le plus ancien : « La mémoire du bois n’appartient à personne. » La marque du cerf est tournée vers le mur.');return result('Le fût garde un secret.');}
  if(id==='seal'){if(!s.flags.barrel||!s.flags.journal)return result('La marque du fût ne peut être comprise sans le journal et son inscription.');s.flags.seal=true;note(s,'Sous le sceau, trois chemins : transmettre, garder pour soi, ou laisser la forêt reprendre son silence. Aucun n’est sans conséquence.');return result('Trois choix, trois héritages.','Marta ne cherchait pas un propriétaire. Elle cherchait une personne capable de choisir.');}
  if(id==='journal'){s.flags.journal=true;addItem(s,'Journal de Marta');note(s,'Journal de Marta : « Cinquante-six herbes, racines, fruits et écorces — non pour qu’on les énumère, mais pour se souvenir qu’aucune saveur n’existe seule. La recette n’est pas un chiffre. C’est une promesse de soin, de patience et de mesure. »');return result('Le journal révèle une autre sorte de recette.','Le nombre 56 est mentionné comme une mémoire collective. Huit plantes vous ont appris à lire les indices ; elles ne prétendent pas reproduire une formule secrète.');}
  if(id==='doorDawn'){if(!s.flags.journal||!s.flags.seal)return result('Le jour ne se lève qu’après la lecture du journal et l’examen du sceau.');advance(s,5,'Vous emportez le journal vers la clairière. Dans la brume, une silhouette à bois vous attend.');return result('Vous avancez vers l’aube.');}
 }
 if(chapter==='aurore'){
  if(id==='stagDawn'){s.flags.metStag=true;note(s,'Le cerf incline la tête. La croix entre ses bois devient une simple goutte de rosée, puis disparaît.');return result('Le cerf vous laisse choisir.','Vous comprenez enfin : la légende ne vous demande pas de posséder la lumière, mais de décider ce que vous en ferez.');}
  if(id==='ending'){
   if(!s.flags.metStag)return result('Approchez d’abord le cerf.');
   if(!['transmettre','proteger','effacer'].includes(choice))return {state:s,message:'Choisissez votre héritage.',dialogue:'',changed:false,endingChoice:true};
   s.choices.ending=choice;s.ending=choice;s.flags.ended=true;
   const endings={transmettre:['La veillée des lanternes','Vous confiez le journal à la communauté. Au printemps, le jardin rouvre comme lieu de mémoire et de botanique. La tradition vit sans formule, sans secret à vendre — et chacun promet de boire avec mesure.'],proteger:['Le gardien du silence','Vous refermez le journal dans le fût et confiez la clé à la forêt. La distillerie devient un lieu de repos et d’étude, protégé des regards. Vous repartez avec les huit noms, pas avec une recette.'],effacer:['Les pages au vent','Vous rendez les pages à la clairière. Marta n’avait pas écrit pour bâtir un monument. Le vent disperse l’encre ; les plantes, elles, restent. La légende se tait et vous trouvez la paix dans ce silence.']};
   const [title,text]=endings[choice];s.endingTitle=title;note(s,`${title} — ${text}`);return {state:s,message:title,dialogue:text,changed:true,ending:true};
  }
 }
 return {state:s,message:'Rien ne se passe.',dialogue:'Cette piste n’est pas encore accessible. Consultez votre objectif.',changed:false};
}
export function validateStoryGraph(){
 const ids=Object.values(STORY_NODES).flat();const unique=new Set(ids);const errors=[];
 if(ids.length!==unique.size)errors.push('Identifiant d’interaction dupliqué.');
 if(CHAPTERS.length!==6)errors.push('Le récit doit compter six chapitres.');
 const required=['marker','stag','gate','letter','book','doorGarden','doorStill','vat','still','oak','filter','doorCellar','journal','seal','doorDawn','stagDawn','ending'];
 for(const id of required)if(!unique.has(id))errors.push(`Nœud narratif absent : ${id}`);
 // Parcours intégral déterministe : vérifie les portes, puzzles et trois décisions.
 let route=createState();const visit=(id,answer='')=>{const r=act(route,id,answer);route=r.state;return r};
 for(const id of ['marker','stag','gate','letter','book','doorGarden'])visit(id);
 for(const h of HERBS)visit(`plot-${h.id}`,h.id);
 visit('doorStill');for(const id of ['vat','still','oak','filter'])visit(id);
 visit('doorCellar');visit('journal');visit('barrel');visit('seal');visit('doorDawn');visit('stagDawn');
 for(const ending of ['transmettre','proteger','effacer']){const candidate=act(route,'ending',ending).state;if(candidate.ending!==ending||!candidate.flags.ended)errors.push(`Fin non atteignable : ${ending}`)}
 const endingReachable=route.chapter===5&&route.flags.metStag;
 if(!endingReachable)errors.push('Aucun chemin valide jusqu’au choix final.');
 return {ok:errors.length===0,errors,nodeCount:unique.size,endingReachable};
}
export function endingText(state){return state.endingTitle||'Fin de l’aventure';}
