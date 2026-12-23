export const data=`Greenland|-55|56|809740|mesa|Planet Hulk|Gamma radiation transformed the plants and beasts as thoroughly as the people. The Red King holds court in the city of the Mud Kingdom.
Dystopia|2|64|998572|ruin|Future Imperfect|The Maestro rules a broken future from his stronghold. Beneath the surface, the resistance searches for a way to overthrow him.
Domain of Apocalypse|69|54|955752|pyramid|Age of Apocalypse|Apocalypse built his empire on mutant supremacy. Humans struggle to survive in the shadow of his citadels.
Egyptia|-35|32|edb35b|pyramid|Secret Wars Journal #1|Ancient gods hold power along the Nile. A band of enslaved mutants dreams of bringing down the reign of Khonshu.
Technopolis|28|36|7194ac|tech|Armor Wars|A disease forces residents to spend their lives in armor. The Stark brothers compete to supply the technology that keeps the city alive.
Valley of Doom|126|43|c87940|mesa|1872|In the frontier town of Timely, a dam cuts off the water supply. Sheriff Steve Rogers faces the men who profit from it.
Spider-Island|-105|32|9a5863|web|Spider-Island|The Spider-Queen has taken Manhattan. A small resistance tries to undo the transformation of the island’s population.
The Regency|-148|22|7b8994|city|Amazing Spider-Man: Renew Your Vows|The Regent hunts people with powers. In this New York, the Parker family keeps its abilities a secret.
King James’ England|165|56|699664|castle|1602: Witch Hunter Angela|In a kingdom of witch trials and royal intrigue, Angela and Serah hunt those who bargain with the Enchantress.
Weirdworld|-69|18|4a996d|float|Weirdworld|A floating wilderness of sorcery and lost kingdoms drifts over Battleworld. Arkon searches its forests for a route to Polemachus.
K’un-Lun|68|20|adc4c8|pagoda|Master of Kung Fu|Martial arts schools send champions to the Thirteen Chambers. Victory carries the right to rule the city.
Utopolis|108|10|d3ab76|tech|Squadron Sinister|The Squadron Sinister expands its territory by force. A mysterious vessel discovered here carries survivors of the last incursion.
New Mars|-176|5|ca5e38|mesa|Secret Wars #2 • map|A fragment associated with Earth-691. The map gives it a name, but the comics leave most of its landscape open to interpretation.
Doomgard|-8|28|9eafbd|gold|Thors|The Thor Corps gathers here. Its officers carry hammers and enforce the laws that bind the domains together.
Higher Avalon|-113|0|53845c|castle|Secret Wars #2|The Braddock family governs this Arthurian realm. A dispute over its border brings the family before Doom’s court.
Arachnia|145|4|806893|web|Spider-Verse|Spider heroes from different realities find themselves in a familiar New York with gaps in their memories.
Marville|-140|-12|abbd60|town|Giant-Size Little Marvel: AvX|Childhood versions of the Avengers and X-Men live on rival blocks. Even a lemonade stand can start a turf war.
Isle of Agamotto|-45|3|439d86|ring|Secret Wars #3|Sheriff Strange keeps a sanctuary here. Inside it lies a life raft carrying a secret about the world before Doom.
Doomstadt|0|4|5c985c|doom|Secret Wars #2|Castle Doom rises above the capital. The World Tree shelters the imperial throne, while the caverns of Norseheim stretch beneath the city.
Kingdom of Manhattan|32|4|759697|ny|Ultimate End|Two Manhattans share one skyline after Earth-616 and Earth-1610 collide. New Attilan floats overhead. Monster Metropolis lies below.
The City|85|-8|808ea1|city|Captain Britain and the Mighty Defenders|Yinsen City and Mondo City stand side by side. Their sharply different visions of justice collide when the border opens.
The Warzone|-77|-12|ac8049|ruin|Civil War|A vast divide splits the Blue from the Iron. Years after the destruction of St. Louis, the Civil War still shapes both societies.
New Quack City|171|-20|55acac|town|Howard the Human|In a city of talking animals, a human private detective has one day to solve a case and stay alive.
The Far East|-23|-14|669c72|pagoda|Where Monsters Dwell|A stranded pilot and his passenger discover a jungle of prehistoric creatures and a formidable Amazon society.
Valley of Flame|56|-20|b45c34|lava|Where Monsters Dwell|Dinosaurs roam a prehistoric landscape of jungle and volcanic rock. The valley recalls the lost world of Devil Dinosaur.
The Hydra Empire|119|-24|43765c|tech|Hail Hydra|Hydra has shaped America from its earliest days. Ian Rogers finds himself a fugitive in a country built on surveillance.
2099|16|-18|6262a2|neon|Secret Wars 2099|Alchemax sponsors its own Avengers in a corporate future. The arrival of the Defenders challenges its hold on the streets.
Hala Field|-109|-30|6186a1|field|Captain Marvel and the Carol Corps|An elite flight squadron patrols the skies. Its pilots begin to wonder what lies above the clouds.
The Monarchy of M|148|-44|95719e|gold|House of M|Magneto’s royal family sits at the center of a mutant kingdom. Rivals within the palace put its future at risk.
Sentinel Territories|-147|-45|776384|tech|Years of Future Past|Sentinels police a future where mutants are confined to camps. A younger generation plots an escape.
The Wastelands|-49|-32|cf8641|mesa|Old Man Logan|Villains carved up the land after the heroes fell. A piece of wreckage leads Logan to look beyond its borders.
Mutopia|92|-42|549590|city|E Is for Extinction|Mutant culture flourishes in a world shaped by the Atom Institute. The original X-Men have become outsiders.
Westchester|-7|-36|81a252|town|X-Men ’92|The Xavier school prepares to welcome new students. Nearby, the Clear Mountain facility promises to rehabilitate dangerous mutants.
Killville|-80|-48|997057|ruin|M.O.D.O.K. Assassin|The Assassins Guild turns murder into a profession. A fallen Thor disrupts the routine of the domain’s most prolific killer.
Arcadia|37|-41|52aa91|gold|A-Force|A-Force protects this island sanctuary. A breach in the sky brings creatures from beyond its borders.
Bar Sinister|-174|-49|a54b65|castle|Secret Wars #2|Copies of Mister Sinister fill a court obsessed with genetics and rank. Its baron brings a border quarrel to Doomstadt.
Limbo|1|-57|ac4535|lava|Inferno|A barrier seals off a demonic Manhattan. Each year Colossus leads another expedition inside to recover his sister.
The Deadlands|-63|-73|878444|ruin|Marvel Zombies|Undead hordes press against the Shield. Beyond the wall, Elsa Bloodstone must cross the infected wilderness.
Perfection|45|-74|72788d|neon|Age of Ultron vs. Marvel Zombies|Ultron’s machines reproduce across a metallic landscape. Their relentless advance runs into the undead of the neighboring domain.
New Xandar|170|-73|a55a79|mesa|The Infinity Gauntlet|The Annihilation Wave has overrun the land. A family searches the ruins for a missing member of the Nova Corps.
The Shield|0|-63|a69883|wall|Siege|A fortified wall divides the southern horrors from the domains to the north. Abigail Brand commands its garrison of soldiers and exiles.`.split('\n').map((s,i)=>{let [name,x,y,color,type,book,story]=s.split('|');return {name,x:+x,y:+y,color:'#'+color,type,book,story,id:i+1}})
