// Échelles : notes en demi-tons au-dessus de la fondamentale (valeurs non entières = microtons),
// `period` en demi-tons (12 = octave par défaut), `doc` en français. Les docs d'inventions le disent.
const r2=v=>Math.round(v*1000)/1000;
const cents=list=>list.map(c=>r2(c/100));
const edo=(n,period=12,count=n)=>Array.from({length:count},(_,i)=>r2(i*period/n));
const steps=(step,count)=>Array.from({length:count},(_,i)=>r2(i*step));
const harmonics=(from,to)=>Array.from({length:to-from},(_,i)=>r2(12*Math.log2((from+i)/from)));
const fifths=(fifth,ks)=>ks.map(k=>((k*fifth)%1200+1200)%1200).sort((a,b)=>a-b).map(c=>r2(c/100));
const fold=(list,period=12)=>[...new Set(list.map(v=>r2(((v%period)+period)%period)))].sort((a,b)=>a-b);
// Chimères : union des degrés (dédoublonnée, triée) et alternance (degrés pairs de a, impairs de b).
export function union(a,b,period=12){return fold([...a,...b],period);}
export function alternance(a,b){const n=Math.max(a.length,b.length),out=[];for(let i=0;i<n;i++){const v=i%2===0?a[i]??b[i]:b[i]??a[i];if(v!==undefined)out.push(v);}return fold(out);}
const G1='Modes & gammes',G2='Maqâms · repères microtonaux',G3='Inde · échelles de référence',G4='Gamelan · accordages indicatifs',G5='Modes grecs et d’église',G6='Gammes construites',G7='Tempéraments et intonations',G8='Hors octave',G9='Gammes étranges',G10='Chimères',G11='Chine · wǔshēng 五声 (cinq tons)',G12='Japon',G13='Amériques',G14='Islande',G15='Mésopotamie · noms des accordages (reconstruction)';
const S=(name,group,notes,doc,period)=>({name,group,notes,doc,...(period?{period}:{})});
const MAJOR=[0,2,4,5,7,9,11],MINOR=[0,2,3,5,7,8,10],DORIAN=[0,2,3,5,7,9,10],PHRYGIAN=[0,1,3,5,7,8,10],PENTA=[0,3,5,7,10],WHOLE=[0,2,4,6,8,10];
const rot=(list,k)=>list.slice(k).concat(list.slice(0,k).map(v=>v+12)).map(v=>r2(v-list[k]));
const GONG=[0,2,4,7,9],LYDIAN=[0,2,4,6,7,9,11],MIXO=[0,2,4,5,7,9,10],LOCRIAN=[0,1,3,5,6,8,10];
// Siku : degrés de la gamme répartis entre les deux rangées (positions alignées sur les degrés).
const ARKA=[0,undefined,3,undefined,7,undefined,10],IRA=[undefined,2,undefined,5,undefined,8];
const RAST=[0,2,3.5,5,7,9,10.5],BAYATI=[0,1.5,3,5,7,8,10],HIJAZ=[0,1,4,5,7,8,10],BHAIRAV=[0,1.12,3.86,4.98,7.02,8.14,10.88],SLENDRO=[0,2.4,4.8,7.2,9.6],BLUES=[0,3,5,6,7,10],MESSIAEN2=[0,1,3,4,6,7,9,10];
export const SCALES={
  // Modes & gammes (échelle tempérée).
  major:S('Majeur',G1,MAJOR,'Mode ionien de l’échelle tempérée : tons et demi-tons 2-2-1-2-2-2-1. Base de la musique tonale occidentale depuis le XVIIe siècle.'),
  minor:S('Mineur naturel',G1,MINOR,'Mode éolien : la tierce et la sixte abaissées donnent la couleur mineure ; pas de sensible, la septième reste à un ton de l’octave.'),
  harmonicMinor:S('Mineur harmonique',G1,[0,2,3,5,7,8,11],'Mineur naturel dont la septième est haussée pour retrouver une sensible ; la seconde augmentée entre sixte et septième fait son caractère.'),
  melodicMinor:S('Mineur mélodique',G1,[0,2,3,5,7,9,11],'Forme ascendante du mineur classique : sixte et septième haussées, seule la tierce reste mineure. Très utilisé dans le jazz moderne.'),
  dorian:S('Dorien',G1,DORIAN,'Mode de ré : mineur avec une sixte majeure. Le plus « neutre » des modes mineurs, fréquent dans le chant grégorien et le jazz modal.'),
  mixolydian:S('Mixolydien',G1,[0,2,4,5,7,9,10],'Mode de sol : majeur à septième mineure. Couleur des musiques traditionnelles des îles Britanniques et du blues majeur.'),
  lydian:S('Lydien',G1,[0,2,4,6,7,9,11],'Mode de fa : majeur à quarte augmentée. Sa brillance vient du triton entre la fondamentale et le quatrième degré.'),
  phrygian:S('Phrygien',G1,PHRYGIAN,'Mode de mi : mineur à seconde mineure. Le demi-ton initial évoque le flamenco et certaines musiques méditerranéennes.'),
  pentatonic:S('Pentatonique mineure',G1,PENTA,'Cinq notes sans demi-ton voisin : 1, ♭3, 4, 5, ♭7. Présente dans d’innombrables traditions, du blues aux musiques d’Asie orientale.'),
  whole:S('Par tons',G1,WHOLE,'Six tons égaux, sans quinte juste ni sensible ; chaque degré peut servir de centre. Debussy et Messiaen (mode 1) en ont fait un emblème.'),
  // Maqâms (approximations à quart de ton).
  rast:S('Rast',G2,RAST,'Maqâm fondamental du Proche-Orient : tierce et septième « neutres », à trois quarts de ton. Ici en approximation à quart de ton ; les hauteurs réelles varient selon les écoles.'),
  bayati:S('Bayati',G2,BAYATI,'Maqâm à seconde neutre (trois quarts de ton) sur un corps proche du mineur. Très répandu dans le chant arabe et turc (uşşak).'),
  hijaz:S('Hijaz',G2,HIJAZ,'Seconde mineure puis seconde augmentée : le tétracorde hijaz, reconnaissable entre tous. En pratique la tierce est souvent un peu abaissée.'),
  sikah:S('Sikah',G2,[0,1.5,3.5,5,7,8.5,10.5],'Maqâm qui prend pour finale la tierce neutre de rast ; plusieurs degrés tombent à trois quarts de ton. Approximation au quart de ton.'),
  saba:S('Saba',G2,[0,1.5,3,4,6,8,10],'Maqâm à quarte diminuée : la quatrième note est abaissée, ce qui resserre le tétracorde et donne une couleur mélancolique.'),
  nahawand:S('Nahawand',G2,[0,2,3,5,7,8,11],'Équivalent proche-oriental du mineur harmonique ; sans microton.'),
  kurd:S('Kurd',G2,[0,1,3,5,7,8,10],'Équivalent du phrygien dans la nomenclature arabe ; sans microton.'),
  ajam:S('Ajam',G2,MAJOR,'Équivalent du majeur dans la nomenclature arabe ; sans microton.'),
  nikriz:S('Nikriz',G2,[0,2,3,6,7,9,10],'Tétracorde nikriz (ton, demi-ton, seconde augmentée) sur un mineur : quarte augmentée caractéristique.'),
  // Inde (intonation juste approchée, valeurs indicatives).
  bilawal:S('Bilawal',G3,[0,2.04,3.86,4.98,7.02,8.84,10.88],'Thât correspondant au majeur, donné ici en intonation juste approchée (tierce 386 ¢, sixte 884 ¢). Valeurs indicatives.'),
  yaman:S('Yaman',G3,[0,2.04,3.86,5.9,7.02,8.84,10.88],'Thât kalyan : majeur à quarte augmentée (tivra ma), joué le soir. Intonation juste approchée.'),
  bhairav:S('Bhairav',G3,BHAIRAV,'Thât du matin : seconde et sixte abaissées (komal re, komal dha), tierce et septième hautes. Intonation juste approchée.'),
  bhairavi:S('Bhairavi',G3,[0,1.12,3.16,4.98,7.02,8.14,9.96],'Thât correspondant au phrygien ; en pratique le rāga admet aussi les degrés naturels. Intonation juste approchée.'),
  todi:S('Todi',G3,[0,1.12,3.16,5.9,7.02,8.14,10.88],'Thât aux degrés 2, 3 et 6 abaissés et à la quarte augmentée : l’un des plus tendus. Intonation juste approchée.'),
  marwa:S('Marwa',G3,[0,1.12,3.86,5.9,7.02,8.84,10.88],'Thât à seconde abaissée et quarte augmentée ; dans le rāga la quinte est presque absente. Intonation juste approchée.'),
  purvi:S('Purvi',G3,[0,1.12,3.86,5.9,7.02,8.14,10.88],'Thât proche de marwa, avec la sixte abaissée en plus. Intonation juste approchée.'),
  kafi:S('Kafi',G3,[0,2.04,3.16,4.98,7.02,8.84,9.96],'Thât correspondant au dorien. Intonation juste approchée.'),
  khamaj:S('Khamaj',G3,[0,2.04,3.86,4.98,7.02,8.84,9.96],'Thât correspondant au mixolydien. Intonation juste approchée.'),
  asavari:S('Asavari',G3,[0,2.04,3.16,4.98,7.02,8.14,9.96],'Thât correspondant au mineur naturel. Intonation juste approchée.'),
  // Gamelan (mesures moyennes ; chaque ensemble a son accord propre).
  slendroJava:S('Slendro (Java)',G4,SLENDRO,'Cinq degrés presque égaux (environ 240 ¢). Valeurs moyennes : chaque gamelan a son propre accord, et aucun n’est exactement égal.'),
  pelogJava:S('Pelog (Java)',G4,[0,1.2,2.7,5.4,6.7,7.85,9.5],'Sept degrés très inégaux dont on n’utilise que cinq à la fois (pathet). Mesures indicatives sur des instruments javanais.'),
  selisir:S('Pelog Selisir (Bali)',G4,[0,1.2,5.4,6.7,7.85],'Sélection de cinq degrés du pelog, la plus courante à Bali (gong kebyar). Valeurs indicatives.'),
  slendroBali:S('Slendro (Bali)',G4,[0,2.3,4.8,7.2,9.7],'Slendro balinais (gender wayang), un peu plus inégal que la moyenne javanaise. Valeurs indicatives.'),
  // Modes grecs et d'église.
  aeolian:S('Éolien',G5,MINOR,'Mode de la : identique au mineur naturel. Nommé par Glaréan (Dodecachordon, 1547) avec l’ionien pour compléter les huit modes d’église. Son hypomode (hypoéolien) a les mêmes notes, mais une étendue centrée un quarte plus bas.'),
  locrian:S('Locrien',G5,[0,1,3,5,6,8,10],'Mode de si : seconde mineure et quinte diminuée, donc aucune quinte juste sur la finale ; les théoriciens médiévaux l’écartaient pour cette raison. Les hypomodes (hypodorien, hypophrygien, hypolydien, hypomixolydien) ne changent pas les notes, seulement l’étendue et la note de récitation.'),
  // Gammes construites.
  harmonicMajor:S('Majeur harmonique',G6,[0,2,4,5,7,8,11],'Majeur à sixte abaissée : seconde augmentée entre ♭6 et 7. Décrit par Rimski-Korsakov ; fréquent chez les romantiques tardifs.'),
  doubleHarmonic:S('Double harmonique (byzantine)',G6,[0,1,4,5,7,8,11],'Deux secondes augmentées (♭2–3 et ♭6–7). Dite aussi « byzantine » ou hijaz kar ; symétrique autour de la quinte.'),
  hungarianMinor:S('Mineur hongrois',G6,[0,2,3,6,7,8,11],'Mineur harmonique à quarte augmentée : deux secondes augmentées. Liszt l’a associé à la musique tzigane hongroise.'),
  neapolitanMajor:S('Napolitaine majeure',G6,[0,1,3,5,7,9,11],'Mineur mélodique à seconde abaissée : un demi-ton puis cinq tons entiers. Nommée d’après l’accord de sixte napolitaine.'),
  neapolitanMinor:S('Napolitaine mineure',G6,[0,1,3,5,7,8,11],'Mineur harmonique à seconde abaissée : demi-ton initial et seconde augmentée en haut.'),
  enigmatic:S('Énigmatique (Verdi)',G6,[0,1,4,6,8,10,11],'Gamme proposée par Adolfo Crescentini dans la Gazzetta musicale (1888) ; Verdi l’a harmonisée dans son Ave Maria (Quattro pezzi sacri). Demi-ton, tierce, puis trois tons.'),
  prometheus:S('Prométhée (Scriabine)',G6,[0,2,4,6,9,10],'Les notes de l’accord « mystique » de Scriabine (Prométhée, 1910) : par tons dont une note est remplacée par la sixte.'),
  blues:S('Blues',G6,BLUES,'Pentatonique mineure plus la « blue note » (quinte diminuée) : six notes. La hauteur réelle des blue notes est fluctuante, entre les degrés.'),
  bebopDominant:S('Bebop dominante',G6,[0,2,4,5,7,9,10,11],'Mixolydien plus la septième majeure de passage : huit notes, pour que les croches placent les notes de l’accord sur les temps (Barry Harris).'),
  diminishedWH:S('Diminuée ton–demi-ton',G6,[0,2,3,5,6,8,9,11],'Octatonique commençant par un ton. Mode 2 de Messiaen ; chère à Rimski-Korsakov, Stravinsky, Bartók. Se répète tous les trois demi-tons.'),
  diminishedHW:S('Diminuée demi-ton–ton',G6,MESSIAEN2,'Octatonique commençant par un demi-ton : la gamme des accords de dominante altérés en jazz. Même ensemble que ton–demi-ton, décalé.'),
  augmented:S('Augmentée',G6,[0,3,4,7,8,11],'Hexatonique alternant tierce mineure et demi-ton : deux accords augmentés entrelacés. Se répète toutes les tierces majeures.'),
  petrushka:S('Hexatonique « Petrouchka »',G6,[0,1,4,6,7,10],'Deux accords majeurs à un triton de distance (do et fa♯) : l’« accord de Petrouchka » de Stravinsky (1911), étalé en gamme.'),
  messiaen1:S('Messiaen 1',G6,WHOLE,'Premier mode à transpositions limitées : par tons. Deux transpositions seulement (Technique de mon langage musical, 1944).'),
  messiaen2:S('Messiaen 2',G6,MESSIAEN2,'Deuxième mode : demi-ton–ton répété, trois transpositions. Le plus utilisé par Messiaen.'),
  messiaen3:S('Messiaen 3',G6,[0,2,3,4,6,7,8,10,11],'Troisième mode : ton, demi-ton, demi-ton, répété trois fois ; neuf notes, quatre transpositions.'),
  messiaen4:S('Messiaen 4',G6,[0,1,2,5,6,7,8,11],'Quatrième mode : demi-ton, demi-ton, tierce mineure, demi-ton, répété ; huit notes, six transpositions.'),
  messiaen5:S('Messiaen 5',G6,[0,1,5,6,7,11],'Cinquième mode : demi-ton, tierce majeure, demi-ton, répété ; six notes, six transpositions.'),
  messiaen6:S('Messiaen 6',G6,[0,2,4,5,6,8,10,11],'Sixième mode : ton, ton, demi-ton, demi-ton, répété ; huit notes, six transpositions.'),
  messiaen7:S('Messiaen 7',G6,[0,1,2,3,5,6,7,8,9,11],'Septième mode : quatre demi-tons puis un ton, répété ; dix notes, six transpositions. Le plus chromatique des sept.'),
  // Tempéraments et intonations.
  pythagorean:S('Pythagoricien',G7,fifths(701.955,[-4,-3,-2,-1,0,1,2,3,4,5,6,7]),'Douze notes par quintes pures (3:2) : tierces majeures larges (408 ¢), quintes justes sauf la quinte du loup. Référence des traités médiévaux.'),
  justMajor:S('Juste majeur (5-limite)',G7,cents([0,203.91,386.31,498.04,701.96,884.36,1088.27]),'Gamme de Zarlino : rapports 9/8, 5/4, 4/3, 3/2, 5/3, 15/8. Tierces pures (386 ¢), mais deux tailles de ton (204 et 182 ¢).'),
  meantone:S('Mésotonique quart de comma',G7,fifths(696.578,[-3,-2,-1,0,1,2,3,4,5,6,7,8]),'Douze notes par quintes réduites d’un quart de comma syntonique (696,6 ¢) : tierces majeures pures. Tempérament des claviers de la Renaissance au XVIIIe siècle ; chaîne mi♭–sol♯.'),
  werckmeister3:S('Werckmeister III',G7,cents([0,90.225,192.18,294.135,390.225,498.045,588.27,696.09,792.18,888.27,996.09,1092.18]),'Tempérament inégal d’Andreas Werckmeister (1691) : quatre quintes réduites d’un quart de comma pythagoricien, les autres pures. Toutes les tonalités jouables, chacune avec sa couleur.'),
  harmonics8:S('Série harmonique 8→16',G7,harmonics(8,16),'Harmoniques 8 à 15 ramenés sur une octave (notes = 1200·log2(k/8) ¢) : ton 204, tierce 386, 11e harmonique à 551 ¢, septième naturelle 969 ¢.'),
  harmonics16:S('Série harmonique 16→32',G7,harmonics(16,32),'Harmoniques 16 à 31 : seize degrés inégaux, de plus en plus serrés vers l’aigu. Le monde des cors naturels et des partiels de cloche.'),
  // Hors octave.
  bohlenPierce:S('Bohlen-Pierce',G8,edo(13,19.01955),'Treize degrés égaux dans la tritave (3:1, 1902 ¢) au lieu de l’octave : pas de 146 ¢. Proposée par Heinz Bohlen (1972) et John Pierce ; sonne naturellement avec des timbres à harmoniques impairs.',19.01955),
  carlosAlpha:S('Alpha (Carlos)',G8,steps(.78,15),'Échelle de Wendy Carlos (1986) : pas de 78 ¢, sans octave, qui approche très bien tierce, quinte et septième naturelle. Quinze degrés ici (période 11,7 demi-tons).',11.7),
  carlosBeta:S('Bêta (Carlos)',G8,steps(.638,19),'Pas de 63,8 ¢ (Wendy Carlos) : 18,8 pas par octave, qui n’est donc jamais atteinte exactement. Dix-neuf degrés ici (période 12,12 demi-tons).',12.122),
  carlosGamma:S('Gamma (Carlos)',G8,steps(.351,34),'Pas de 35,1 ¢ (Wendy Carlos) : échelle très fine qui approche les intervalles justes de près. Trente-quatre degrés (période 11,93 demi-tons).',11.934),
  edo19:S('19-EDO (complète)',G8,edo(19),'Dix-neuf degrés égaux par octave (63,2 ¢) : tierces mineures presque pures, dièses et bémols distincts. Défendue dès le XVIe siècle (Salinas) ; Yasser, Mandelbaum au XXe.'),
  edo19dia:S('19-EDO · diatonique',G8,edo(19,12).filter((_,i)=>[0,3,6,8,11,14,17].includes(i)),'Majeur pris dans 19-EDO : tons de 3 pas (189 ¢), demi-tons de 2 pas (126 ¢). Les mêmes notes, légèrement déplacées.'),
  edo31:S('31-EDO (complète)',G8,edo(31),'Trente et un degrés égaux (38,7 ¢) : approximation très fidèle du mésotonique quart de comma, étendue à toutes les tonalités (Huygens, Fokker).'),
  edo31dia:S('31-EDO · diatonique',G8,edo(31,12).filter((_,i)=>[0,5,10,13,18,23,28].includes(i)),'Majeur pris dans 31-EDO : tons de 5 pas (194 ¢), demi-tons de 3 pas (116 ¢). Tierces quasi pures.'),
  edo7:S('7-EDO',G8,edo(7),'Sept degrés égaux (171 ¢). Des mesures sur certains instruments thaïlandais en approchent, mais l’égalité stricte est une idéalisation discutée ; à prendre comme repère, non comme description.'),
  // Gammes étranges (inventions Archéophone : la règle fait la gamme).
  goldenRatio:S('Nombre d’or',G9,fold(Array.from({length:8},(_,i)=>i*1.6180339887)),'Invention Archéophone : on empile φ ≈ 1,618 demi-ton huit fois, chaque hauteur ramenée dans l’octave. Les intervalles ne se referment jamais sur eux-mêmes.'),
  fibonacci:S('Fibonacci',G9,fold([0,1,2,4,7,12,20,33,54,88]),'Invention Archéophone : intervalles successifs 1, 1, 2, 3, 5, 8, 13, 21, 34 demi-tons, cumulés puis ramenés dans l’octave et dédoublonnés : huit degrés.'),
  commas:S('Commas',G9,steps(.235,12),'Invention Archéophone : douze degrés espacés de 23,5 ¢ (un comma pythagoricien) ; la « période » n’est que 2,82 demi-tons. Un micro-escalier plus qu’une gamme.',2.82),
  siren:S('Sirène',G9,steps(.5,24),'Les vingt-quatre quarts de ton de l’octave. Tout tracé devient un glissando en marches d’escalier.'),
  primes:S('Premiers',G9,[2,3,5,7,11],'Invention Archéophone : les degrés sont les nombres premiers 2, 3, 5, 7, 11 en demi-tons, sur une période de 13. La fondamentale (1, non premier) est absente : le degré 0 sonne un ton au-dessus.',13),
  piDigits:S('Décimales de π',G9,fold([0,3,4,8,9,14,23]),'Invention Archéophone : 3, 1, 4, 1, 5, 9 cumulés depuis la fondamentale (3, 4, 8, 9, 14, 23) puis ramenés dans l’octave : sept degrés.'),
  spiral:S('Spirale',G9,fold(Array.from({length:10},(_,i)=>i**1.3)),'Invention Archéophone : notes = i^1,3 pour i de 0 à 9 ; les trois dernières dépassent l’octave et y sont repliées, d’où des degrés très serrés près du bas.'),
  tides:S('Marées',G9,[0,1.3,2.9,4.4,6.1,7.7,9.2,10.8],'Invention Archéophone : huit degrés aux intervalles irréguliers (1,3 à 1,7 demi-ton), inspirés du rythme d’une marée semi-diurne qui n’est jamais tout à fait régulière. Aucune tradition derrière : une image.'),
  flint:S('Silex',G9,[0,.4,3.1,3.6,7.2,7.9,11.5],'Invention Archéophone : « éclats » groupés par paires serrées (0 et 0,4 ; 3,1 et 3,6 ; 7,2 et 7,9) puis un degré isolé à 11,5. Des battements courts entre voisins.'),
  // Chimères : modes rassemblés.
  dorianHijaz:S('Dorien ∪ Hijaz',G10,union(DORIAN,HIJAZ),'Union des degrés du dorien et de hijaz : neuf notes, où ♭2 et 3 cohabitent avec 2 et ♭3. Chimère Archéophone.'),
  rastMajor:S('Rast ∪ Majeur',G10,union(RAST,MAJOR),'Union de rast et du majeur : la tierce neutre (3,5) côtoie la tierce majeure, la septième neutre la sensible. Chimère Archéophone.'),
  bhairavPhrygian:S('Bhairav ∪ Phrygien',G10,union(BHAIRAV,PHRYGIAN),'Union de bhairav (intonation juste) et du phrygien tempéré : les degrés voisins (1 et 1,12 ; 7 et 7,02…) donnent des battements. Chimère Archéophone.'),
  slendroPenta:S('Slendro ∪ Pentatonique',G10,union(SLENDRO,PENTA.map(v=>v+1)),'Slendro javanais et pentatonique mineure décalée d’un demi-ton : deux pentatoniques entrelacées, dix degrés. Chimère Archéophone.'),
  messiaenBlues:S('Messiaen 2 ∪ Blues',G10,union(MESSIAEN2,BLUES),'Union de l’octatonique demi-ton–ton et de la gamme blues : neuf notes, il ne manque que 2, 8 et 11. Chimère Archéophone.'),
  chromatic:S('Tout chromatique',G10,edo(12),'Les douze demi-tons : aucune note exclue, le rayon du tracé devient une hauteur presque continue.'),
  microtonal24:S('Tout microtonal 24',G10,edo(24),'Les vingt-quatre quarts de ton, comme « Sirène », rangés ici parmi les chimères Archéophone : l’union de toutes les gammes à quart de ton.'),
  bayatiDorian:S('Alternance Bayati/Dorien',G10,alternance(DORIAN,BAYATI),'Degrés pairs du dorien, degrés impairs de bayati. Les deux modes partagent leurs degrés pairs : le résultat coïncide avec bayati ; la règle vaut pour d’autres couples. Chimère Archéophone.')
  ,
  // Chine : les cinq rotations du wǔshēng.
  gong:S('Gōng 宮',G11,GONG,'Rotation de la pentatonique anhémitonique (sans demi-ton) chinoise : les cinq tons gōng 宮, shāng 商, jué 角, zhǐ 徵, yǔ 羽 servent tour à tour de finale. Finale gōng : 0, 2, 4, 7, 9. Associé traditionnellement, par la cosmologie corrélative des cinq phases, à la terre et au centre. Le Guanzi (chapitre « Diyuan ») décrit une dérivation des cinq tons par longueurs de corde (ajout et retrait alternés d’un tiers) ; texte de la période des Royaumes combattants, compilation plus tardive.'),
  shang:S('Shāng 商',G11,rot(GONG,1),'Rotation de la pentatonique anhémitonique (sans demi-ton) chinoise : les cinq tons gōng 宮, shāng 商, jué 角, zhǐ 徵, yǔ 羽 servent tour à tour de finale. Finale sur le 2e degré de gōng. Associé traditionnellement au métal, à l’automne et à l’ouest (cinq phases). Le Guanzi (chapitre « Diyuan ») décrit une dérivation des cinq tons par longueurs de corde (ajout et retrait alternés d’un tiers) ; texte de la période des Royaumes combattants, compilation plus tardive.'),
  jue:S('Jué 角',G11,rot(GONG,2),'Rotation de la pentatonique anhémitonique (sans demi-ton) chinoise : les cinq tons gōng 宮, shāng 商, jué 角, zhǐ 徵, yǔ 羽 servent tour à tour de finale. Finale sur le 3e degré de gōng. Associé traditionnellement au bois, au printemps et à l’est (cinq phases). Le Guanzi (chapitre « Diyuan ») décrit une dérivation des cinq tons par longueurs de corde (ajout et retrait alternés d’un tiers) ; texte de la période des Royaumes combattants, compilation plus tardive.'),
  zhi:S('Zhǐ 徵',G11,rot(GONG,3),'Rotation de la pentatonique anhémitonique (sans demi-ton) chinoise : les cinq tons gōng 宮, shāng 商, jué 角, zhǐ 徵, yǔ 羽 servent tour à tour de finale. Finale sur le 4e degré de gōng. Associé traditionnellement au feu, à l’été et au sud (cinq phases). Le Guanzi (chapitre « Diyuan ») décrit une dérivation des cinq tons par longueurs de corde (ajout et retrait alternés d’un tiers) ; texte de la période des Royaumes combattants, compilation plus tardive.'),
  yu:S('Yǔ 羽',G11,rot(GONG,4),'Rotation de la pentatonique anhémitonique (sans demi-ton) chinoise : les cinq tons gōng 宮, shāng 商, jué 角, zhǐ 徵, yǔ 羽 servent tour à tour de finale. Finale sur le 5e degré de gōng. Associé traditionnellement à l’eau, à l’hiver et au nord (cinq phases). Le Guanzi (chapitre « Diyuan ») décrit une dérivation des cinq tons par longueurs de corde (ajout et retrait alternés d’un tiers) ; texte de la période des Royaumes combattants, compilation plus tardive.'),
  // Japon : chaque nom en kanji, rōmaji et traduction.
  yoOnkai:S('Yō onkai 陽音階 · gamme yō',G12,[0,2,5,7,9],'Yō onkai 陽音階 (« gamme yō », de yō 陽, le versant lumineux) : pentatonique sans demi-ton, associée aux chants populaires min’yō 民謡 (« chants du peuple »). La paire yō / in vient d’une théorie de la fin du XIXe siècle (Uehara Rokushirō 上原六四郎) ; elle simplifie des pratiques plus variées.'),
  inOnkai:S('In onkai · Miyako-bushi 陰音階・都節 · gamme in / mode de la capitale',G12,[0,1,5,7,8],'In onkai 陰音階 (« gamme in », de in 陰, le versant sombre), appelée aussi miyako-bushi 都節 (« mode de la capitale ») : pentatonique à demi-tons, liée à la musique urbaine de koto 箏 (« cithare ») et de shamisen 三味線 (« luth à trois cordes ») de l’époque d’Edo 江戸 (Edo, ancien nom de Tōkyō). Le nom miyako-bushi vient de l’analyse en tétracordes de Koizumi Fumio 小泉文夫.'),
  insen:S('Insen 陰旋 · mode in',G12,[0,1,5,7,10],'Insen 陰旋 (« mode in ») : variante du in onkai 陰音階 (« gamme in ») où le dernier degré est une septième mineure au lieu d’une sixte mineure ; certains auteurs y voient la forme ascendante du mode in. Cette forme figure surtout dans des recueils de gammes occidentaux, à prendre comme repère.'),
  // Amériques.
  nativeFlute:S('Flûte amérindienne · pentatonique mineure',G13,PENTA,'Accord des flûtes à bloc d’artisanat moderne (dites « flûtes amérindiennes ») : pentatonique mineure 1, ♭3, 4, 5, ♭7. Les flûtes historiques n’étaient pas standardisées : les trous espacés à la largeur des doigts donnaient des intervalles propres à chaque instrument. Aucune gamme historique unique n’est donc proposée ici.'),
  andes:S('Andes · pentatonique',G13,PENTA,'Pentatonique des Andes, prise sur sa finale mineure (le relatif mineur de la pentatonique majeure) : 1, ♭3, 4, 5, ♭7. Fréquente dans le répertoire de la kena (flûte droite à encoche) et du siku (flûte de Pan en deux rangées). Accords réels variables selon les instruments et les régions.'),
  siku:S('Siku · ira / arka',G13,alternance(ARKA,IRA),'Chimère Archéophone : le siku andin répartit les notes d’une gamme sur deux rangées de tuyaux, ira et arka, souvent tenues par deux musiciens qui alternent leurs notes (technique du hoquet) ; la mélodie n’existe que dans leur dialogue. Ici, les degrés impairs viennent d’une rangée et les pairs de l’autre, recomposés par alternance en une gamme diatonique mineure. La répartition et l’accord exacts varient selon les modèles.'),
  // Islande.
  tvisongur:S('Lydien islandais (tvísöngur)',G14,LYDIAN,'Lydien (quarte augmentée) employé dans le tvísöngur, chant islandais à deux voix ; les voix y avancent largement en quintes parallèles.'),
  // Mésopotamie : noms d’accordage, rotations diatoniques reconstruites.
  isartum:S('išartum',G15,MAJOR,'Rotation retenue ici : ionien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  kitmum:S('kitmum',G15,MINOR,'Rotation retenue ici : éolien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  embubum:S('embūbum',G15,DORIAN,'Rotation retenue ici : dorien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  pitum:S('pītum',G15,PHRYGIAN,'Rotation retenue ici : phrygien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  nidQablim:S('nīd qablim',G15,MIXO,'Rotation retenue ici : mixolydien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  nisTuhrim:S('nīš tuḫrim',G15,LOCRIAN,'Rotation retenue ici : locrien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.'),
  qablitum:S('qablītum',G15,LYDIAN,'Rotation retenue ici : lydien. Noms d’accordage attestés sur des tablettes cunéiformes (vers 1800–1000 av. n. è.) ; leur équivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations à des divinités parfois citées ne sont pas attestées sur ces tablettes.')
};
