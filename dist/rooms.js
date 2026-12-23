import * as T from './three.module.min.js'
const specs=`Mud Kingdom arena|ruin|Arena keeper|Gamma crystals|A trail of green crystals marks the route from the fighting pits to the Red King’s court.
Underground refuge|lab|Resistance medic|Signal console|A hidden transmitter links the resistance cells living beneath the Maestro’s city.
Citadel of Apocalypse|temple|Citadel guard|Tribute urns|Tribute collected from the conquered kingdoms is sorted here before it reaches the inner court.
Temple of the Moon|temple|Temple scribe|Canopic jars|The carved vessels stand under the moon disk, a reminder of Khonshu’s hold over Egyptia.
Armor foundry|lab|Suit technician|Breathing unit|In Technopolis a failed seal can kill. The breathing assembly is tested before the armor leaves this bench.
Timely sheriff’s office|west|Town deputy|Water ledger|The ledger tracks the shrinking supply of water downstream from the dam.
Webbed subway|ruin|Resistance scout|Antidote cache|The last uninfected survivors hide their supplies below the Spider-Queen’s streets.
Regent’s power vault|lab|Vault operator|Power cells|The vault channels energy taken from captured superhumans.
Witch court|hall|Court clerk|Trial records|At this desk, an accusation of witchcraft becomes an entry in the royal archive.
Floating grotto|cave|Island wanderer|Compass stones|The stones offer conflicting directions in a landscape where entire islands drift.
Chamber of trials|dojo|Tournament student|Ceremonial blades|The blades mark the threshold of a tournament that decides who rules K’un-Lun.
Squadron war room|city|Border surveyor|Annexation map|The map expands with every territory claimed by the Squadron Sinister.
Martian survey post|cave|Field researcher|Basalt samples|This speculative outpost imagines how a survey team might study the little-known fragment of Earth-691.
Hall of hammers|hall|Hall attendant|Hammer stand|The ceremonial stand holds a weapon of office for the lawkeepers of Battleworld.
Braddock keep|hall|Border knight|Family register|The register records the line of succession in a kingdom where a border dispute can cost a family its title.
Rooftop hideout|city|Rooftop runner|Web samples|Strands recovered from several districts suggest that more than one spider-powered visitor is at work.
Clubhouse|school|Club organizer|Rival flags|Two teams use the same clubhouse, but neither will give up its colors.
Sanctuary of Strange|orbit|Sanctuary keeper|Raft controls|The control panel belongs to a vessel that survived the end of the multiverse.
Hall of the World Tree|tree|Imperial sentry|Court petitions|The barons bring their disputes here. A ruling from the throne can send an entire family to the Shield.
Manhattan observatory|city|Skyline cartographer|Incursion map|Two street plans occupy the same coordinates. Look beyond the windows for the floating city of New Attilan.
Border checkpoint|city|Transit officer|Crossing terminal|The terminal logs travelers between Yinsen City and the more heavily policed Mondo City.
Divide bunker|ruin|Truce envoy|Ceasefire table|Representatives of the Blue and the Iron would have to cross the Divide to meet here.
Detective agency|west|Private investigator|Case files|A stack of unsolved cases fills the office in a city where being human makes a detective stand out.
Jungle expedition camp|cave|Expedition guide|Fossil bed|The expedition’s field samples hint at the enormous reptiles living beyond camp.
Volcanic nursery|cave|Nest watcher|Dinosaur eggs|Heat from the rock keeps this clutch warm even after sunset.
Surveillance bureau|lab|Signal analyst|Intercept station|The bureau listens for the transmissions of people who still oppose Hydra.
Alchemax sky lobby|city|Corporate liaison|Access terminal|A corporate pass decides who can reach the upper floors in this future New York.
Flight deck|hangar|Flight engineer|Altitude recorder|The gauge stops at the cloud layer. The Carol Corps wants to know what lies above it.
Royal audience hall|hall|Royal aide|Succession records|The family archive offers a quiet glimpse into the disputes shaking the royal household.
Sentinel control room|lab|Camp escapee|Patrol console|A gap between machine patrols could give the prisoners time to reach the perimeter.
Dust-road saloon|west|Road trader|Salvaged wreckage|A fragment of machinery raises a question about what lies beyond the territories ruled by villains.
Atom Institute|school|Mutant scholar|Research station|The institute studies a new generation of mutants in a society that has outgrown its old heroes.
Xavier school library|school|New student|Class register|A fresh page awaits the incoming class while the school investigates Clear Mountain.
Guild counting house|west|Guild broker|Contract ledger|The ledger sets a price on every assignment accepted by the Assassins Guild.
Arcadian lookout|orbit|Island defender|Rift monitor|The island’s defenders track disturbances in the sky that can open over the coast.
Genetics gallery|lab|Laboratory assistant|Culture vessels|Rows of matching specimens hint at the shared origin of the court’s inhabitants.
Breach chamber|orbit|Rescue volunteer|Barrier controls|The rescue team uses this station to prepare for another crossing into demonic Manhattan.
Abandoned infirmary|ruin|Quarantine survivor|Last medical kit|A nearly empty case holds the last supplies left behind when the infected reached the ward.
Machine assembly bay|lab|Maintenance drone|Replication core|The automated production line replaces fallen machines without a human operator.
Buried Nova outpost|cave|Xandarian survivor|Brood eggs|The Annihilation Wave has reached even this buried shelter. A new clutch is ready to hatch.
Shield watchtower|hangar|Wall defender|Warning beacon|One signal from this station can alert the next section of the wall to an approaching swarm.`.split('\n').map(row=>row.split('|'))
export function room(d){
const [title,type,role,item,note]=specs[d.id-1]
const root=new T.Group(),parts=[]

let seed=d.id+37
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const has=(...ts)=>ts.includes(type),tech=has('lab','city','hangar'),old=has('west','school','dojo'),rocky=has('cave','ruin')
const black='#101529',iron='#34425c',gold='#edb860',ivory='#ffe4aa',wood='#844734',stone='#8e8290',ink='#211e32',accent=({tree:'#3bcf9b',temple:'#ffd264',orbit:'#56f3ff',hall:'#ed5d43',dojo:'#fa5241',west:'#e6a453',school:'#57d2bf',hangar:'#f39143',ruin:'#a2ee74',cave:'#f77831',lab:'#57efff',city:'#69caff'})[type]
const trim=tech?'#86a6be':gold,wall=tech?'#28354d':old?'#57332c':'#40374b',floor=old?wood:tech?'#354966':'#62576a'
const geo={b:new T.BoxGeometry(),c:new T.CylinderGeometry(.5,.5,1,16),s:new T.SphereGeometry(.5,12,8),r:new T.DodecahedronGeometry(.5),t:new T.TorusGeometry(.5,.022,6,48),p:new T.ConeGeometry(.5,1,8)}
let section=0
function add(kind,x,y,z,w,h,l,col,rz=0,ry=0,rx=0){
let g=geo[kind],m=new T.Object3D();m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(w,h,l);m.updateMatrix()
parts.push([g,m.matrix,new T.Color(col),section])}
const B=(...a)=>add('b',...a),C=(...a)=>add('c',...a),S=(...a)=>add('s',...a),R=(...a)=>add('r',...a),ring=(x,y,z,w,col)=>add('t',x,y,z,w,w,w,col)
function lamp(x,y,z){
C(x,y,z,.44,.15,.44,trim);C(x,y+.35,z,.29,.62,.29,accent);C(x,y+.68,z,.42,.13,.42,trim)
for(let i of [-1,1])B(x+i*.16,y+.34,z,.04,.6,.04,ink)}
function books(x,y,z,n){
for(let j=0;j<n;j++){let h=.3+rand()*.37;B(x+j*.17,y+h/2,z,.155,h,.32,[wood,accent,iron,gold,ivory,'#305d49'][j%6]);B(x+j*.17,y+.12,z+.167,.14,.025,.02,gold)}}
function shelf(x,z){B(x,1.8,z,2.8,3.6,.43,ink);for(let j=0;j<4;j++){B(x,.24+j*.84,z+.21,2.8,.11,.55,wood);books(x-1.22,.3+j*.84,z+.28,15)}}
function panel(x,y,z,w){
B(x,y,z,w,1.47,.2,black)
for(let i=0;i<10;i++)B(x-w*.42+i*w*.093,y-.45+rand()*.23,z+.12,.07,.22+rand()*.58,.03,i%3?accent:gold)
for(let j=0;j<3;j++)B(x,y+.37+j*.1,z+.12,w*.84,.025,.03,accent)}
// Cutaway foundation, aisle and wall
B(0,-.38,0,15.3,.7,11.3,black);B(0,-.2,0,15.42,.085,11.42,trim)
for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++)B(i,0,j,.985,.12,.986,new T.Color(floor).multiplyScalar(.72+rand()*.42))
B(0,.09,.2,3.8,.05,10.6,tech?iron:old?'#672933':'#342341')
for(let s of [-1,1]){
 B(s*1.76,.13,.2,.06,.03,10.6,trim)
 for(let j=-4;j<=5;j++)B(s*1.57,.13,j,.16,.025,.16,accent,0,.785)
 for(let i=0;i<3;i++){B(s*7.2,.55,-3.2+i*3.4,.52,1,3.35,wall);B(s*7.2,1.09,-3.2+i*3.4,.6,.1,3.36,trim)}
 for(let z of [-4.9,1,5]){
 let h=z===5?1.35:z===1?3.5:7
 C(s*7,h/2,z,.58,h,.58,wall)
 for(let y of [.22,h-.12])C(s*7,y,z,.86,.26,.86,trim)
 lamp(s*7,h,z)}
}
for(let i=-7;i<=7;i++){
 let h=rocky?2+rand()*4:7
 if(Math.abs(i)>3||!has('city','hangar','cave','ruin'))B(i,h/2,-5.35,.98,h,.4,wall)
 if(rocky)R(i,h*.42,-5,1.8,h,1.7,d.color,rand()*.5)
}
for(let s of [-1,1]){
 for(let i of [3.5,6.8]){
 let x=s*i;C(x,3.45,-4.77,.54,6.9,.54,stone)
 for(let j of [.25,.6,5.9,6.5,6.95])C(x,j,-4.77,.83,.18,.83,trim)
 B(x,3.3,-4.46,.08,5,.08,accent)}
 B(s*5.15,5,-4.96,1.93,3.5,.14,d.color)
 B(s*5.15,5,-4.84,1,1,.13,trim,.785);B(s*5.15,5,-4.75,.67,.67,.1,wall,.785)
 if(old)shelf(s*5.12,-4.44)
 if(tech)panel(s*5.1,2.4,-4.49,2.68)
}
if(!rocky)for(let y of [6.55,7])B(0,y,-5,15,.19,.78,trim)
section=1
let feature=''
if(has('tree','hall','temple','dojo')){
 feature=has('tree')?'World Tree':has('temple')?'Solar altar':has('dojo')?'Training dais':'High seat'
 for(let i=0;i<4;i++)B(0,.19+i*.23,-2.9,6.2-i*.55,.26,4.6-i*.6,i%2?wall:stone)
 ring(0,4.1,-4.4,4.8,gold);ring(0,4.1,-4.35,4.45,accent)
 if(has('tree')){
 function branch(x,y,z,len,a,w,depth){
 let dx=len*Math.sin(a),dy=len*Math.cos(a)
 add('c',x+dx/2,y+dy/2,z,w,len+.18,w,'#815439',-a)
 if(depth){for(let s of [-1,1])branch(x+dx,y+dy,z+rand()*.46,len*.73,a+s*(.42+rand()*.47),w*.69,depth-1)}
 else for(let i=0;i<4;i++)R(x+dx+rand()-.5,y+dy+rand()*.8,z+rand(),1.68,1.18,1.3,['#146857','#319863','#70be67','#bfda72'][i])}
 branch(0,.9,-4,2.7,0,1.3,4)
 }else for(let i=0;i<16;i++)B(2.14*Math.sin(i*Math.PI/8),4.1+2.14*Math.cos(i*Math.PI/8),-4.27,.11,.55,.13,gold,-i*Math.PI/8)
 if(has('hall','tree')){
 B(0,2.43,-2.95,2.1,3,.45,trim);B(0,2.49,-2.66,1.75,2.68,.29,has('tree')?'#146554':'#772e45')
 for(let j=-3;j<=3;j++)add('p',j*.31,4.1-Math.abs(j)*.15,-3,.37,1.47,.38,gold)
 B(0,1.37,-2.32,2.45,.79,1.51,wall);B(0,1.82,-2.32,2.4,.17,1.53,accent)
 for(let s of [-1,1])B(s*1.14,1.75,-2.37,.34,1.34,1.45,trim)
 }else{C(0,1.4,-2.6,2.7,.85,2.7,trim);S(0,3.7,-3,2.35,2.35,2.35,accent)}
}else if(has('city','hangar')){
 feature=type==='hangar'?'Patrol craft':d.id===20?'New Attilan':'City skyline'
 for(let j=0;j<15;j++){
 let x=(j-7)*.45,h=.9+rand()*3.2
 B(x,h/2,-5.42,.44,h,.7,iron)
 for(let k=.32;k<h;k+=.28)B(x,k,-5.05,.29,.07,.04,rand()<.4?ivory:accent)}
 if(d.id===20){R(0,4.23,-3.6,4.5,1.6,3.3,iron);C(0,4.78,-3.6,4.26,.18,3.68,accent)
 for(let j=-5;j<=5;j++)add('p',j*.33,5.33,-3.6,.55,2.9-Math.abs(j)*.4,.55,ivory)}
 if(type==='hangar'){S(0,2,-1.9,1.37,1.38,5.75,stone);S(0,2.5,-1,1,1,2,accent)
 for(let s of [-1,1]){B(s*1.67,2,-2,3.5,.23,1.4,iron,0,s*.4);S(s*1.65,2,-2.5,.81,.84,3.1,trim)}}
 else{B(0,1,-2,5,1.9,1.4,iron);panel(0,1.05,-1.23,4.5)}
}else if(has('lab','orbit')){
 feature=type==='lab'?'Containment chamber':d.id===18?'Life raft':'Dimensional aperture'
 if(type==='orbit'){
 for(let j=0;j<4;j++)ring(0,3.6,-3.95+j*.13,5.7-j*.52,j%2?gold:accent)
 for(let i=0;i<24;i++){let a=i*Math.PI/12;B(2.55*Math.sin(a),3.6+2.55*Math.cos(a),-3.47,.16,.38,.18,ivory,-a)}
 if(d.id===18){S(0,1.5,-1.45,4.75,2.1,2.3,stone);B(0,1.57,-.33,2.5,.51,.12,black);B(0,1.57,-.24,2.13,.18,.1,accent)}
 }else{
 for(let j of [-2,0,2]){C(j,2.54,-3,1.65,4.83,1.65,'#12516a');for(let y of [.42,.83,4.6,4.95])C(j,y,-3,1.93,.24,1.93,y===.83||y===4.6?accent:iron)
 for(let s of [-1,1])B(j+s*.62,2.64,-2.39,.075,3.65,.12,accent)
 for(let i=0;i<7;i++)S(j+.28*Math.sin(i),1.47+i*.39,-2.2,.4,.38,.38,i%2?ivory:d.color)}
 }
}else if(rocky){
 feature=type==='ruin'?'Broken gateway':'Crystal seam'
 for(let j=0;j<27;j++){let x=rand()*6-3,h=.7+rand()*4
 if(type==='ruin')B(x,h*.32,-3+rand(),.55,h*.72,.62,stone,rand()*.85-.4)
 else add('p',x,h*.46,-3+rand(),.93,h,.9,j%3?d.color:accent,x*-.23)}
 for(let i=0;i<20;i++)R(rand()*6-3,.26,-2+rand()*2,rand(),rand(),rand(),wall)
}else{
 feature=type==='school'?'Reading desk':'Front counter'
 shelf(0,-4.45);B(0,1,-2,5.3,1.9,1.45,wood);B(0,2,-2,5.7,.2,1.72,trim)
 books(-1,2.11,-2,9);lamp(2,2.1,-2);lamp(-2,2.1,-2)
 for(let x of [-1.8,1.8]){C(x,.56,-.4,.24,1,.24,iron);C(x,1.1,-.4,1,.2,1,wood)}
}
section=2
function person(x,z,k,uniform,guard){
const skin=['#945039','#bc7852','#e7a677','#673b31'][Math.floor(rand()*4)],metal=guard?trim:uniform
function part(t,a,b,c,w,h,l,color,rot=0){add(t,x+a*k,b*k,z+c*k,w*k,h*k,l*k,color,rot)}
part('c',0,.087,0,1.44,.06,1.25,ink)
if(d.id===39){part('s',0,1.55,0,1.4,1.32,1.26,iron);part('t',0,1.6,.45,1,1,1,trim);part('s',0,1.61,.63,.6,.6,.3,'#ff3939')
for(let s of [-1,1])part('b',s*.85,1.43,0,.32,1,.45,metal,s*.45);return}
for(let s of [-1,1]){
 part('b',s*.225,.7,0,.36,1.03,.42,black,s*.05)
 part('b',s*.25,.41,0,.39,.52,.46,iron)
 part('b',s*.25,.22,.07,.41,.25,.62,ink)
 part('b',s*.25,.66,0,.4,.067,.48,trim)
 part('b',s*.54,1.75,0,.3,.65,.39,uniform,s*.18)
 part('s',s*.52,1.98,0,.48,.37,.53,metal)
 part('b',s*.62,1.38,.07,.28,.5,.34,iron,-s*.12)
 part('s',s*.58,1.1,.1,.31,.36,.32,skin)}
part('b',0,1.62,0,.88,.94,.55,uniform)
part('b',0,1.25,0,.93,.18,.59,ink);part('b',0,1.25,.32,.22,.16,.04,trim)
part('b',0,1.73,.29,.13,.89,.048,trim,-.73)
part('b',-.2,1.87,.33,.14,.14,.06,accent,.78)
part('c',0,2.13,0,.43,.34,.42,skin);part('s',0,2.52,0,.72,.85,.72,skin)
part('s',0,2.72,-.07,.81,.64,.82,guard?iron:ink)
for(let s of [-1,1]){part('s',s*.148,2.53,.32,.075,.091,.05,ink);part('b',s*.147,2.61,.31,.138,.029,.05,ink,s*.1)}
part('b',0,2.35,.32,.16,.026,.025,wood)
if(guard){part('c',0,2.68,0,.85,.13,.85,trim);part('c',.7,1.8,.18,.067,3.4,.067,wood);part('p',.7,3.67,.18,.26,.61,.26,trim)}
else if(type==='west')part('c',0,2.82,0,1.29,.08,1.29,wood)
else if(tech){part('b',0,2.54,.35,.62,.14,.08,accent);part('b',0,1.55,.4,.67,.47,.08,black)}
}
person(-2.85,2.5,1.15,d.color,has('tree','temple','hall','dojo'))
section=0
for(let s of [-1,1]){
 person(5.4*s,-1.63,.92,wall,!old&&!rocky)
 for(let z of [.2,3.56]){C(5.5*s,.46,z,.83,.78,.83,wall);lamp(5.5*s,.87,z)}
 for(let j=0;j<7;j++)B(6.46*s,.2+j*.086,-1+j*.39,.46,.28,.33,trim)}
