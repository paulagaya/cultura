"use strict";
/* ============ IMATGES ============
   FOTOS: fitxers lliures de Wikimedia Commons ('c' al final: es veu sencera, sense retallar).
   DIB: dibuixos propis, en un marc de 400×260. També surten si la foto no carrega. */
const FOTOS={
mus1:'Roerich_Rite_of_Spring.jpg',mus3:'Steinway_Vienna_002.JPG',mus6:'Frontespizio_Cello_Suite.png',mus8:'Etherwave_Theremin_Kit.jpg',mus9:'Caisse_claire.jpg',mus10:'Shure_mikrofon_55S.jpg',
cin1:'Cinematograph_Lumiere_advertisement_1895.jpg',cin12:'Briefcase-photo.jpg',
his2:['1346-1353_spread_of_the_Black_Death_in_Europe_map.svg','c'],his3:'Dancingplague2_(alt).jpg',his4:'Jan_Brueghel_the_Younger,_Satire_on_Tulip_Mania,_c._1640.jpg',his5:'Emu_1_-_Tidbinbilla.jpg',his6:'Rosetta_Stone.JPG',his7:'Peniscola_from_the_beach._Year_1985.jpg',his8:'La_Canadenca_barcelona-1919-11.jpg',his9:'Berlinermauer.jpg',his11:'Regaining_the_Provincial_City_Anqing2.jpg',his12:'P1050763_Louvre_code_Hammurabi_face_rwk.JPG',his13:'Ancientlibraryalex.jpg',his14:'Landsgemeinde_Glarus,_2009.jpg',
esp3:['Fosbury_Flop_English.gif','c'],esp4:'Arch_of_Constantine_(Rome)_-_South_side,_from_Via_triumphalis.jpg',esp5:'Universityofbath_indoor_tennis_courts_arp.jpg',esp6:'Gele_Trui_Cancellara_2015_-_voorkant.jpg',esp8:'Stade_olympique_Montréal_2026.jpg',
geo1:['Mercator_projection_Square.JPG','c'],geo2:'Mir_Space_Station_viewed_from_Endeavour_during_STS-89.jpg',geo3:'Gemeentehuis_Baarle-Hertog.jpg',geo4:['Topographic_Map_of_Bir_Tawil.png','c'],geo5:'BeringSt-close-VE.jpg',geo6:'Sahara_satellite_hires.jpg',geo7:'Mt._Everest_from_Gokyo_Ri_November_5,_2012.jpg',geo9:'Canal_do_Cassiquiare.jpg',geo10:['Antarctica_(orthographic_projection).svg','c'],
bio1:'Webs180130-rat.jpg',bio2:'Turritopsis_dohrnii.jpg',bio3:['SEM_image_of_Milnesium_tardigradum_in_active_state_-_journal.pone.0045682.g001-2_(white_background).png','c'],bio4:'Octopus2.jpg',bio6:['Materno-fetal_microchimerism.svg','c'],bio7:'Physarum_polycephalum_plasmodium.jpg',bio8:'Axolotl_ganz.jpg',bio9:'Ophiocordyceps_unilateralis.png',bio10:'Elysia-chlorotica-body.jpg',bio11:'Limulus_polyphemus_(aq.).jpg',bio12:'Toxoplasma_gondii_tachy.jpg',bio13:'Saltmine_Sta_Pola_Alacant.jpg',bio14:'Lábrido_limpiador_común_(Labroides_dimidiatus),_mar_Rojo,_Egipto,_2023-04-17,_DD_90.jpg',
art1:'Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg',art2:'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg',art3:'Lapis-lazuli_hg.jpg',art4:'Antike_Polychromie_1.jpg',art5:'Bundesarchiv_Bild_183-H25224,_Guernica,_Ruinen.jpg',art6:'Artemisia_Gentileschi_-_Judith_Beheading_Holofernes_-_WGA8563.jpg',
lle1:'Mount_Tambora_Volcano,_Sumbawa_Island,_Indonesia.jpg',lle2:'British_Museum_Flood_Tablet.jpg',lle3:'Prague_(6365119737).jpg',lle4:'Plaça_del_Diamant.JPG',lle6:'Title_page_first_edition_Don_Quijote.jpg',
fil1:'Platon_Cave_Sanraedam_1604.jpg',fil4:'Muzeum_MHD,_tramvaje_T3_8084_a_6149,_zepředu.jpg',
eco2:'Rabelo_Douro_en–Porto.jpg',eco4:'Europäische_Zentralbank_-_European_Central_Bank_(19190136328)_(cropped).jpg',eco6:'British_Airways_Concorde_G-BOAC_03.jpg',
mon2:'UN-Sicherheitsrat_-_UN_Security_Council_-_New_York_City_-_2014_01_06.jpg',mon4:'Ever_Given_in_Suez_Canal_viewed_from_ISS_(cropped)_3_to_2.jpg',mon5:'Extreme_ultraviolet_lithography_tool.jpg'
};
/* l = línia, p = ple, a = accent de color, x = text */
const l=(d,w)=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+(w||6)+'" stroke-linecap="round" stroke-linejoin="round"/>',p=(d,o)=>'<path d="'+d+'" fill="currentColor" opacity="'+(o||1)+'"/>',a=d=>'<path d="'+d+'" fill="var(--ac)"/>',
 c=(x,y,r,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(o==='a'?'var(--ac)':'currentColor')+'" opacity="'+(o==='a'?1:o||1)+'"/>',o=(x,y,r,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="'+(w||6)+'"/>',
 x=(t,X,Y,s,k)=>'<text x="'+X+'" y="'+Y+'" font-size="'+s+'" font-weight="700" text-anchor="middle" font-family="ui-serif,Georgia,serif" fill="'+(k?'var(--ac)':'currentColor')+'">'+t+'</text>',R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 ona=(y,h,n)=>'M40 '+y+R(n,i=>'q'+160/n+' '+(i%2?h:-h)+' '+320/n+' 0');
const DIB={
mus:o(160,130,80)+o(160,130,50,3)+c(160,130,24,'a')+c(160,130,5)+l('M300 40v110l-52 44'),
mus2:l('M70 190h260M70 165h260M70 140h260M70 115h260M70 90h260',3)+c(120,165,13)+l('M132 165V95')+c(175,152,13)+l('M187 152V82')+c(230,140,13,'a')+l('M242 140V70')+c(285,127,13)+l('M297 127V57'),
mus4:l(ona(85,50,4))+l(ona(185,50,8)),
mus5:o(170,130,95)+o(170,130,74,2)+o(170,130,58,2)+c(170,130,36,'a')+c(170,130,6)+l('M325 40v95l-62 60',8),
mus7:l('M60 120h190M250 120q50 0 80-45v110q-30-45-80-45H110q-30 0-30 30t30 30h90q30 0 30-30v-60')+l('M130 118V85M160 118V85M190 118V85')+c(130,80,8,'a')+c(160,80,8,'a')+c(190,80,8,'a'),
mus11:p('M150 95c-55-10-95 25-95 70s35 75 80 70c30-3 35-25 65-28 35-4 50-20 48-50-2-25-25-30-45-38-20-8-25-20-53-24z',.9)+c(148,163,24,'a')+l('M190 120L330 40M322 28l22 28',9)+l('M285 175q45-15 60 20M295 205q30-8 40 14',5),
cin:l('M70 105h190v110H70zM260 145l75-35v100l-75-35')+o(120,65,34)+o(205,65,34)+c(120,65,9,'a')+c(205,65,9,'a'),
cin2:R(3,i=>l('M'+(30+i*122)+' 60h96v140h-96z',5))+c(200,122,30,.9)+a('M50 150h56q0 30-28 30t-28-30z')+l('M62 135q6-10 0-20M80 135q6-10 0-20',4)+a('M322 180q-34-26-34-46a17 17 0 0 1 34-4 17 17 0 0 1 34 4q0 20-34 46z'),
cin3:l('M110 230V60q0-28 28-28h70q28 0 28 28v18')+p('M196 82h80l-10 26h-60z')+R(9,i=>l('M'+(208+i%3*28)+' '+(126+Math.floor(i/3)*32)+'v14',4))+a('M330 205q-16 20-16 32a16 16 0 0 0 32 0q0-12-16-32z'),
cin4:p('M125 60h120v110H125z',.9)+c(185,115,34,'a')+c(185,115,14)+l('M185 170l-55 70M185 170l55 70M185 170v70')+l('M245 100h40v20')+l('M150 60V38h50v22'),
cin5:R(2,i=>l('M'+(45+i*175)+' 85v130M'+(180+i*175)+' 130v85M'+(45+i*175)+' 185h135')+p('M'+(52+i*175)+' 145h122v34H'+(52+i*175)+'z',.75)+a('M'+(56+i*175)+' 118h42v24h-42z')),
cin6:p('M40 60h320v140H40z',.2)+R(3,i=>l('M'+(62+i*98)+' 90h80v80h-80z',5))+R(12,i=>p('M'+(50+i*26)+' 67h13v12h-13zM'+(50+i*26)+' 181h13v12h-13z'))+x('24',200,148,48,1),
cin7:l('M80 210V90M320 210V90M50 90h300M70 90q130-70 260 0M130 210V125h140v85')+c(200,170,22,'a')+R(8,i=>l('M'+(45+i*44)+' 20l-10 26',3)),
cin8:p('M95 95h150v90H95z',.9)+l('M245 125l60-30v90l-60-30')+c(170,140,26,'a')+l('M60 225L340 35',9)+l('M130 95V72h70v23'),
cin9:R(13,i=>l('M'+(50+i*25)+' '+(130-[8,16,30,20,50,95,75,100,60,34,40,18,8][i])+'v'+2*[8,16,30,20,50,95,75,100,60,34,40,18,8][i],i===7?12:9)),
cin10:c(200,118,72)+p('M20 140h150q20-22 50-14 20-14 45 2h115v20H20z')+a('M40 128h320l-20 12H40z')+l('M60 215h70M180 225h120',4),
cin11:R(7,i=>p('M'+(30+i*50)+' '+[150,90,120,40,100,70,135][i]+'h42V240h-42z',[.5,.8,.6,1,.7,.9,.5][i]))+a('M196 60h14v14h-14zM196 90h14v14h-14zM96 110h12v12H96zM296 92h12v12h-12z')+l('M20 178q180-50 360 0',4),
his:p('M80 70h240v24H80zM95 104h26v100H95zM160 104h26v100h-26zM225 104h26v100h-26zM280 104h26v100h-26zM75 212h250v18H75z')+a('M200 22l125 44H75z'),
his1:p('M20 225L130 75l110 150z')+p('M165 225l70-95 72 95z',.6)+c(315,75,38,'a')+l('M20 228h360',4),
his10:o(200,130,95)+o(200,130,60,3)+o(200,130,26,3)+l('M200 130l66-66',7)+c(150,95,8,'a')+c(170,185,8,'a')+c(245,165,8,'a')+c(230,60,8,'a')+c(122,140,8,'a'),
esp:o(200,130,85)+l('M115 130h170M200 45v170M140 70q60 60 0 120M260 70q-60 60 0 120',4)+c(330,60,14,'a'),
esp1:l('M50 215c70-10 40-90 100-90s30 60 90 50 40-110 110-110',7)+c(50,215,12)+c(350,65,14,'a')+x('42,195 km',200,45,34),
esp2:l('M90 55h220v140H90zM200 195v35M150 232h100')+x('24',200,162,104,1),
esp7:'<ellipse cx="200" cy="130" rx="160" ry="85" fill="none" stroke="currentColor" stroke-width="7"/><ellipse cx="200" cy="130" rx="95" ry="38" fill="none" stroke="currentColor" stroke-width="4"/><ellipse cx="200" cy="130" rx="127" ry="61" fill="none" stroke="var(--ac)" stroke-width="4" stroke-dasharray="10 9"/>'+x('60′',200,146,44),
esp9:p('M90 65h220v135H90z',.95)+'<text x="200" y="162" font-size="84" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="var(--ac)">261</text>'+c(105,80,6,'a')+c(295,80,6,'a')+c(105,185,6,'a')+c(295,185,6,'a'),
esp10:o(170,130,92)+o(170,130,62)+o(170,130,34)+c(170,130,14,'a')+l('M170 130L350 60M330 48l22 12-10 24',6),
geo:o(200,130,95)+l('M105 130h190M200 35v190M200 35q-75 95 0 190M200 35q75 95 0 190M120 80h160M120 180h160',4)+a('M250 45c-16 0-28 12-28 27 0 20 28 45 28 45s28-25 28-45c0-15-12-27-28-27z')+c(250,72,9),
geo8:x('5',80,165,110)+x('6',200,165,110,1)+x('7',320,165,110)+l('M50 205h300',4),
bio:l(ona(85,45,4))+l('M40 175'+R(4,i=>'q40 '+(i%2?-45:45)+' 80 0'))+R(9,i=>l('M'+(50+i*37)+' '+(i%2?112:98)+'v'+(i%2?38:64),4)),
bio5:c(200,130,48,.9)+R(12,i=>{const t=i*Math.PI/6,C=Math.cos(t),s=Math.sin(t);return l('M'+(200+52*C).toFixed()+' '+(130+52*s).toFixed()+'L'+(200+78*C).toFixed()+' '+(130+78*s).toFixed(),6)+c((200+86*C).toFixed(),(130+86*s).toFixed(),9,'a')}),
art:p('M200 40c-85 0-135 45-135 95s45 85 90 85c25 0 20-22 14-34-8-18 6-30 26-30h60c45 0 80-20 80-52 0-40-60-64-135-64z',.92)+c(130,105,15,'a')+c(185,78,15,'a')+c(245,85,15,'a')+c(115,155,15,'a'),
lle:p('M195 75q-60-32-140-18v140q80-14 140 18z',.9)+p('M205 75q60-32 140-18v140q-80-14-140 18z',.65)+a('M270 48h24v80l-12-13-12 13z'),
fil:o(200,130,70)+l('M175 110q0-26 26-26t26 24q0 20-26 28v14',9)+c(201,172,7,'a')+l('M60 60l30 20M340 60l-30 20M60 200l30-20M340 200l-30-20',5),
fil2:p('M60 160h280q-20 55-70 55H130q-50 0-70-55z')+l('M200 160V35')+p('M210 45q80 20 95 95h-95z',.7)+a('M190 60q-60 20-75 80h75zM230 172h40v14h-40z')+l('M40 235q40-16 80 0t80 0 80 0 80 0',4),
fil3:o(145,130,72)+o(255,130,72)+a('M200 84a72 72 0 0 0 0 92 72 72 0 0 0 0-92z')+x('meu',118,138,26)+x('no',284,138,26),
fil5:p('M110 60h150l40 40v120H110z',.92)+a('M135 100h75v10h-75zM135 125h135v10H135zM135 150h135v10H135zM135 175h90v10h-90z')+l('M285 195l50 30M260 185a30 30 0 1 0 30-34',6),
fil6:l('M70 185L230 90',26)+p('M218 78L340 30q14 60-100 88z',.75)+c(228,96,9,'a'),
eco:l('M60 40v180h290')+p('M90 165h42v52H90zM155 135h42v82h-42zM220 100h42v117h-42z',.7)+a('M285 60h42v157h-42z'),
eco1:l('M60 35v185h290')+'<path d="M65 205c130-6 210-30 270-155" fill="none" stroke="var(--ac)" stroke-width="10" stroke-linecap="round"/>'+c(200,180,9)+c(280,130,9),
eco3:l('M80 130l120-80 120 80M105 118v105h190V118')+a('M200 205q-42-32-42-56a21 21 0 0 1 42-5 21 21 0 0 1 42 5q0 24-42 56z'),
eco5:p('M95 115q0-70 105-70t105 70z')+a('M85 125h230v18H85z')+p('M95 153h210v24H95z',.75)+p('M95 187h210q0 34-34 34H129q-34 0-34-34z')+c(160,82,4,'a')+c(200,70,4,'a')+c(240,84,4,'a'),
mon:l('M70 215h260M100 215V120M160 215V120M240 215V120M300 215V120M70 110h260L200 45z')+c(200,86,10,'a'),
mon1:R(5,i=>{const t=-Math.PI/2+i*1.2566;return l('M200 130L'+(200+85*Math.cos(t)).toFixed()+' '+(130+85*Math.sin(t)).toFixed(),4)+c((200+85*Math.cos(t)).toFixed(),(130+85*Math.sin(t)).toFixed(),20)})+c(200,130,32,'a')+x('5',200,144,1),
mon3:p('M40 90h90v75H40zM270 90h90v75h-90z')+p('M35 82l50-32 50 32zM265 82l50-32 50 32z',.7)+l('M150 128h95M230 112l18 16-18 16',5)+a('M165 178h70v44h-70z')+l('M165 178l35 26 35-26',4)
};
const dib=(id,tema)=>'<svg class="dib" viewBox="0 0 400 260" aria-hidden="true">'+(DIB[id]||DIB[tema])+'</svg>';
const fitxer=id=>{const f=FOTOS[id];return !f?null:Array.isArray(f)?{n:f[0],c:true}:{n:f}};
const urlFoto=(n,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width='+w;
