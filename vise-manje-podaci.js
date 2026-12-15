/* Više ili manje – podaci. Uspoređuju se samo stvari koje se razlikuju barem 15 % (godine barem 5),
   pa sitne razlike u izvorima ne mijenjaju točan odgovor. low:true znači da pobjeđuje manji broj. */
window.VIM_PODACI=[
{id:"grad",q:"Koji grad ima više stanovnika?",unit:"stanovnika",src:"popis 2021.",items:[
["Zagreb",767131],["Split",160577],["Rijeka",107964],["Osijek",96313],["Zadar",70779],["Velika Gorica",61198],["Pula",52220],["Slavonski Brod",50039],
["Karlovac",49377],["Varaždin",43782],["Šibenik",42599],["Dubrovnik",41562],["Sisak",40185],["Kaštela",39667],["Samobor",37633],["Bjelovar",36316],
["Vinkovci",31057],["Koprivnica",28666],["Čakovec",27104],["Vukovar",23536],["Makarska",13834],["Rovinj",14294],["Poreč",16607],["Krk",6821],
["Hvar",4251],["Nin",2696],["Ilok",5072],["Opatija",10661],["Senj",6101],["Crikvenica",10109],["Trogir",12393],["Omiš",14139]]},
{id:"drz",q:"Koja država ima više stanovnika?",unit:"milijuna stanovnika",approx:1,items:[
["Hrvatska",3.86],["Slovenija",2.12],["Bosna i Hercegovina",3.2],["Srbija",6.6],["Mađarska",9.6],["Austrija",9.1],["Italija",59],["Njemačka",84],
["Francuska",68],["Španjolska",48],["Poljska",37],["Island",0.39],["Malta",0.54],["Japan",124],["Kina",1410],["Indija",1430],["SAD",335],["Brazil",216],
["Nigerija",225],["Australija",27],["Kanada",40],["Norveška",5.5],["Švedska",10.5],["Irska",5.3],["Grčka",10.4],["Nizozemska",17.9],["Švicarska",8.9],
["Crna Gora",0.62],["Luksemburg",0.66],["Egipat",112],["Meksiko",129],["Turska",85],["Ujedinjeno Kraljevstvo",68]]},
{id:"pov",q:"Koja država ima veću površinu?",unit:"km²",approx:1,items:[
["Rusija",17098000],["Kanada",9985000],["Kina",9597000],["SAD",9834000],["Brazil",8516000],["Australija",7692000],["Indija",3287000],["Hrvatska",56594],
["Slovenija",20273],["Bosna i Hercegovina",51209],["Mađarska",93028],["Austrija",83879],["Italija",302073],["Njemačka",357588],["Francuska",551695],
["Španjolska",505990],["Island",103000],["Malta",316],["Švicarska",41285],["Grčka",131957],["Norveška",385207],["Crna Gora",13812],["Luksemburg",2586],
["Ujedinjeno Kraljevstvo",243610],["Poljska",312696],["Egipat",1002000],["Japan",377975]]},
{id:"otok",q:"Koji je otok veći?",unit:"km²",approx:1,items:[
["Krk",405.8],["Brač",394.6],["Hvar",299.7],["Pag",284.6],["Korčula",276],["Dugi otok",114.4],["Mljet",98],["Rab",90.8],["Vis",89.7],["Lošinj",74.7],
["Pašman",60.1],["Šolta",59],["Ugljan",50.2],["Lastovo",40.8],["Čiovo",28.8],["Murter",17.6],["Silba",15],["Zlarin",8],["Susak",3.8],["Olib",26.1]]},
{id:"vrh",q:"Koji je vrh viši?",unit:"m",items:[
["Dinara",1831],["Sveti Jure (Biokovo)",1762],["Risnjak",1528],["Vojak (Učka)",1401],["Klek",1181],["Sljeme",1033],["Ivanščica",1061],["Papuk",953],
["Mosor",1339],["Triglav",2864],["Mont Blanc",4808],["Mount Everest",8849],["Kilimanjaro",5895],["Olimp",2918],["Vezuv",1281],["Matterhorn",4478],
["Grossglockner",3798],["Etna",3357],["Marjan",178]]},
{id:"rij",q:"Koja je rijeka duža?",unit:"km",approx:1,items:[
["Dunav",2850],["Sava",945],["Drava",749],["Kupa",296],["Neretva",225],["Una",212],["Krka",73],["Cetina",105],["Korana",134],["Rajna",1233],
["Nil",6650],["Amazona",6400],["Mississippi",3730],["Volga",3530],["Temza",346],["Seina",777],["Po",652],["Mura",464],["Dobra",104],["Mrežnica",64]]},
{id:"god",q:"Što se dogodilo prije?",unit:"",year:1,low:1,items:[
["Pad Berlinskog zida",1989],["Slijetanje na Mjesec",1969],["Potonuće Titanica",1912],["Kolumbo stiže u Ameriku",1492],["Francuska revolucija",1789],
["Prvi iPhone",2007],["Osnivanje Googlea",1998],["Hrvatska ulazi u EU",2013],["Krunidba kralja Tomislava",925],["Bitka kod Sigeta",1566],
["Ukidanje kmetstva u Hrvatskoj",1848],["Izum telefona",1876],["Prvi let braće Wright",1903],["Rođenje Nikole Tesle",1856],["Bitka kod Waterlooa",1815],
["Početak Prvog svjetskog rata",1914],["Početak Drugog svjetskog rata",1939],["Euro u Hrvatskoj",2023],["Osnivanje Facebooka",2004],
["Otvorenje Pelješkog mosta",2022],["Gutenbergova Biblija",1455],["Prva hrvatska tiskana knjiga",1483],["Hrvatska broncu na SP-u u Francuskoj",1998],
["Prve moderne Olimpijske igre",1896],["Prvi Disneyev dugometražni crtić",1937],["Izum žarulje (Edison)",1879]]},
{id:"ziv",q:"Koja je životinja teža?",unit:"kg",approx:1,items:[
["Plavi kit",140000],["Afrički slon",6000],["Nosorog",2300],["Nilski konj",1500],["Žirafa",1200],["Krava",700],["Konj",500],["Polarni medvjed",450],
["Gorila",160],["Lav",190],["Tigar",220],["Čovjek",70],["Vuk",40],["Labrador",30],["Mačka",4.5],["Zec",2],["Kokoš",2.5],["Carski pingvin",30],
["Noj",110],["Morski krokodil",500],["Orao",5],["Miš",0.02],["Dupin",150],["Ovca",70],["Svinja",200]]},
{id:"zgr",q:"Koja je građevina viša?",unit:"m",approx:1,items:[
["Burj Khalifa",828],["Empire State Building",443],["Eiffelov toranj",330],["Zagrebačka katedrala",108],["Big Ben",96],["Keopsova piramida",139],
["Kosi toranj u Pisi",56],["Krist Otkupitelj u Riju",38],["TV toranj na Sljemenu",169],["Arena u Puli",32],["Kip slobode s postoljem",93],
["Koloseum",48],["Zvonik svetog Duje u Splitu",57]]},
{id:"brz",q:"Tko je brži?",unit:"km/h",approx:1,items:[
["Gepard",110],["Sivi sokol u obrušavanju",320],["Konj",70],["Lav",80],["Usain Bolt",44],["Mačka",48],["Hrt",70],["Slon",40],["Kornjača",0.3],
["Puž",0.05],["Noj",70],["Dupin",55],["Medvjed",50],["Pčela",25],["Čovjek u šetnji",5]]}
];