section=3
B(2.9,.82,2.5,2.13,1.47,1.37,wall);B(2.9,1.61,2.5,2.36,.17,1.58,trim)
for(let x of [2,3.8])B(x,.83,3.2,.09,1.3,.09,trim)
if(/eggs|vessels|jars/i.test(item))for(let j=-1;j<=1;j++){S(2.9+j*.58,2.14,2.5,.64,.91,.67,j?ivory:d.color);if(!/eggs/i.test(item))C(2.9+j*.58,2.56,2.5,.43,.16,.43,gold)}
else if(/hammer|blades/i.test(item)){for(let s of [-1,1]){B(2.9+s*.42,2.52,2.5,.12,1.64,.12,wood,s*.21);B(2.9+s*.26,3.27,2.5,.57,.39,.42,stone,s*.21)}}
else if(/crystal|samples|stones|wreckage|fossil/i.test(item))for(let j=0;j<8;j++)R(2.1+rand()*1.6,1.98,2.2+rand()*.7,.55,rand()+.29,.41,j%2?accent:d.color)
else if(tech||type==='orbit'){panel(2.9,2.5,2.33,1.95);for(let j=0;j<6;j++)B(2.18+j*.29,1.73,2.95,.17,.08,.09,j%2?accent:ivory)}
else{books(2,1.7,2.25,5);B(3.3,1.72,2.76,.79,.07,.69,ivory);for(let j=0;j<5;j++)B(3.25,1.77,2.55+j*.09,.56,.02,.03,wood);lamp(3.76,1.7,2.21)}
// Bake each selectable area into a single indexed mesh.
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,flatShading:true})
for(let id=0;id<4;id++){
 let p=[],colors=[],indexes=[],v=new T.Vector3()
 for(let [g,m,col,tag] of parts){if(tag!==id)continue
 let start=p.length/3
 for(let i=0;i<g.attributes.position.count;i++){v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m);p.push(...v);colors.push(...col)}
 if(g.index)for(let i of g.index.array)indexes.push(i+start);else for(let i=0;i<g.attributes.position.count;i++)indexes.push(start+i)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indexes);g.computeVertexNormals()
 let mesh=new T.Mesh(g,material);mesh.userData.id=id;root.add(mesh)}
