"use strict";
/* Versos: un al dia i, els diumenges, un poema sencer.
   id, llengua, autor, títol, any, v (el fragment), t (traducció al català, si cal), n (nota), p (poema sencer), pt (la seva traducció).
   Textos contrastats amb Viquitexts; als antics en català s'ha regularitzat la grafia. Traduccions literals fetes per a l'app.
   Per afegir-ne, posa una línia més amb un id nou: no canviïs els que ja hi ha. */
const VERSOS=[
/* ---- català ---- */
{id:'c01',l:'ca',a:'Ausiàs March',o:'Veles e vents',y:'segle XV',v:`Veles e vents han mos desigs complir,
faent camins dubtosos per la mar.`,n:'March era cavaller i va navegar amb la flota d\'Alfons el Magnànim. Vol tornar amb la dona que estima, però tem que ella ja l\'hagi oblidat. Raimon ho va convertir en cançó.'},
{id:'c02',l:'ca',a:'Jordi de Sant Jordi',o:'Estramps',y:'segle XV',v:`Jus lo front port vostra bella semblança,
de què mon cors nit e jorn fa gran festa.`,n:'«Jus lo front» vol dir sota el front: porta la imatge d\'ella gravada al cap, i diu que hi serà fins i tot després de mort. «Estramps» són versos sense rima.'},
{id:'c03',l:'ca',a:'Ramon Llull',o:'Cant de Ramon',y:'cap al 1300',v:`Vull morir en pèlag d'amor.`,n:'«Pèlag» és mar profund. Llull tenia uns setanta anys i feia balanç d\'una vida dedicada a convèncer reis i papes que gairebé mai li van fer cas.'},
{id:'c04',l:'ca',a:'Joan Roís de Corella',o:'Balada de la garsa i l\'esmerla',y:'segle XV',v:`Ab los peus verds, los ulls e celles negres,
pennatge blanc, he vista una garsa,
sola, sens par, de les altres esparsa,
que del mirar mos ulls resten alegres.`,n:'La garsa és la dona que mira de lluny: única i separada de totes les altres. Corella era teòleg a València, i un dels grans prosistes del segle.'},
{id:'c05',l:'ca',a:'Bonaventura Carles Aribau',o:'La pàtria',y:'1833',v:`Adéu-siau, turons, per sempre adéu-siau.`,n:'Aribau l\'escriu des de Madrid, enyorant el Montseny. És el poema que se sol posar com a inici simbòlic de la Renaixença.'},
{id:'c06',l:'ca',a:'Jacint Verdaguer',o:'L\'emigrant',y:'segle XIX',v:`Dolça Catalunya,
pàtria del meu cor,
quan de tu s'allunya
d'enyorança es mor.`,n:'Verdaguer va ser capellà de vaixell i va veure marxar molta gent cap a Amèrica. Amb música d\'Amadeu Vives es va fer cançó popular.'},
{id:'c07',l:'ca',a:'Jacint Verdaguer',o:'Los dos campanars, epíleg de Canigó',y:'cap al 1900',v:`Lo que un segle bastí, l'altre ho aterra,
mes resta sempre el monument de Déu.`,n:'Parlen els campanars de Sant Martí i de Sant Miquel de Cuixà, aleshores en ruïnes. El monument que resta és la muntanya.'},
{id:'c08',l:'ca',a:'Miquel Costa i Llobera',o:'El pi de Formentor',y:'segle XIX',v:`Mon cor estima un arbre! Més vell que l'olivera,
més poderós que el roure, més verd que el taronger.`,n:'L\'arbre creix sobre un penya-segat de Mallorca i lluita contra el vent. Costa hi veu el que voldria ser: arrelat, sol i mirant enlaire.'},
{id:'c09',l:'ca',a:'Joan Alcover',o:'La Balanguera',y:'segle XX',v:`La Balanguera misteriosa,
com una aranya d'art subtil,
buida que buida sa filosa,
de nostra vida treu el fil.`,n:'Filadora i destí alhora, com les Parques de la mitologia. Amb música d\'Amadeu Vives, és l\'himne oficial de Mallorca des del 1996.'},
{id:'c10',l:'ca',a:'Joan Maragall',o:'Oda a Espanya',y:'1898',v:`Escolta, Espanya, la veu d'un fill
que et parla en llengua no castellana.`,n:'Escrita l\'any de la pèrdua de Cuba i les Filipines. Comença demanant ser escoltat i acaba amb un «Adéu, Espanya!».'},
{id:'c11',l:'ca',a:'Joan Maragall',o:'Oda nova a Barcelona',y:'1909',v:`Tal com ets, tal te vull, ciutat mala.`,n:'La va començar abans de la Setmana Tràgica i la va acabar després, amb esglésies cremades i ferits als carrers. Estima la ciutat amb tots els defectes a la vista.'},
{id:'c12',l:'ca',a:'Joan Maragall',o:'L\'ametller',y:'segle XX',v:`Veig un ametller florit.`,n:'Una sola imatge: l\'arbre que floreix quan encara fa fred i s\'arrisca abans que ningú. Maragall en deia la «paraula viva»: dir-ho com surt, sense adornar-ho.'},
{id:'c13',l:'ca',a:'Joan Salvat-Papasseit',o:'Tot l\'enyor de demà',y:'1921',v:`Ara que estic al llit
malalt,
estic força content.
Demà m'aixecaré potser,
i heus aquí el que m'espera.`,n:'Tenia tuberculosi i va morir als trenta anys. El poema és la llista del que l\'espera quan es llevi: places plenes de llum, tanques amb flors, la noia que porta la llet.'},
{id:'c14',l:'ca',a:'Joan Salvat-Papasseit',o:'Nocturn per a acordió',y:'1925',v:`Vosaltres no sabeu
què és
guardar fusta al moll.`,n:'Ell ho sabia: havia estat vigilant nocturn al port de Barcelona. És dels primers grans poemes catalans sobre la feina i el fred de debò.'},
{id:'c15',l:'ca',a:'Joan Maragall',o:'Excelsior',y:'1895',v:`Vigila, esperit, vigila,
no perdis mai el teu nord,
no et deixis dur a la tranquil·la
aigua mansa de cap port.`,n:'«Excelsior» és llatí: més amunt. Un manifest contra l\'acomodament: el que compta és navegar, no arribar.',p:`Vigila, esperit, vigila,
no perdis mai el teu nord,
no et deixis dur a la tranquil·la
aigua mansa de cap port.

Gira, gira els ulls enlaire,
no miris les platges ruïns,
dóna el front en el gran aire,
sempre, sempre mar endins.

Sempre amb les veles suspeses
del cel al mar transparent,
sempre entorn aigües esteses
que es moguin eternament.

Fuig-ne de la terra immoble,
fuig dels horitzons mesquins:
sempre al mar, al gran mar noble;
sempre, sempre mar endins.

Fora terres, fora platja,
oblida't de tot regrés:
no s'acaba el teu viatge,
no s'acabarà mai més...`},
{id:'c16',l:'ca',a:'Joan Alcover',o:'Desolació',y:'1909',v:`Jo só l'esqueix d'un arbre, esponerós ahir,
que als segadors feia ombra a l'hora de la sesta.`,n:'Quan el va publicar ja havia perdut la dona i dos fills; després en perdria dos més. L\'arbre tallat és ell.',p:`Jo só l'esqueix d'un arbre, esponerós ahir,
que als segadors feia ombra a l'hora de la sesta;
mes branques, una a una, va rompre la tempesta,
i el llamp, fins a la terra, ma soca migpartí.

Brots de migrades fulles coronen el bocí
obert i sens entranyes, que de la soca resta;
cremar he vist ma llenya; com fumerol de festa,
al cel he vist anar-se'n la millor part de mi.

I l'amargor de viure xucla ma arrel esclava,
i sent brostar les fulles i sent pujar la saba,
i m'aida a esperar l'hora de caure un sol conhort.

Cada ferida mostra la pèrdua d'una branca;
sens jo, res parlaria de la meitat que em manca;
jo visc sols per a plànyer lo que de mi s'és mort.`},
{id:'c17',l:'ca',a:'Joan Maragall',o:'La vaca cega',y:'1893',v:`Topant de cap en una i altra soca,
avançant d'esma pel camí de l'aigua,
se'n ve la vaca tota sola. És cega.`,n:'Maragall la va veure a Sant Joan de les Abadesses. No la compadeix ni en treu cap lliçó: només la mira fins al final.',p:`Topant de cap en una i altra soca,
avançant d'esma pel camí de l'aigua,
se'n ve la vaca tota sola. És cega.
D'un cop de roc llençat amb massa traça,
el bailet va desfer-li un ull, i en l'altre
se li ha posat un tel: la vaca és cega.
Ve a abeurar-se a la font com ans solia,
mes no amb el ferm posat d'altres vegades
ni amb ses companyes, no: ve tota sola.
Ses germanes, pels cingles, per les comes,
pel silenci dels prats i en la ribera,
fan sonar l'esquellot, mentres pasturen
l'herba fresca a l'atzar... Ella cauria.
Topa de morro en l'esmolada pica
i recula afrontada; però torna,
i abaixa el cap a l'aigua, i beu calmosa.
Beu poc, sens gaire set. Després aixeca
al cel, enorme, l'embanyada testa
amb un gran gesto tràgic; parpelleja
sobre les mortes nines, i se'n torna
orfe de llum sota del sol que crema,
vacil·lant pels camins inoblidables,
brandant llànguidament la llarga cua.`},
{id:'c18',l:'ca',a:'Joan Salvat-Papasseit',o:'Res no és mesquí',y:'1921',v:`Res no és mesquí
ni cap hora és isarda,
ni és fosca la ventura de la nit.`,n:'«Isarda» vol dir aspra, feréstega. L\'escriu un home pobre i malalt: per això l\'alegria no sona ingènua, sinó decidida.',p:`Res no és mesquí
ni cap hora és isarda,
ni és fosca la ventura de la nit.
I la rosada és clara
que el sol surt i s'ullprèn
i té delit del bany:
que s'emmiralla el llit de tota cosa feta.

Res no és mesquí,
i tot ric com el vi i la galta colrada.
I l'onada del mar sempre riu,
Primavera d'hivern — Primavera d'istiu.
I tot és Primavera:
i tota fulla, verda eternament.

Res no és mesquí,
perquè els dies no passen;
i no arriba la mort ni si l'heu demanada.
I si l'heu demanada us dissimula un clot
perquè per tornar a néixer necessiteu morir.
I no som mai un plor
sinó un somriure fi
que es dispersa com grills de taronja.

Res no és mesquí,
perquè la cançó canta en cada bri de cosa.
— Avui, demà i ahir
s'esfullarà una rosa:
i a la verge més jove li vindrà llet al pit.`},
/* ---- castellà ---- */
{id:'s01',l:'es',a:'Jorge Manrique',o:'Coplas por la muerte de su padre',y:'segle XV',v:`Recuerde el alma dormida,
avive el seso y despierte
contemplando
cómo se pasa la vida,
cómo se viene la muerte
tan callando.`,n:'«Recuerde» volia dir desperti\'s. Manrique va escriure les coples després de la mort del pare, i ell mateix va morir poc després en combat.'},
{id:'s02',l:'es',a:'Jorge Manrique',o:'Coplas por la muerte de su padre',y:'segle XV',v:`Nuestras vidas son los ríos
que van a dar en la mar.`,n:'El vers segueix «que es el morir». Els rius grans i els petits, quan hi arriben, són iguals: tant hi fa ser ric com jornaler.'},
{id:'s03',l:'es',a:'Garcilaso de la Vega',o:'Soneto V',y:'publicat el 1543',v:`Escrito está en mi alma vuestro gesto,
y cuanto yo escribir de vos deseo;
vos sola lo escribisteis, yo lo leo.`,n:'Ell no inventa res: només llegeix el que ella li ha escrit a dins. Garcilaso va portar el sonet italià al castellà, i va morir soldat, als trenta i escaig.'},
{id:'s04',l:'es',a:'Juan de la Cruz',o:'Noche oscura',y:'segle XVI',v:`En una noche oscura,
con ansias, en amores inflamada,
¡oh dichosa ventura!,
salí sin ser notada
estando ya mi casa sosegada.`,n:'Parla de l\'ànima que busca Déu, amb les paraules d\'una noia que s\'escapa de nit per trobar l\'amant. Ell mateix s\'havia escapat d\'una cel·la.'},
{id:'s05',l:'es',a:'Teresa de Jesús',o:'Vivo sin vivir en mí',y:'segle XVI',v:`Vivo sin vivir en mí,
y tan alta vida espero.`,n:'El vers següent és famós: «que muero porque no muero». Teresa va fundar disset convents, i la Inquisició li va revisar els llibres.'},
{id:'s06',l:'es',a:'Fray Luis de León',o:'Vida retirada',y:'segle XVI',v:`¡Qué descansada vida
la del que huye el mundanal ruido
y sigue la escondida
senda por donde han ido
los pocos sabios que en el mundo han sido!`,n:'Va passar gairebé cinc anys a la presó de la Inquisició, en part per haver traduït el Càntic dels càntics. «Mundanal ruido» ve d\'aquí.'},
{id:'s07',l:'es',a:'Luis de Góngora',o:'Letrilla',y:'1581',v:`Ande yo caliente
y ríase la gente.`,n:'La cara alegre del poeta més difícil del barroc: que els altres persegueixin tresors, ell vol foc, castanyes i pa tou.'},
{id:'s08',l:'es',a:'Francisco de Quevedo',o:'Letrilla satírica',y:'segle XVII',v:`Poderoso caballero
es don Dinero.`,n:'Neix a les Índies, mor a Espanya i l\'enterren a Gènova: en tres versos, el viatge de la plata americana fins als banquers.'},
{id:'s09',l:'es',a:'Lope de Vega',o:'Desmayarse, atreverse, estar furioso',y:'1602',v:`Creer que un cielo en un infierno cabe.`,n:'El sonet és una llista de contradiccions per definir l\'amor, i acaba així: «Quien lo probó lo sabe».'},
{id:'s10',l:'es',a:'Sor Juana Inés de la Cruz',o:'Redondillas',y:'segle XVII',v:`Hombres necios que acusáis
a la mujer, sin razón,
sin ver que sois la ocasión
de lo mismo que culpáis.`,n:'Una monja mexicana amb una de les biblioteques més grans d\'Amèrica. El bisbe de Puebla li va retreure que es dediqués tant a les lletres profanes; ella va respondre amb una carta que encara es llegeix.'},
{id:'s11',l:'es',a:'Gustavo Adolfo Bécquer',o:'Rima LIII',y:'segle XIX',v:`Volverán las oscuras golondrinas
en tu balcón sus nidos a colgar.`,n:'Tot torna, menys aquelles orenetes que els havien vist junts. Les Rimas es van publicar quan ell ja era mort, gràcies als amics.'},
{id:'s12',l:'es',a:'Gustavo Adolfo Bécquer',o:'Rima XXIII',y:'segle XIX',v:`Por una mirada, un mundo;
por una sonrisa, un cielo;
por un beso... ¡yo no sé
qué te diera por un beso!`,n:'És el poema sencer. Bécquer va sonar nou perquè feia el contrari dels romàntics de l\'època: poc soroll i paraules de cada dia.'},
{id:'s13',l:'es',a:'José de Espronceda',o:'Canción del pirata',y:'1835',v:`Con diez cañones por banda,
viento en popa, a toda vela.`,n:'El pirata no obeeix ningú i la seva llei és la mar. Espronceda havia fundat una societat secreta als quinze anys i va viure exiliat.'},
{id:'s14',l:'es',a:'Rosalía de Castro',o:'En las orillas del Sar',y:'1884',v:`Dicen que no hablan las plantas, ni las fuentes, ni los pájaros,
ni el onda con sus rumores, ni con su brillo los astros;
lo dicen, pero no es cierto.`,n:'A continuació, la natura murmura: «Ahí va la loca, soñando». Ella ho sent, i no pensa deixar de somiar.'},
{id:'s15',l:'es',a:'Rubén Darío',o:'Canción de otoño en primavera',y:'1905',v:`Juventud, divino tesoro,
¡ya te vas para no volver!
Cuando quiero llorar, no lloro...
y a veces lloro sin querer...`,n:'Tenia trenta-vuit anys. El nicaragüenc va canviar la música del vers en castellà, i mitja Espanya es va posar a escriure com ell.'},
{id:'s16',l:'es',a:'Antonio Machado',o:'Retrato, de Campos de Castilla',y:'1912',v:`Mi infancia son recuerdos de un patio de Sevilla
y un huerto claro donde madura el limonero.`,n:'Quan va morir a Cotlliure el 1939, fugint de la guerra, a la butxaca de l\'abric li van trobar un últim vers sobre els dies blaus i el sol de la infantesa.'},
{id:'s17',l:'es',a:'Federico García Lorca',o:'Romance sonámbulo',y:'1928',v:`Verde que te quiero verde.
Verde viento. Verdes ramas.
El barco sobre la mar
y el caballo en la montaña.`,n:'Ningú no sap del tot què passa en aquest romanç, i Lorca deia que ell tampoc. El verd hi és desig i mort alhora.'},
{id:'s18',l:'es',a:'Alfonsina Storni',o:'Tú me quieres blanca',y:'1918',v:`Tú me quieres alba,
me quieres de espumas,
me quieres de nácar.`,n:'Contra l\'home que ho ha viscut tot i la vol pura. Storni era mare soltera a l\'Argentina del 1918, i ho deia ben alt.'},
{id:'s19',l:'es',a:'Francisco de Quevedo',o:'Amor constante más allá de la muerte',y:'segle XVII',v:`Serán ceniza, mas tendrá sentido;
polvo serán, mas polvo enamorado.`,n:'La mort guanya, però no del tot: les venes i el moll de l\'os es faran pols, i aquella pols encara estimarà.',p:`Cerrar podrá mis ojos la postrera
sombra que me llevare el blanco día,
y podrá desatar esta alma mía
hora a su afán ansioso lisonjera;

mas no, de esa otra parte, en la ribera,
dejará la memoria, en donde ardía:
nadar sabe mi llama el agua fría,
y perder el respeto a ley severa.

Alma a quien todo un dios prisión ha sido,
venas que humor a tanto fuego han dado,
medulas que han gloriosamente ardido,

su cuerpo dejará, no su cuidado;
serán ceniza, mas tendrá sentido;
polvo serán, mas polvo enamorado.`},
{id:'s20',l:'es',a:'Rubén Darío',o:'Lo fatal',y:'1905',v:`Dichoso el árbol, que es apenas sensitivo,
y más la piedra dura, porque ésa ya no siente.`,n:'L\'arbre i la pedra tenen sort perquè no saben res. El poema es va quedant sense aire: els últims versos són cada cop més curts.',p:`Dichoso el árbol, que es apenas sensitivo,
y más la piedra dura, porque ésa ya no siente,
pues no hay dolor más grande que el dolor de ser vivo,
ni mayor pesadumbre que la vida consciente.

Ser y no saber nada, y ser sin rumbo cierto,
y el temor de haber sido y un futuro terror...
Y el espanto seguro de estar mañana muerto,
y sufrir por la vida y por la sombra y por

lo que no conocemos y apenas sospechamos,
y la carne que tienta con sus frescos racimos,
y la tumba que aguarda con sus fúnebres ramos,
¡y no saber a dónde vamos,
ni de dónde venimos!`},
{id:'s21',l:'es',a:'José Martí',o:'Versos sencillos, XXXIX',y:'1891',v:`Cultivo una rosa blanca
en julio como en enero.`,n:'Dóna la rosa a l\'amic i també a qui li fa mal. Dels Versos sencillos ve bona part de la lletra més coneguda de «Guantanamera».',p:`Cultivo una rosa blanca
en julio como en enero,
para el amigo sincero
que me da su mano franca.

Y para el cruel que me arranca
el corazón con que vivo,
cardo ni ortiga cultivo;
cultivo la rosa blanca.`},
{id:'s22',l:'es',a:'Antonio Machado',o:'Proverbios y cantares, XXIX',y:'1912',v:`Caminante, no hay camino:
se hace camino al andar.`,n:'Serrat hi va posar música el 1969, i potser per això el sabem de memòria. L\'última imatge sol passar desapercebuda: el rastre que deixa un vaixell desapareix.',p:`Caminante, son tus huellas
el camino, y nada más;
caminante, no hay camino:
se hace camino al andar.
Al andar se hace camino,
y al volver la vista atrás
se ve la senda que nunca
se ha de volver a pisar.
Caminante, no hay camino,
sino estelas en la mar.`},
/* ---- anglès ---- */
{id:'e01',l:'en',a:'William Shakespeare',o:'Sonnet 116',y:'1609',v:`Let me not to the marriage of true minds
Admit impediments.`,t:'Que jo no posi mai cap impediment a la unió de dos esperits fidels.',n:'Un dels textos més llegits als casaments. Hi diu que l\'amor que canvia quan troba canvis no és amor.'},
{id:'e02',l:'en',a:'John Donne',o:'Holy Sonnet 10',y:'1633',v:`Death, be not proud, though some have called thee
Mighty and dreadful.`,t:'Mort, no siguis orgullosa, encara que alguns t\'hagin dit poderosa i terrible.',n:'Li parla de tu, com qui posa algú al seu lloc: només és un son curt, i depèn de l\'atzar i dels reis. L\'última que morirà és ella.'},
{id:'e03',l:'en',a:'Andrew Marvell',o:'To His Coy Mistress',y:'1681',v:`But at my back I always hear
Time's wingèd chariot hurrying near.`,t:'Però darrere meu sento sempre el carro alat del temps, que s\'acosta amb pressa.',n:'Si tinguéssim tot el temps del món, li diu, t\'admiraria els ulls durant cent anys. Però no el tenim.'},
{id:'e04',l:'en',a:'Robert Herrick',o:'To the Virgins, to Make Much of Time',y:'1648',v:`Gather ye rosebuds while ye may,
Old time is still a-flying.`,t:'Colliu les roses mentre pugueu: el vell temps no para de volar.',n:'El «carpe diem» en versió anglesa. És el poema que llegeixen a la primera classe de Dead Poets Society.'},
{id:'e05',l:'en',a:'William Blake',o:'Auguries of Innocence',y:'1803',v:`To see a World in a Grain of Sand
And a Heaven in a Wild Flower.`,t:'Veure un món en un gra de sorra i un cel en una flor silvestre.',n:'Blake era gravador i imprimia ell mateix els seus llibres. Aquest poema es va quedar en un manuscrit i es va publicar quan feia dècades que era mort.'},
{id:'e06',l:'en',a:'William Blake',o:'The Tyger',y:'1794',v:`Tyger Tyger, burning bright,
In the forests of the night.`,t:'Tigre, tigre, que crems lluent als boscos de la nit.',n:'La pregunta del poema: qui va fer el xai, va fer també el tigre? Blake no la contesta.'},
{id:'e07',l:'en',a:'William Wordsworth',o:'I Wandered Lonely as a Cloud',y:'1807',v:`I wandered lonely as a cloud
That floats on high o'er vales and hills.`,t:'Vagava sol com un núvol que sura damunt de valls i turons.',n:'No anava sol: hi havia la seva germana Dorothy, que va descriure aquells narcisos al diari. Ell en va fer el poema dos anys després.'},
{id:'e08',l:'en',a:'Samuel Taylor Coleridge',o:'The Rime of the Ancient Mariner',y:'1798',v:`Water, water, every where,
Nor any drop to drink.`,t:'Aigua, aigua per tot arreu, i ni una gota per beure.',n:'El mariner ha matat un albatros sense motiu, i el vaixell es queda aturat enmig de l\'oceà.'},
{id:'e09',l:'en',a:'Lord Byron',o:'She Walks in Beauty',y:'1815',v:`She walks in beauty, like the night
Of cloudless climes and starry skies.`,t:'Camina envoltada de bellesa, com la nit dels països sense núvols i dels cels estrellats.',n:'L\'endemà de veure en una festa la dona del seu cosí, vestida de dol amb lluentons. El normal era comparar la bellesa amb el sol, no amb la nit.'},
{id:'e10',l:'en',a:'Percy Bysshe Shelley',o:'Ode to the West Wind',y:'1820',v:`O, Wind,
If Winter comes, can Spring be far behind?`,t:'Oh vent, si arriba l\'hivern, pot ser gaire lluny la primavera?',n:'El va escriure en un bosc prop de Florència, una tarda de tempesta. Demana al vent que escampi les seves paraules com si fossin llavors.'},
{id:'e11',l:'en',a:'John Keats',o:'Endymion',y:'1818',v:`A thing of beauty is a joy for ever.`,t:'Una cosa bella és una alegria per sempre.',n:'La crítica va destrossar el llibre. Keats va morir de tuberculosi als vint-i-cinc anys, convençut que ningú no el recordaria.'},
{id:'e12',l:'en',a:'Elizabeth Barrett Browning',o:'Sonnets from the Portuguese, 43',y:'1850',v:`How do I love thee? Let me count the ways.`,t:'Com t\'estimo? Deixa\'m comptar-ne les maneres.',n:'No tradueix res del portuguès: era una excusa perquè els sonets, escrits per al seu marit, no semblessin tan personals.'},
{id:'e13',l:'en',a:'Emily Brontë',o:'No Coward Soul Is Mine',y:'1846',v:`No coward soul is mine,
No trembler in the world's storm-troubled sphere.`,t:'No és covarda, la meva ànima, ni tremola en aquest món sacsejat per la tempesta.',n:'L\'autora de Cims borrascosos. Va morir als trenta anys. Aquest poema el van llegir a l\'enterrament d\'Emily Dickinson.'},
{id:'e14',l:'en',a:'Alfred Tennyson',o:'Ulysses',y:'1842',v:`To strive, to seek, to find, and not to yield.`,t:'Lluitar, buscar, trobar i no cedir.',n:'Ulisses ja és vell, ja és a casa i s\'hi avorreix: vol tornar a salpar. És l\'últim vers del poema.'},
{id:'e15',l:'en',a:'Alfred Tennyson',o:'In Memoriam, 27',y:'1850',v:`'Tis better to have loved and lost
Than never to have loved at all.`,t:'Val més haver estimat i perdut que no haver estimat mai.',n:'Gairebé tothom creu que parla d\'una ruptura. Parla del seu millor amic, Arthur Hallam, mort de cop als vint-i-dos anys.'},
{id:'e16',l:'en',a:'Edgar Allan Poe',o:'A Dream Within a Dream',y:'1849',v:`All that we see or seem
Is but a dream within a dream.`,t:'Tot el que veiem o semblem és només un somni dins d\'un somni.',n:'A la segona part és a la platja, amb sorra a la mà que se li escola entre els dits i no pot retenir ni un gra.'},
{id:'e17',l:'en',a:'Walt Whitman',o:'Song of Myself',y:'1855',v:`Do I contradict myself?
Very well then I contradict myself,
(I am large, I contain multitudes.)`,t:'Que em contradic? Doncs molt bé, em contradic. (Soc gran, continc multituds.)',n:'Whitman es va pagar ell mateix el primer Leaves of Grass, sense rima ni mètrica fixa. Va anar ampliant el llibre fins que va morir.'},
{id:'e18',l:'en',a:'Emily Dickinson',o:'I\'m nobody! Who are you?',y:'publicat el 1891',v:`I'm nobody! Who are you?
Are you nobody, too?`,t:'No soc ningú! I tu, qui ets? Tampoc no ets ningú?',n:'I continua: que avorrit, ser algú, dient el teu nom tot el dia a un aiguamoll que t\'admira. En vida va publicar molt pocs poemes de gairebé mil vuit-cents.'},
{id:'e19',l:'en',a:'Emily Dickinson',o:'Because I could not stop for Death',y:'publicat el 1890',v:`Because I could not stop for Death –
He kindly stopped for me.`,t:'Com que jo no em podia aturar per la Mort, ella, amable, es va aturar per mi.',n:'La mort hi arriba com un pretendent educat, amb carruatge i sense pressa, i passen junts per davant de l\'escola i dels camps.'},
{id:'e20',l:'en',a:'William Ernest Henley',o:'Invictus',y:'1888',v:`I am the master of my fate:
I am the captain of my soul.`,t:'Soc l\'amo del meu destí, soc el capità de la meva ànima.',n:'El va escriure a l\'hospital, després que li amputessin una cama i mentre lluitava per salvar l\'altra. Mandela el recitava a la presó.'},
{id:'e21',l:'en',a:'Percy Bysshe Shelley',o:'Ozymandias',y:'1818',v:`"My name is Ozymandias, king of kings:
Look on my works, ye Mighty, and despair!"`,t:'«Em dic Ozymandias, rei de reis: mireu les meves obres, poderosos, i desespereu!»',n:'Ozymandias és el nom grec de Ramsès II. Va néixer d\'un concurs amb un amic: tots dos havien d\'escriure un sonet sobre el mateix tema.',p:`I met a traveller from an antique land
Who said: Two vast and trunkless legs of stone
Stand in the desert. Near them, on the sand,
Half sunk, a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them and the heart that fed:
And on the pedestal these words appear:
"My name is Ozymandias, king of kings:
Look on my works, ye Mighty, and despair!"
Nothing beside remains. Round the decay
Of that colossal wreck, boundless and bare
The lone and level sands stretch far away.`,pt:`Vaig trobar un viatger d'una terra antiga
que em va dir: dues cames de pedra, immenses i sense tors,
s'alcen al desert. A prop, a la sorra,
mig enfonsat, hi ha un rostre trencat, i les celles arrufades,
el llavi arrugat i el menyspreu de qui mana amb fredor
diuen que l'escultor va llegir bé aquelles passions
que encara sobreviuen, gravades en coses sense vida,
a la mà que les va imitar i al cor que les alimentava.
I al pedestal hi ha aquestes paraules:
«Em dic Ozymandias, rei de reis:
mireu les meves obres, poderosos, i desespereu!»
Res més no en queda. Al voltant de la ruïna
d'aquella resta colossal, sense límits i nua,
la sorra solitària i plana s'estén fins molt lluny.`},
{id:'e22',l:'en',a:'William Shakespeare',o:'Sonnet 18',y:'1609',v:`Shall I compare thee to a summer's day?
Thou art more lovely and more temperate.`,t:'T\'he de comparar amb un dia d\'estiu? Tu ets més amable i més suau.',n:'El truc és al final: l\'estiu s\'acaba, però tu no, perquè ets dins d\'aquest poema. Quatre-cents anys després, li continuem donant la raó.',p:`Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date:

Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd;
And every fair from fair sometime declines,
By chance, or nature's changing course untrimm'd;

But thy eternal summer shall not fade,
Nor lose possession of that fair thou ow'st,
Nor shall death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st;

So long as men can breathe, or eyes can see,
So long lives this, and this gives life to thee.`,pt:`T'he de comparar amb un dia d'estiu?
Tu ets més amable i més suau:
vents aspres sacsegen els brots tendres de maig,
i l'estiu té un termini massa curt.

De vegades l'ull del cel brilla massa fort,
i sovint se li enfosqueix la cara d'or;
i tot el que és bell deixa algun dia de ser-ho,
per atzar o perquè la natura canvia.

Però el teu estiu etern no es marcirà,
ni perdrà la bellesa que és teva,
ni la mort presumirà que vagues per la seva ombra,
quan en versos eterns creixis amb el temps.

Mentre algú respiri i hi hagi ulls que hi vegin,
viurà aquest poema, i et donarà vida.`},
{id:'e23',l:'en',a:'Emily Dickinson',o:'"Hope" is the thing with feathers',y:'publicat el 1891',v:`"Hope" is the thing with feathers
That perches in the soul.`,t:'L\'esperança és aquella cosa amb plomes que es posa a l\'ànima.',n:'L\'esperança és un ocell que canta sense lletra i no demana res a canvi, ni en els pitjors moments.',p:`"Hope" is the thing with feathers
That perches in the soul,
And sings the tune without the words,
And never stops at all,

And sweetest in the gale is heard;
And sore must be the storm
That could abash the little bird
That kept so many warm.

I've heard it in the chillest land,
And on the strangest sea;
Yet, never, in extremity,
It asked a crumb of me.`,pt:`L'esperança és aquella cosa amb plomes
que es posa a l'ànima,
i canta la melodia sense la lletra,
i no para mai,

i enmig del vendaval és quan sona més dolça;
i molt forta hauria de ser la tempesta
que pogués acovardir l'ocellet
que ha donat escalf a tanta gent.

L'he sentit a la terra més glaçada
i al mar més estrany;
però mai, ni en el pitjor moment,
no m'ha demanat ni una engruna.`},
{id:'e24',l:'en',a:'W. B. Yeats',o:'He Wishes for the Cloths of Heaven',y:'1899',v:`I have spread my dreams under your feet;
Tread softly because you tread on my dreams.`,t:'He estès els meus somnis als teus peus; trepitja amb cura, que trepitges els meus somnis.',n:'Yeats va estimar tota la vida Maud Gonne, que li va dir que no quan li va demanar casar-se, més d\'una vegada.',p:`Had I the heavens' embroidered cloths,
Enwrought with golden and silver light,
The blue and the dim and the dark cloths
Of night and light and the half light,
I would spread the cloths under your feet:
But I, being poor, have only my dreams;
I have spread my dreams under your feet;
Tread softly because you tread on my dreams.`,pt:`Si tingués les teles brodades del cel,
treballades amb llum d'or i de plata,
les teles blaves, les tènues i les fosques
de la nit, de la llum i de la mitja llum,
estendria aquestes teles als teus peus:
però soc pobre i només tinc els meus somnis;
he estès els meus somnis als teus peus;
trepitja amb cura, que trepitges els meus somnis.`},
{id:'e25',l:'en',a:'Christina Rossetti',o:'Remember',y:'1862',v:`Better by far you should forget and smile
Than that you should remember and be sad.`,t:'Molt millor que oblidis i somriguis que no pas que recordis i estiguis trist.',n:'Comença demanant que la recordi i acaba deixant-lo lliure d\'oblidar-la. El va escriure amb dinou anys.',p:`Remember me when I am gone away,
Gone far away into the silent land;
When you can no more hold me by the hand,
Nor I half turn to go yet turning stay.
Remember me when no more day by day
You tell me of our future that you planned:
Only remember me; you understand
It will be late to counsel then or pray.
Yet if you should forget me for a while
And afterwards remember, do not grieve:
For if the darkness and corruption leave
A vestige of the thoughts that once I had,
Better by far you should forget and smile
Than that you should remember and be sad.`,pt:`Recorda'm quan me n'hagi anat,
lluny, a la terra del silenci;
quan ja no em puguis agafar la mà
ni jo, mig girada per marxar, em quedi.
Recorda'm quan ja no m'expliquis, dia a dia,
el futur que havies planejat per a nosaltres:
només recorda'm; ja entens
que serà tard per aconsellar o pregar.
Però si m'oblides una estona
i després em recordes, no pateixis:
perquè si la fosca i la terra deixen
algun rastre del que jo pensava,
molt millor que oblidis i somriguis
que no pas que recordis i estiguis trist.`},
/* ---- francès ---- */
{id:'f01',l:'fr',a:'François Villon',o:'Ballade des dames du temps jadis',y:'1461',v:`Mais où sont les neiges d'antan ?`,t:'Però on són les neus d\'antany?',n:'Pregunta on són les dones famoses del passat i es respon amb aquesta tornada. Villon, lladre i poeta, va desaparèixer després de salvar-se de la forca.'},
{id:'f02',l:'fr',a:'Pierre de Ronsard',o:'Mignonne, allons voir si la rose',y:'1553',v:`Mignonne, allons voir si la rose
Qui ce matin avait déclose...`,t:'Bonica, anem a veure si la rosa que aquest matí s\'havia obert...',n:'Quan hi arriben, la rosa ja s\'ha marcit, i ell n\'aprofita la lliçó. Els escolars francesos l\'aprenen de memòria.'},
{id:'f03',l:'fr',a:'Pierre de Ronsard',o:'Sonnets pour Hélène',y:'1578',v:`Quand vous serez bien vieille, au soir, à la chandelle...`,t:'Quan sereu ben vella, al vespre, a la llum de l\'espelma...',n:'Ella filarà i dirà: Ronsard em cantava quan era bonica. És una declaració d\'amor i una petita venjança.'},
{id:'f04',l:'fr',a:'Joachim du Bellay',o:'Les Regrets, 31',y:'1558',v:`Heureux qui, comme Ulysse, a fait un beau voyage.`,t:'Feliç qui, com Ulisses, ha fet un bon viatge.',n:'Era a Roma treballant per a un cardenal i s\'enyorava. Prefereix el seu poblet del Loira als palaus de marbre.'},
{id:'f05',l:'fr',a:'Louise Labé',o:'Sonnet VIII',y:'1555',v:`Je vis, je meurs ; je me brûle et me noie ;
J'ai chaud extrême en endurant froidure.`,t:'Visc, moro; em cremo i m\'ofego; tinc molta calor mentre passo fred.',n:'Filla i dona de cordillers de Lió, va publicar els seus versos amb un pròleg que animava les dones a escriure.'},
{id:'f06',l:'fr',a:'Jean de La Fontaine',o:'Le Lièvre et la Tortue',y:'1668',v:`Rien ne sert de courir ; il faut partir à point.`,t:'No serveix de res córrer: cal sortir a temps.',n:'La llebre i la tortuga d\'Isop, en vers. La moralina és al principi, i en francès s\'ha quedat com a refrany.'},
{id:'f07',l:'fr',a:'Alphonse de Lamartine',o:'Le Lac',y:'1820',v:`Ô temps, suspends ton vol ! et vous, heures propices,
Suspendez votre cours !`,t:'Oh temps, atura el vol! I vosaltres, hores favorables, atureu el vostre curs!',n:'Torna sol al llac on havia estat amb Julie Charles, que estava massa malalta per anar-hi i va morir poc després.'},
{id:'f08',l:'fr',a:'Alphonse de Lamartine',o:'L\'Isolement',y:'1820',v:`Un seul être vous manque, et tout est dépeuplé.`,t:'Us falta una sola persona, i tot queda despoblat.',n:'Assegut a la muntanya, mira un paisatge preciós que ja no li diu res. Un vers que es diu sovint en els comiats.'},
{id:'f09',l:'fr',a:'Marceline Desbordes-Valmore',o:'Les Roses de Saadi',y:'1860',v:`J'ai voulu ce matin te rapporter des roses ;
Mais j'en avais tant pris dans mes ceintures closes
Que les nœuds trop serrés n'ont pu les contenir.`,t:'Aquest matí t\'he volgut portar roses; però n\'havia agafat tantes a la faixa que els nusos, massa plens, no les han pogut retenir.',n:'Les roses cauen al mar i només en queda l\'olor al vestit. Verlaine la va incloure entre els seus «poetes maleïts».'},
{id:'f10',l:'fr',a:'Alfred de Musset',o:'La Nuit de mai',y:'1835',v:`Rien ne nous rend si grands qu'une grande douleur.`,t:'Res no ens fa tan grans com un gran dolor.',n:'Acabava de trencar amb George Sand després d\'un viatge a Venècia que va anar fatal. Ho diu la Musa, per convence\'l que escrigui.'},
{id:'f11',l:'fr',a:'Victor Hugo',o:'L\'Expiation',y:'1853',v:`Waterloo ! Waterloo ! Waterloo ! morne plaine !`,t:'Waterloo! Waterloo! Waterloo! Plana ombrívola!',n:'Hugo és a l\'exili per haver-se oposat a Napoleó III, i recorda la derrota de l\'oncle per ridiculitzar el nebot.'},
{id:'f12',l:'fr',a:'Gérard de Nerval',o:'El Desdichado',y:'1854',v:`Je suis le ténébreux, — le veuf, — l'inconsolé,
Le prince d'Aquitaine à la tour abolie.`,t:'Soc el tenebrós, el vidu, el desconsolat, el príncep d\'Aquitània de la torre abolida.',n:'El títol és en castellà i vol dir el dissortat. T. S. Eliot en va copiar un vers al final de La terra gastada.'},
{id:'f13',l:'fr',a:'Charles Baudelaire',o:'L\'Homme et la Mer',y:'1857',v:`Homme libre, toujours tu chériras la mer !`,t:'Home lliure, sempre estimaràs el mar!',n:'El mar és un mirall: ningú no coneix el fons de l\'un ni de l\'altre, i tots dos en guarden el secret.'},
{id:'f14',l:'fr',a:'Charles Baudelaire',o:'L\'Invitation au voyage',y:'1857',v:`Là, tout n'est qu'ordre et beauté,
Luxe, calme et volupté.`,t:'Allà tot és ordre i bellesa, luxe, calma i plaer.',n:'La tornada d\'un viatge que potser no faran mai. Matisse va treure d\'aquí el títol d\'un dels seus quadres.'},
{id:'f15',l:'fr',a:'Charles Baudelaire',o:'Recueillement',y:'segle XIX',v:`Sois sage, ô ma Douleur, et tiens-toi plus tranquille.`,t:'Tingues seny, dolor meu, i estigues més tranquil.',n:'Parla al dolor com a una criatura cansada: li agafa la mà i se l\'emporta lluny de la gent mentre es fa de nit.'},
{id:'f16',l:'fr',a:'Paul Verlaine',o:'Ariettes oubliées, III',y:'1874',v:`Il pleure dans mon cœur
Comme il pleut sur la ville.`,t:'Plora dins del meu cor com plou sobre la ciutat.',n:'Joc entre «pleure» i «pleut»: ho diu com si plorar fos un fenomen del temps. El pitjor, acaba dient, és no saber per què.'},
{id:'f17',l:'fr',a:'Paul Verlaine',o:'Art poétique',y:'1884',v:`De la musique avant toute chose.`,t:'La música, per damunt de tot.',n:'La recepta de Verlaine: versos de síl·labes senars, matís en lloc de color, i torçar el coll a l\'eloqüència.'},
{id:'f18',l:'fr',a:'Arthur Rimbaud',o:'Roman',y:'1870',v:`On n'est pas sérieux, quand on a dix-sept ans.`,t:'Ningú no és seriós, amb disset anys.',n:'Ell en tenia quinze quan ho va escriure. Als vint i escaig va deixar la poesia per sempre i va acabar de comerciant a l\'Àfrica.'},
{id:'f19',l:'fr',a:'Arthur Rimbaud',o:'L\'Éternité',y:'1872',v:`Elle est retrouvée.
Quoi ? — L'Éternité.
C'est la mer allée
Avec le soleil.`,t:'L\'hem retrobada. Què? L\'eternitat. És el mar que se n\'ha anat amb el sol.',n:'Una posta de sol en quatre versos. Godard els fa sentir al final de Pierrot le fou.'},
{id:'f20',l:'fr',a:'Stéphane Mallarmé',o:'Brise marine',y:'1866',v:`La chair est triste, hélas ! et j'ai lu tous les livres.`,t:'La carn és trista, ai!, i ja he llegit tots els llibres.',n:'Vol fugir en vaixell, encara que hi hagi tempestes. Era professor d\'anglès a províncies i acabava de ser pare.'},
{id:'f21',l:'fr',a:'Victor Hugo',o:'Demain, dès l\'aube',y:'1856',v:`Demain, dès l'aube, à l'heure où blanchit la campagne,
Je partirai. Vois-tu, je sais que tu m'attends.`,t:'Demà, a trenc d\'alba, a l\'hora que els camps blanquegen, marxaré. Ho veus, sé que m\'esperes.',n:'Sembla una cita d\'amor fins a l\'última estrofa. La seva filla Léopoldine s\'havia ofegat al Sena als dinou anys.',p:`Demain, dès l'aube, à l'heure où blanchit la campagne,
Je partirai. Vois-tu, je sais que tu m'attends.
J'irai par la forêt, j'irai par la montagne.
Je ne puis demeurer loin de toi plus longtemps.

Je marcherai les yeux fixés sur mes pensées,
Sans rien voir au dehors, sans entendre aucun bruit,
Seul, inconnu, le dos courbé, les mains croisées,
Triste, et le jour pour moi sera comme la nuit.

Je ne regarderai ni l'or du soir qui tombe,
Ni les voiles au loin descendant vers Harfleur,
Et quand j'arriverai, je mettrai sur ta tombe
Un bouquet de houx vert et de bruyère en fleur.`,pt:`Demà, a trenc d'alba, a l'hora que els camps blanquegen,
marxaré. Ho veus, sé que m'esperes.
Aniré pel bosc, aniré per la muntanya.
No puc quedar-me més temps lluny de tu.

Caminaré amb els ulls fixos en els meus pensaments,
sense veure res de fora, sense sentir cap soroll,
sol, desconegut, amb l'esquena corbada i les mans plegades,
trist, i el dia per a mi serà com la nit.

No miraré ni l'or del vespre que cau
ni les veles que baixen lluny, cap a Harfleur,
i quan arribi, posaré a la teva tomba
un ram de grèvol verd i de bruc florit.`},
{id:'f22',l:'fr',a:'Paul Verlaine',o:'Chanson d\'automne',y:'1866',v:`Les sanglots longs
Des violons
De l'automne
Blessent mon cœur
D'une langueur
Monotone.`,t:'Els llargs sanglots dels violins de la tardor em fereixen el cor amb una languidesa monòtona.',n:'La ràdio de Londres en va emetre aquests versos el juny del 1944: eren el senyal per a la Resistència que el desembarcament arribava.',p:`Les sanglots longs
Des violons
De l'automne
Blessent mon cœur
D'une langueur
Monotone.

Tout suffocant
Et blême, quand
Sonne l'heure,
Je me souviens
Des jours anciens
Et je pleure ;

Et je m'en vais
Au vent mauvais
Qui m'emporte
Deçà, delà,
Pareil à la
Feuille morte.`,pt:`Els llargs sanglots
dels violins
de la tardor
em fereixen el cor
amb una languidesa
monòtona.

Tot sufocat
i pàl·lid, quan
toca l'hora,
recordo
els dies antics
i ploro;

i me'n vaig
amb el vent dolent
que se m'emporta
d'aquí cap allà,
igual que una
fulla morta.`},
{id:'f23',l:'fr',a:'Arthur Rimbaud',o:'Sensation',y:'1870',v:`Par les soirs bleus d'été, j'irai dans les sentiers,
Picoté par les blés, fouler l'herbe menue.`,t:'Els vespres blaus d\'estiu aniré pels senders, picotejat pel blat, a trepitjar l\'herba menuda.',n:'Quinze anys i ganes de marxar. Aquell mateix estiu es va escapar de casa.',p:`Par les soirs bleus d'été, j'irai dans les sentiers,
Picoté par les blés, fouler l'herbe menue :
Rêveur, j'en sentirai la fraîcheur à mes pieds.
Je laisserai le vent baigner ma tête nue !

Je ne parlerai pas, je ne penserai rien :
Mais l'amour infini me montera dans l'âme,
Et j'irai loin, bien loin, comme un bohémien
Par la Nature, — heureux comme avec une femme.`,pt:`Els vespres blaus d'estiu aniré pels senders,
picotejat pel blat, a trepitjar l'herba menuda:
somiador, en sentiré la frescor als peus.
Deixaré que el vent em banyi el cap nu!

No parlaré, no pensaré en res:
però l'amor infinit em pujarà a l'ànima,
i me n'aniré lluny, ben lluny, com un bohemi,
per la natura, feliç com amb una dona.`},
{id:'f24',l:'fr',a:'Charles Baudelaire',o:'L\'Albatros',y:'1859',v:`Ses ailes de géant l'empêchent de marcher.`,t:'Les seves ales de gegant no el deixen caminar.',n:'L\'ocell que al cel és un rei, a coberta fa riure els mariners. Baudelaire hi veu el poeta, que no encaixa a terra.',p:`Souvent, pour s'amuser, les hommes d'équipage
Prennent des albatros, vastes oiseaux des mers,
Qui suivent, indolents compagnons de voyage,
Le navire glissant sur les gouffres amers.

À peine les ont-ils déposés sur les planches,
Que ces rois de l'azur, maladroits et honteux,
Laissent piteusement leurs grandes ailes blanches
Comme des avirons traîner à côté d'eux.

Ce voyageur ailé, comme il est gauche et veule !
Lui, naguère si beau, qu'il est comique et laid !
L'un agace son bec avec un brûle-gueule,
L'autre mime, en boitant, l'infirme qui volait !

Le Poëte est semblable au prince des nuées
Qui hante la tempête et se rit de l'archer ;
Exilé sur le sol au milieu des huées,
Ses ailes de géant l'empêchent de marcher.`,pt:`Sovint, per divertir-se, els mariners
agafen albatros, grans ocells de mar
que segueixen, indolents companys de viatge,
el vaixell que llisca sobre els abismes amargs.

Tot just els han deixat a coberta,
aquests reis de l'atzur, maldestres i avergonyits,
deixen llastimosament les grans ales blanques
arrossegant-se al costat com si fossin rems.

Aquest viatger alat, que maldestre i flàccid!
Ell, abans tan bonic, que còmic i lleig!
L'un li empipa el bec amb una pipa,
l'altre imita, coixejant, l'invàlid que volava!

El poeta s'assembla al príncep dels núvols
que freqüenta la tempesta i es riu de l'arquer;
exiliat a terra enmig dels crits de burla,
les seves ales de gegant no el deixen caminar.`},
{id:'f25',l:'fr',a:'Guillaume Apollinaire',o:'Le Pont Mirabeau',y:'1912',v:`Vienne la nuit sonne l'heure
Les jours s'en vont je demeure`,t:'Que vingui la nit, que toqui l\'hora; els dies se\'n van i jo em quedo.',n:'Evoca la ruptura amb la pintora Marie Laurencin. Va treure tota la puntuació del llibre quan ja era a la impremta.',p:`Sous le pont Mirabeau coule la Seine
Et nos amours
Faut-il qu'il m'en souvienne
La joie venait toujours après la peine

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

Les mains dans les mains restons face à face
Tandis que sous
Le pont de nos bras passe
Des éternels regards l'onde si lasse

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

L'amour s'en va comme cette eau courante
L'amour s'en va
Comme la vie est lente
Et comme l'Espérance est violente

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

Passent les jours et passent les semaines
Ni temps passé
Ni les amours reviennent
Sous le pont Mirabeau coule la Seine

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure`,pt:`Sota el pont Mirabeau corre el Sena
i els nostres amors
cal que me'n recordi
l'alegria venia sempre després de la pena

Que vingui la nit, que toqui l'hora
els dies se'n van i jo em quedo

Amb les mans a les mans quedem-nos cara a cara
mentre sota
el pont dels nostres braços passa
l'onada tan cansada de les mirades eternes

Que vingui la nit, que toqui l'hora
els dies se'n van i jo em quedo

L'amor se'n va com aquesta aigua que corre
l'amor se'n va
que lenta és la vida
i que violenta l'esperança

Que vingui la nit, que toqui l'hora
els dies se'n van i jo em quedo

Passen els dies i passen les setmanes
ni el temps passat
ni els amors no tornen
sota el pont Mirabeau corre el Sena

Que vingui la nit, que toqui l'hora
els dies se'n van i jo em quedo`}
];
