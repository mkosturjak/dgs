/* Riječi za Crtaj i pogađaj. 1 = lako, 2 = srednje, 3 = teško. Slobodno dopišite svoje. */
window.CRT_RIJECI={
1:`kuća,auto,sunce,pas,mačka,riba,drvo,cvijet,kišobran,naočale,bicikl,avion,brod,jabuka,banana,sat,ključ,olovka,knjiga,stol,stolica,krevet,šešir,cipela,čarapa,
lopta,gitara,bubanj,kruna,zvijezda,mjesec,oblak,kiša,snjegović,bor,poklon,svijeća,torta,sladoled,pizza,jaje,pile,krava,svinja,konj,ovca,zec,slon,žirafa,lav,
zmija,kornjača,puž,pčela,leptir,pauk,ptica,sova,pingvin,hobotnica,rak,kit,telefon,televizor,lampa,ruksak,vlak,kamion,traktor,helikopter,raketa,dvorac,most,
planina,otok,palma,šator,vatra,ljuljačka,kolač,kruh,grožđe,lubenica,ananas,mrkva,krumpir,gljiva,škare,čekić,ljestve,kanta,metla,ogledalo,vrata,prozor,
kravata,prsten,rukavica,duga,munja,sidro,balon,srce,nos,oko,uho,ruka,noga,zub,kosa,brkovi,lonac,šalica,vilica,žlica,nož,tanjur,boca,čaša,krafna,sendvič,
kobasica,sir,limun,trešnja,kokoš,patka,miš,žaba,medvjed,lisica,vjeverica,jež,krokodil,dupin,morski pas`,
2:`svjetionik,vulkan,kompas,padobran,astronaut,gusar,vještica,robot,duh,vampir,sirena,dinosaur,zmaj,jednorog,blago,kauboj,vitez,princeza,klaun,čarobnjak,
mumija,anđeo,kostur,vanzemaljac,leteći tanjur,podmornica,tramvaj,autobus,motocikl,skateboard,romobil,klizaljke,skije,sanjke,kamp kućica,vreća za spavanje,
mikrofon,slušalice,kamera,fotoaparat,daljinski upravljač,usisavač,perilica rublja,hladnjak,mikrovalna,tost,palačinka,hamburger,pomfrit,špageti,kokice,
lizalica,čokolada,žvakaća guma,fontana,piramida,iglu,vjetrenjača,neboder,crkva,bolnica,škola,zoološki vrt,cirkus,vrtuljak,tobogan,bazen,plaža,
suncobran,ležaljka,peraje,ronilac,ribič,vatrogasac,policajac,liječnik,kuhar,frizer,slikar,pilot,mornar,konobar,poštar,nogometaš,golman,sudac,
pobjednik,medalja,pehar,teleskop,mikroskop,magnet,baterija,žarulja,utičnica,kišna kabanica,gumene čizme,šal,kapa sa šiltom,leptir mašna,naušnice,
ogrlica,budilica,kalendar,pješčani sat,kotač,semafor,pješački prijelaz,benzinska pumpa,garaža,dimnjak,stepenice,lift,pokretne stepenice`,
3:`bura,trajekt,Plitvička jezera,licitarsko srce,šahovnica,tamburica,klapa,Sinjska alka,zagrebački tramvaj,Pelješki most,fritule,kulen,picigin,Arena u Puli,
morske orgulje,Dioklecijanova palača,vodotoranj,ćevapi,sarma,janjetina na ražnju,maslina,lavanda,smokva,soparnik,paški sir,pršut,kremšnita,
spavati,plivati,kuhati,pecati,skijati,plesati,pjevati,plakati,kihati,zijevati,hrkati,trčati,skakati,penjati se,roniti,jedriti,surfati,čitati,pisati,
slikati,fotografirati,glačati,usisavati,zalijevati cvijeće,brijati se,češljati se,prati zube,tuširati se,vezati cipele,otvarati poklon,puhati svjećice,
pokvareni lift,gužva na granici,prometna gužva,kolona na trajektu,rođendanska zabava,vjenčanje,Nova godina,Uskrs,Božić,fašnik,Valentinovo,
zubar,veterinar,bubamara,vodopad,špilja,pustinja,džungla,sjeverni pol,svemir,potres,poplava,tornado,snježna mećava,zalazak sunca,pomrčina,
selfie,wifi,punjač,lozinka,video poziv,emoji,nogometna utakmica,penal,crveni karton,olimpijske igre,maraton,ples na ledu`
};
for(const k in window.CRT_RIJECI)window.CRT_RIJECI[k]=window.CRT_RIJECI[k].split(",").map(s=>s.trim()).filter(Boolean);