return {root,title,spots:[['Room view',d.story,0,3,0],[feature,featureNotes[d.id]||d.story,0,3,-2.6],[role,jobs[d.id-1],-2.85,1.9,2.5],[item,note,2.9,1.94,2.5]],dispose(){root.children.forEach(o=>o.geometry.dispose());material.dispose()}}
}
const jobs=`Checks the arena gates for damage after each bout. The largest dents are on the inside.
Keeps the lamps low so patrols above the refuge cannot spot the windows.
Counts the tribute arriving from each conquered territory. A missing shipment means trouble for the whole district.
Copies names by moonlight. A second list, hidden among the scrolls, records people who escaped.
Tests the air supply in each suit. A hairline crack is enough to put its wearer in danger.
Takes statements from farmers who say the creek ran dry the day the dam closed.
Follows the vibrations in the webbing to learn when the tunnels are safe to cross.
Keeps the cells balanced. A sudden surge may mean another captive has arrived.
Records testimony at the witch trials and keeps the accused away from the royal gallery.
Marks the route home with carved stones. Every morning the islands have moved again.
Practices the opening stance of a rival school to learn where its guard breaks.
Redraws the borders after each conquest. Yesterday’s map already looks like ancient history.
Collects samples along the edge of a crater, looking for traces of the world that came before.
Checks each hammer back into the hall when its bearer returns from patrol.
Watches the road to Doomstadt for news of the Braddock family’s fate.
Maps the gaps between rooftops, following web trails that seem to cross their own paths.
Keeps the peace by giving both teams equal time at the clubhouse.
Watches the raft for signs of life. The sheriff has given strict orders to leave the seals intact.
Checks the seals on each petition before a baron can approach the throne. The sentry’s post faces the aisle so both entrances stay in sight.
Marks the buildings that exist on one street plan but disappear on the other.
Inspects papers on both sides of the checkpoint. The same journey can be legal in one direction only.
Carries two copies of a peace proposal, one for each side of the Divide.
Has a desk full of leads and a client who expects answers before sundown.
Looks for broken branches high in the canopy, an early warning of predators on the trail.
Turns the eggs to keep them evenly warmed by the volcanic rock.
Listens for coded messages hidden in the pauses between broadcasts.
Issues temporary passes to visitors. The elevators ignore any floor outside a pass holder’s clearance.
Checks the flight recorder after every sortie. The last few seconds above the clouds are always missing.
Keeps track of who may enter the royal gallery and which relatives must be seated apart.
Memorized the time between two patrols while waiting behind the perimeter fence.
Trades in machine parts. This piece has markings unlike anything found along the road.
Compares the latest results with a generation of records from the institute.
Has just found the class register and is looking for a familiar name.
Matches contracts to specialists. An unsigned page in the ledger has started a bidding war.
Watches the horizon for disturbances and alerts the island’s defenders when the sky changes color.
Uses numbered tags to tell identical cultures apart. A single switched label could ruin the experiment.
Checks the barrier before the annual crossing. The team measures its time inside in minutes.
Counts the remaining doses before deciding whether to risk another supply run.
Scans each new machine for defects. Damaged units go straight back into the assembly line.
Keeps the shelter quiet. The scratching behind the walls has grown louder since the eggs appeared.
Watches the southern approach. A second guard must confirm a sighting before the warning beacon is lit.`.split('\n')
const featureNotes={
19:'The forked trunk frames the imperial seat. Turn the room sideways to see how the tree rises behind the stepped platform and spreads over the court.',
20:'Above the two overlapping skylines, a cluster of pale spires marks the Inhuman city. Its foundation hangs clear of both Manhattans.',
18:'The sealed capsule carries evidence of a universe that existed before Battleworld. Its presence makes the sanctuary a dangerous place to visit.',
14:'The raised seat overlooks a ceremonial aisle where the lawkeepers assemble before taking up their duties.',
41:'A small craft waits behind the lookout, ready to carry a warning if the beacon fails.'
}
