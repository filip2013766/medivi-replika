const assets = {
  logo: "https://medivi.rs/wp-content/uploads/2024/09/logo-copy.png",
  heroPattern: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/patter-bg.jpg",
  heroLayers: {
    honeycomb: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/banner-pattern.png",
    honeyLeft: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/honey-img1.png",
    honeyRight: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/honey-img4.png",
    honeyDrop: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/honey-img2.png",
    honeySpoon: "https://medivi.rs/wp-content/uploads/revslider/honey-slider/honey-img3.png",
    kakao: "https://medivi.rs/wp-content/uploads/2025/12/SH_Coko_bee_Protein_Kakao_Bela-removebg-preview.png",
    vanila: "https://medivi.rs/wp-content/uploads/2025/12/SH_Coko_bee_Protein_vanila_Teglica_belo-removebg-preview.png",
    coko: "https://medivi.rs/wp-content/uploads/2024/09/Coko-Bee-za-sajt2.png",
    jar: "https://medivi.rs/wp-content/uploads/2024/09/slider-img-copy1-2.png"
  },
  shopBanner: "https://medivi.rs/wp-content/uploads/2024/09/back33-e1747767821539.jpg",
  about: "https://medivi.rs/wp-content/uploads/2024/09/prodajna-mesta-1.jpg",
  action: "https://medivi.rs/wp-content/uploads/2024/09/prodajna-mesta-1-1.jpg",
  bio: "https://medivi.rs/wp-content/uploads/2024/09/bio.jpg",
  bannerA: "https://medivi.rs/wp-content/uploads/2024/09/back.jpg",
  bannerB: "https://medivi.rs/wp-content/uploads/2024/09/back1.jpg",
  bees: "https://medivi.rs/wp-content/uploads/2024/09/med-500x375.jpg",
  partners: [
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy3.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy2.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy4.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy5.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy6.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy7.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy8-copy.png",
    "https://medivi.rs/wp-content/uploads/2024/09/brand-logo-copy9-copy.png"
  ]
};

const categories = [
  {
    id: "strong-honey",
    name: "Strong Honey",
    menu: ["Čoko Bee Protein kakao", "Čoko Bee Protein Vanila", "Strong Honey Južna čarolija", "Strong Honey Šumska priča", "Strong Honey Bobičasta sinfonija"]
  },
  {
    id: "honey-world",
    name: "Honey world",
    menu: ["LIVADSKI med", "BAGREMOV med", "MED plus HASHIGI", "MED plus NEUROSTRONG", "Med plus MEDOKS", "IMMUNO Bee", "Čoko Bee original", "Čoko Bee white"]
  },
  {
    id: "pro-life",
    name: "Pro Life",
    menu: ["Propolis sprej", "Propolis kapi", "ProHealth plus sprej", "ProHealth plus kapi", "Propolis HERBS", "Propolis ORIGANO", "Propolis PANTENOL", "Propolis ulje kapi", "Pulmon kapi"]
  },
  {
    id: "nature-mix",
    name: "Nature Mix",
    menu: ["Life 1", "Life 2", "Seeds", "Vivo", "Bronhi", "Power", "Slim"]
  },
  {
    id: "sotovi",
    name: "Šotovi",
    menu: ["Energy shot", "Power Shot", "Refresh Shot", "Bagremov med shot", "Livadski med shot"]
  },
  {
    id: "plavia",
    name: "Plavia",
    menu: ["PLAVIA arganovo i ulje divlje ruže krema", "PLAVIA Q10 i med krema", "PLAVIA ulje jojobe i mango buter", "PLAVIA summer ulje marakuje i vanila", "PLAVIA antirid hilauron krema", "Krema za ruke Plavia", "MELEM", "PROPODERM krema"]
  }
];

const products = [
  product("bagremov-med", "BAGREMOV med", "honey-world", "1.300 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Bagrem-sajt-c-300x300.jpg", "Bagremov med pomaže kod smirenja, nesanice i oporavka, dostupan u više pakovanja.", "NMX008", ["Jačanje imuniteta", "Nervni sistem"]),
  product("bagremov-med-shot", "Bagremov med shot", "sotovi", "35 RSD", "https://medivi.rs/wp-content/uploads/2025/12/Bagremov-med-sot-kesica-300x300.jpg", "Praktična doza bagremovog meda za energiju, vitamine i minerale.", "SHOT004", ["Energetski shot"]),
  product("bronhi", "Bronhi", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Bronhi-300x300.jpg", "Mešavina sa eteričnim uljima i propolisom za disajne puteve.", "NMX006", ["Respiratorni sistem"]),
  product("coko-bee", "Čoko Bee original", "honey-world", "1.070 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Choco-bee-Original-300x300.jpg", "Prirodni čoko namaz na bazi meda, kakaa, lešnika i mleka.", "NMX011", ["Za decu", "Namaz"]),
  product("coko-bee-protein-kakao", "Čoko Bee Protein kakao", "strong-honey", "670 RSD", "https://medivi.rs/wp-content/uploads/2025/12/SH-Coko-bee-Protein-Kakao-Bela-300x300.jpg", "Prirodan namaz od meda, proteina surutke i kakaa, bez veštačkih dodataka.", "SH003", ["Popularno", "Protein"], true),
  product("coko-bee-protein-vanila", "Čoko Bee Protein Vanila", "strong-honey", "670 RSD", "https://medivi.rs/wp-content/uploads/2025/12/SH-Coko-bee-Protein-vanila-Teglica-belo-300x300.jpg", "Medeni proteinski namaz sa prirodnom aromom vanile, pogodan za sportiste.", "SH004", ["Popularno", "Protein"], true),
  product("coko-bee-white", "Čoko Bee white", "honey-world", "1.070 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Choco-bee-White-300x300.jpg", "Beli medeni krem sa kokosovim uljem, kakao buterom, mlekom i lešnikom.", "NMX012", ["Namaz"]),
  product("energy-shot", "Energy shot", "sotovi", "50 RSD", "https://medivi.rs/wp-content/uploads/2025/12/Energy-sot-Kesica-300x300.jpg", "Prirodan energetski shot sa bagremovim medom, guaranom i đumbirom.", "SHOT001", ["Popularno", "Energija"], true),
  product("krema-za-ruke-plavia", "Krema za ruke Plavia", "plavia", "700 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Krema-za-ruke-1-300x300.jpg", "Prirodna zaštita za ruke sa voskom, puterima, biljnim uljima, medom i vitaminom E.", "PL007", ["Nega kože"]),
  product("life-1", "Life 1", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Life-1-300x300.jpg", "Izbalansirana mešavina pčelinjih proizvoda za cirkulaciju i umni napor.", "NMX001", ["Cirkulacija"]),
  product("life-2", "Life 2", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Life-2-300x300.jpg", "Kombinacija meda i matičnog mleča za snagu, mišiće i otpornost organizma.", "NMX002", ["Snaga"]),
  product("livadski-med", "LIVADSKI med", "honey-world", "1.100 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Livadski-med-1-300x300.jpg", "Cvetni med bogat aromama livadskih biljaka, pogodan za svakodnevnu upotrebu.", "NMX007", ["Jačanje imuniteta"]),
  product("livadski-med-shot", "Livadski med shot", "sotovi", "35 RSD", "https://medivi.rs/wp-content/uploads/2025/12/Livadski-med-sot-kesica-300x300.jpg", "Jednokratno pakovanje livadskog meda za brzu prirodnu energiju.", "SHOT005", ["Shot"]),
  product("med-plus-hashigi", "MED plus HASHIGI", "honey-world", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Med-Plus-Hashigi-1-300x300.jpg", "Medena mešavina namenjena podršci imunitetu i svakodnevnoj vitalnosti.", "NMX019", ["Imunitet"], true),
  product("medoks", "Med plus MEDOKS", "honey-world", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Med-Plus-Medoks-300x300.jpg", "Mešavina na bazi meda i biljnih sastojaka, osmišljena za detoks rutinu.", "NMX021", ["Popularno"], true),
  product("med-plus-neurostrong", "MED plus NEUROSTRONG", "honey-world", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Med-Plus-Neuro-Strong-300x300.jpg", "Mešavina sa medom i biljkama za stres, san i digestivni balans.", "NMX020", ["Nervni sistem"]),
  product("melem", "MELEM", "plavia", "700 RSD", "https://medivi.rs/wp-content/uploads/2024/09/melem-2-300x300.jpg", "Prirodni melem namenjen lokalnoj nezi kože i osetljivih zona.", "PL008", ["Nega kože"]),
  product("plavia-hialuron", "PLAVIA antirid hilauron krema", "plavia", "950 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Plavia-hilauron-scaled-1-300x300.jpg", "Antirid krema sa hijaluronom i prirodnim komponentama za negu lica.", "PL005", ["Nega lica"]),
  product("plavia-argan", "PLAVIA arganovo i ulje divlje ruže krema", "plavia", "950 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Plavia-argan-i-ruzino-ulje-1-300x300.jpg", "Krema sa arganom i uljem divlje ruže za hidriranu i nahranjenu kožu.", "PL001", ["Nega lica"]),
  product("plavia-q10", "PLAVIA Q10 i med krema", "plavia", "950 RSD", "https://medivi.rs/wp-content/uploads/2024/09/plaviaQ10-300x300.jpg", "Krema sa koenzimom Q10, medom, propolisom i biljnim uljima.", "PL002", ["Nega lica"]),
  product("plavia-summer", "PLAVIA summer ulje marakuje i vanila", "plavia", "950 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Plavia-summer-300x300.jpg", "Lagano letnje ulje sa mirisom marakuje i vanile.", "PL004", ["Nega kože"]),
  product("plavia-jojoba", "PLAVIA ulje jojobe i mango buter", "plavia", "950 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Plavia-jojoba-i-mango-300x300.jpg", "Hranljiva krema sa jojobom i mango buterom.", "PL003", ["Nega kože"]),
  product("power", "Power", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Power-300x300.jpg", "Prirodna mešavina za energiju, oporavak i fizičku snagu.", "NMX005", ["Snaga"]),
  product("power-shot", "Power Shot", "sotovi", "50 RSD", "https://medivi.rs/wp-content/uploads/2025/12/Power-sot-Kesica-300x300.jpg", "Energetski shot sa medom, proteinom surutke i sokom divlje borovnice.", "SHOT002", ["Popularno", "Protein"], true),
  product("prohealth-kapi", "ProHealth plus kapi", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-divlji-origano-kapi-300x300.jpg", "Propolis kapi sa biljnim dodacima za svakodnevnu preventivu.", "PRO004", ["Propolis"]),
  product("prohealth-sprej", "ProHealth plus sprej", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-divlji-origano-sprej-300x300.jpg", "Sprej na bazi propolisa za grlo i lokalnu primenu.", "PRO003", ["Popularno", "Propolis"], true),
  product("propolis-herbs", "Propolis HERBS", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-herbs-sprej-300x300.jpg", "Sprej za nos sa propolisom i pažljivo biranim biljnim sastojcima.", "PRO005", ["Sprej za nos"]),
  product("propolis-kapi", "Propolis kapi", "pro-life", "510 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-kapi-300x300.jpg", "Klasične propolis kapi za jačanje otpornosti i sezonsku upotrebu.", "PRO002", ["Propolis"]),
  product("propolis-origano", "Propolis ORIGANO", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-divlji-origano-sprej-za-nos-300x300.jpg", "Sprej za nos sa propolisom u fiziološkom rastvoru i uljem divljeg origana.", "PRO006", ["Popularno", "Sprej za nos"], true),
  product("propolis-pantenol", "Propolis PANTENOL", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-Pantenol-sprej-300x300.jpg", "Sprej za nos sa pantenolom, propolisom i fiziološkim rastvorom.", "PRO007", ["Sprej za nos"]),
  product("propolis-sprej", "Propolis sprej", "pro-life", "510 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-sprej-300x300.jpg", "Snažan propolis sprej za prve simptome iritacije grla i desni.", "PRO001", ["Propolis"]),
  product("propolis-ulje", "Propolis ulje kapi", "pro-life", "590 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Propolis-uljani-kapi-300x300.jpg", "Uljane propolis kapi za blagu i praktičnu primenu.", "PRO008", ["Propolis"]),
  product("pulmon-kapi", "Pulmon kapi", "pro-life", "650 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Pro-Health-Pulmon-kapi-300x300.jpg", "Biljne kapi iz Pro Life linije namenjene disajnim putevima.", "PRO009", ["Disajni putevi"]),
  product("refresh-shot", "Refresh Shot", "sotovi", "50 RSD", "https://medivi.rs/wp-content/uploads/2025/12/Refres-sot-Kesica-300x300.jpg", "Osvežavajući prirodni shot za laganu dnevnu energiju.", "SHOT003", ["Shot"]),
  product("seeds", "Seeds", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Med-sa-lanom-golicom-susamom-300x300.jpg", "Mešavina meda i semenki za urološki sistem i opštu vitalnost.", "NMX003", ["Semenke"]),
  product("slim", "Slim", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Slim-300x300.jpg", "Prirodna podrška laganijoj ishrani i balansiranom metabolizmu.", "NMX006", ["Metabolizam"]),
  product("strong-honey-bobicasta", "Strong Honey Bobičasta sinfonija", "strong-honey", "670 RSD", "https://medivi.rs/wp-content/uploads/2025/12/SH-Bobicasta-simfonija-Teglica-300x300.jpg", "Namaz na bazi meda, liofilizovane maline, jagode i perge.", "SH005", ["Popularno"], true),
  product("strong-honey-juzna", "Strong Honey Južna čarolija", "strong-honey", "670 RSD", "https://medivi.rs/wp-content/uploads/2025/12/SH-Juzna-carolija-Teglica-300x300.jpg", "Medeni namaz sa ukusom pomorandže, manga i perge.", "SH001", ["Voćni namaz"]),
  product("strong-honey-sumska", "Strong Honey Šumska priča", "strong-honey", "670 RSD", "https://medivi.rs/wp-content/uploads/2025/12/SH-Sumska-prica-Teglica-300x300.jpg", "Šumski voćni namaz na bazi meda i prirodnih sastojaka.", "SH002", ["Voćni namaz"]),
  product("vivo", "Vivo", "nature-mix", "1.250 RSD", "https://medivi.rs/wp-content/uploads/2024/09/Nature-Mix-Vivo-300x300.jpg", "Nature Mix formula za vitalnost, energiju i svakodnevnu ravnotežu.", "NMX004", ["Vitalnost"])
];

const posts = [
  post("kovid", "KOVID 19 zašto neko ima blage simptome a neko....", "septembar 16, 2024", "Blog", "https://medivi.rs/wp-content/uploads/2024/09/corona-500x375.jpg", "Kratak pregled uloge imuniteta, ranijih infekcija i opšteg stanja organizma u toku virusnih oboljenja."),
  post("preventiva", "Preventiva ili kako biti zdrav", "septembar 16, 2024", "Blog", "https://medivi.rs/wp-content/uploads/2024/09/Mental-Health1-500x375.jpg", "Tekst o zdravim navikama, preventivi i čuvanju vitalnosti kroz svakodnevne male odluke."),
  post("moj-put", "Moj pravi put", "septembar 16, 2024", "Blog", "https://medivi.rs/wp-content/uploads/2024/09/healthy-breakfast-honey1-500x375.jpg", "Lična priča o prirodi, radu, zdravlju i izborima koji čoveka vraćaju jednostavnijem ritmu."),
  post("maticni-mlec", "Matični mleč", "septembar 14, 2024", "O medu", "https://medivi.rs/wp-content/uploads/2024/09/mlec-500x375.jpg", "Uvod u hranljiva svojstva matičnog mleča i njegovu ulogu u pčelinjem društvu."),
  post("med", "Med", "septembar 14, 2024", "O medu", "https://medivi.rs/wp-content/uploads/2024/09/med-500x375.jpg", "Med kroz istoriju, tradiciju i svakodnevnu ishranu, od drevnih naroda do savremene kuhinje."),
  post("pcelinji-otrov", "Pčelinji otrov", "septembar 14, 2024", "O medu", "https://medivi.rs/wp-content/uploads/2024/09/pcelinji-otrov-500x375.jpg", "Kratak osvrt na odbrambenu ulogu pčela i specifičnosti pčelinjeg otrova."),
  post("polen", "Polen", "septembar 14, 2024", "O medu", "https://medivi.rs/wp-content/uploads/2024/09/Polen-500x375.jpg", "Polen kao važan pčelinji proizvod i koncentrat biljnih nutrijenata."),
  post("propolis", "Propolis", "septembar 14, 2024", "O medu", "https://medivi.rs/wp-content/uploads/2024/09/Propolis-500x375.jpg", "Prirodna smolasta zaštita košnice i jedan od najpoznatijih pčelinjih proizvoda.")
];

const herbs = [
  ["Beli slez", "https://medivi.rs/wp-content/uploads/2024/09/Beli-slez-thumb1.jpg"],
  ["Cimet", "https://medivi.rs/wp-content/uploads/2024/09/cimet-thumb2.jpg"],
  ["Đumbir", "https://medivi.rs/wp-content/uploads/2024/09/djumbir-thumb1.jpg"],
  ["Ehinacea", "https://medivi.rs/wp-content/uploads/2024/09/Ehinacea-thumb1.jpg"],
  ["Ginko", "https://medivi.rs/wp-content/uploads/2024/09/Ginko-thumb1.jpg"],
  ["Jagorčevina", "https://medivi.rs/wp-content/uploads/2024/09/Jagorcevina-thumb.jpg"],
  ["Kakao", "https://medivi.rs/wp-content/uploads/2024/09/Kakao-thumb.jpg"],
  ["Kokos", "https://medivi.rs/wp-content/uploads/2024/09/kokos-thumb.jpg"],
  ["Laneno ulje", "https://medivi.rs/wp-content/uploads/2024/09/Laneno-ulje-thumb.jpg"],
  ["Lešnik", "https://medivi.rs/wp-content/uploads/2024/09/lesnik-thumb.jpg"],
  ["Ovsene mekinje", "https://medivi.rs/wp-content/uploads/2024/09/Ovsene-mekinje-thumb.jpg"],
  ["Ren", "https://medivi.rs/wp-content/uploads/2024/09/ren-thumb.jpg"],
  ["Susam", "https://medivi.rs/wp-content/uploads/2024/09/susam-thumb.jpg"],
  ["Sušeno voće", "https://medivi.rs/wp-content/uploads/2024/09/Suseno-voce-thumb.jpg"],
  ["Timijan", "https://medivi.rs/wp-content/uploads/2024/09/Timijan-thumb.jpg"],
  ["Žalfija", "https://medivi.rs/wp-content/uploads/2024/09/Zalfija-thumb.jpg"]
];

const locations = [
  "Zdrava hrana NUTRISLO, Skadarska 47, kod Bajlonijeve pijace",
  "MASLINA, Katanićeva 2, Vračar",
  "EFEDRA Bioshop, Prvomajska 8k, Zemun",
  "EFEDRA Bioshop, Đorđa Stanojevića 11d, Novi Beograd",
  "Sve LUČAR zdrave hrane u Novom Sadu",
  "TREF 27 Marta 44",
  "TREF Bul. Despota Stefana 91a",
  "TREF Bul. Kralja Aleksandra 72",
  "TREF Kralja Petra 72",
  "TREF Kneza Mihaila 54",
  "TREF Resavska 84",
  "TREF Jurija Gagarina 29",
  "TREF Požeška 96",
  "TREF Ruzveltova 24",
  "TREF Sarajevska 38",
  "TREF Zeleni Venac 2",
  "ŠPAJZ, Jug Bogdanova 2, Zeleni Venac",
  "ŠPAJZ, Cara Dušana 96, Bajlonijeva pijaca",
  "ŠPAJZ, Ruzveltova 8, Vukov spomenik",
  "ŠPAJZ, Kalenićeva 1, Kalenić pijaca",
  "ŠPAJZ, Prvomajska 6-8, Zemun",
  "BIO Špajz, Stari Merkator, Palmire Toljatija 84",
  "BIO Špajz, Blok 44, Jurija Gagarina bb",
  "BIO Špajz, Kalenić pijaca lok. 34",
  "BIO Špajz, Zemun, Glavna 24",
  "BIO Špajz, Big Fashion, Višnjička 84",
  "SANUS Bioshop, Bratstva i jedinstva 30, Borča",
  "BIO MARKET FLAMINGO, Rableova 3, Mirijevo",
  "STR ZRNO, Dalmatinska 23, Beograd",
  "Bio dućan Moje zrno, Ustanička 204A",
  "HEDERA healthy concept 150, Požeška 150",
  "Zdrava hrana Neven bio centar, Dečanska 21",
  "Zdrava hrana VIVITA, Šabac, Vlade Jovanovića 7",
  "Zdrava hrana VILIN LUG, Smederevo, Dimitrija Davidovića 7",
  "Zdrava hrana TREF IB, Čačak, Cara Lazara 40",
  "Zdrava hrana MERICA, Kovin, Cara Lazara 87",
  "Zdrava hrana TR Ljiljana Radočaj, Mladenovac",
  "Zdrava hrana Milica Knežević, Loznica",
  "Kuća zdravlja, Paraćin, Nikole Pašića bb",
  "Bio šop Interpak 2015, Kraljevo",
  "Zdrava hrana Dobos, Smederevo",
  "Zdrava hrana BIODAR GM, Gornji Milanovac",
  "Alba Graeca apoteka, Matice Srpske 43",
  "Alba Graeca apoteka, Ulofa Palmea 3",
  "Alba Graeca apoteka, Ohridska 8",
  "Apoteka Ivančić i sin, Cara Dušana 70",
  "Apoteka Ivančić i sin, Maksima Gorkog 75",
  "Apoteka Ivančić i sin, Nušićeva 14",
  "Apoteka Ivančić i sin, Resavska 76",
  "Apoteka Ivančić i sin, Ruzveltova 27"
];

let cart = readCart();
let heroTimer = null;
let shopPage = 1;
let currentShopCategory = "all";
let currentView = "grid";

const app = document.getElementById("app");
const cartCountEl = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const miniCartItems = document.getElementById("miniCartItems");
const miniCartTotals = document.getElementById("miniCartTotals");
const primaryNav = document.getElementById("primaryNav");
const mobileToggle = document.getElementById("mobileToggle");
const toTop = document.getElementById("toTop");

function product(id, name, category, price, img, desc, sku, tags = [], popular = false) {
  return { id, name, category, price, img, desc, sku, tags, popular };
}

function post(id, title, date, category, img, excerpt) {
  return { id, title, date, category, img, excerpt };
}

function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem("mediviReplicaCartItems") || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => item.id && item.qty > 0) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  cart = cart.filter((item) => item.qty > 0);
  localStorage.setItem("mediviReplicaCartItems", JSON.stringify(cart));
  localStorage.setItem("mediviReplicaCart", String(cartQty()));
  updateCartUI();
}

function cartQty() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartLines() {
  return cart
    .map((line) => ({ ...line, product: products.find((item) => item.id === line.id) }))
    .filter((line) => line.product);
}

function addToCart(id, qty = 1) {
  const quantity = Math.max(1, Number(qty) || 1);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ id, qty: quantity });
  }
  saveCart();
}

function setLineQty(id, qty) {
  const line = cart.find((item) => item.id === id);
  if (!line) return;
  line.qty = Math.max(0, Number(qty) || 0);
  saveCart();
  if (currentRoute() === "cart") renderCart();
}

function removeLine(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  if (currentRoute() === "cart") renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  if (currentRoute() === "cart") renderCart();
}

function cartSubtotal() {
  return cartLines().reduce((sum, line) => sum + numericPrice(line.product.price) * line.qty, 0);
}

function cartDiscount() {
  return localStorage.getItem("mediviReplicaCoupon") === "MEDIVI10" ? Math.round(cartSubtotal() * 0.1) : 0;
}

function cartShipping() {
  const subtotal = cartSubtotal() - cartDiscount();
  if (subtotal <= 0 || subtotal >= 4000) return 0;
  return 390;
}

function cartTotal() {
  return Math.max(0, cartSubtotal() - cartDiscount() + cartShipping());
}

function formatRsd(value) {
  return `${Math.round(value).toLocaleString("sr-RS")} RSD`;
}

function currentRoute() {
  return (window.location.hash || "#home").slice(1);
}

function updateCartUI() {
  cartCountEl.textContent = String(cartQty());
  renderMiniCart();
}

function renderMiniCart() {
  if (!miniCartItems || !miniCartTotals) return;
  const lines = cartLines();
  if (!lines.length) {
    miniCartItems.innerHTML = `<div class="mini-cart-empty">Korpa je prazna.</div>`;
    miniCartTotals.innerHTML = "";
    return;
  }
  miniCartItems.innerHTML = lines.map(({ product: item, qty }) => `
    <div class="mini-cart-line">
      <img src="${item.img}" alt="${item.name}">
      <div>
        <a href="#product-${item.id}" data-cart-close>${item.name}</a>
        <span>${qty} × ${item.price}</span>
        <div class="line-tools">
          <button type="button" data-cart-minus="${item.id}" aria-label="Smanji količinu">−</button>
          <strong>${qty}</strong>
          <button type="button" data-cart-plus="${item.id}" aria-label="Povećaj količinu">+</button>
          <button type="button" data-cart-remove="${item.id}">Ukloni</button>
        </div>
      </div>
    </div>
  `).join("");
  miniCartTotals.innerHTML = `
    <div><span>Subtotal</span><strong>${formatRsd(cartSubtotal())}</strong></div>
    <div><span>Dostava</span><strong>${cartShipping() === 0 ? "Besplatno" : formatRsd(cartShipping())}</strong></div>
    ${cartDiscount() ? `<div><span>Popust</span><strong>-${formatRsd(cartDiscount())}</strong></div>` : ""}
    <div class="total"><span>Ukupno</span><strong>${formatRsd(cartTotal())}</strong></div>
  `;
}

function categoryName(id) {
  return categories.find((item) => item.id === id)?.name || id;
}

function productByName(name) {
  return products.find((item) => item.name.toLowerCase() === name.toLowerCase());
}

function productById(id) {
  return products.find((item) => item.id === id) || products[0];
}

function renderMegaMenu() {
  const mega = document.getElementById("megaMenu");
  mega.innerHTML = categories.map((cat) => `
    <div class="mega-col">
      <h4><a href="#category-${cat.id}">${cat.name}</a></h4>
      ${cat.menu.map((name) => {
        const found = productByName(name);
        return `<a href="${found ? `#product-${found.id}` : `#category-${cat.id}`}">${name}</a>`;
      }).join("")}
    </div>
  `).join("");
}

function pageHero(title) {
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${title}</h1>
        <ul class="breadcrumb">
          <li><a href="#home">Home</a></li>
          <li>/</li>
          <li>${title}</li>
        </ul>
      </div>
    </section>
  `;
}

function productCard(item) {
  return `
    <article class="product-card">
      ${item.popular ? `<span class="badge">Popularno</span>` : ""}
      <a href="#product-${item.id}" class="product-media" aria-label="${item.name}">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="quick-view">Brzi pregled</span>
      </a>
      <div class="product-info">
        <a class="category" href="#category-${item.category}">${categoryName(item.category)}</a>
        <h3><a href="#product-${item.id}">${item.name}</a></h3>
        <span class="price">${item.price}</span>
        <p>${item.desc}</p>
        <button class="btn yellow" type="button" data-add="${item.id}">Dodaj u korpu</button>
      </div>
    </article>
  `;
}

function productGrid(list) {
  const viewClass = currentView === "list" ? " list-view" : "";
  return `<div class="product-grid${viewClass}">${list.map(productCard).join("")}</div>`;
}

function renderHome() {
  clearHeroTimer();
  const featured = products.filter((item) => item.popular).slice(0, 8);
  const selectedPosts = posts.slice(0, 8);
  app.innerHTML = `
    <section class="hero">
      <div class="container hero-slider" id="heroSlider">
        ${heroSlide(0, "Naruči na sajtu i stiže ti bez troškova isporuke!", "Medivi", "Pčelinji proizvodi i lekovito bilje za svakodnevnu negu, energiju i imunitet.", [
          { img: assets.heroLayers.kakao, alt: "Čoko Bee Protein kakao" },
          { img: assets.heroLayers.coko, alt: "Čoko Bee original" },
          { img: assets.heroLayers.vanila, alt: "Čoko Bee Protein vanila" }
        ], "100% prirodni proizvodi")}
        ${heroSlide(1, "MeDiVi u svim Lučar zdravim hranama", "Najbolje od prirode", "Med, propolis, prirodni namazi, energetski šotovi i Plavia kozmetika u jednoj porodičnoj priči.", [
          { img: assets.heroLayers.jar, alt: "Medivi proizvod" },
          { img: productById("medoks").img, alt: "Med plus MEDOKS" },
          { img: productById("power-shot").img, alt: "Power Shot" }
        ], "Besplatna dostava preko 4000 RSD")}
        <div class="hero-dots" id="heroDots">
          <button class="hero-dot active" type="button" data-slide="0" aria-label="Slajd 1"></button>
          <button class="hero-dot" type="button" data-slide="1" aria-label="Slajd 2"></button>
        </div>
      </div>
    </section>
    <section class="promo-band">
      <div class="container promo-grid">
        <div class="promo-tile">
          <div>
            <h3>Naruči online</h3>
            <p>Besplatna dostava za narudžbine preko 4000 dinara.</p>
          </div>
          <a class="btn dark" href="#shop">Saznaj više</a>
        </div>
        <div class="promo-tile">
          <div>
            <h3>Medivi prodajna mesta</h3>
            <p>Naše proizvode možete pronaći širom Beograda i Srbije.</p>
          </div>
          <a class="btn dark" href="#locations">Saznaj više</a>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>100% prirodni proizvodi</h2>
          <p>Svi naši proizvodi prave se od prirodnih sastojaka i pažljivo odabranih pčelinjih proizvoda.</p>
          <a class="btn yellow" href="#shop">Svi proizvodi</a>
        </div>
        ${productGrid(featured)}
      </div>
    </section>
    <section class="section soft">
      <div class="container tradition">
        <div class="tradition-copy">
          <h2>76 godina tradicije druženja sa pčelom i prirodom</h2>
          <p>Porodična priča počinje 1948. godine i nastavlja se kroz više generacija koje neguju pčelarstvo, prirodu i proizvode bazirane na medu, propolisu i lekovitom bilju.</p>
          <a class="btn yellow" href="#about">O nama</a>
        </div>
        <div class="story-cards">
          ${storyCard(assets.about, "Naša prodajna mesta", "Proizvodi su dostupni u zdravim hranama i apotekama.", "#locations")}
          ${storyCard(assets.action, "Nova akcija Medivi Pčelice", "Kupovina iz doma uz pogodnosti i brzu isporuku.", "#shop")}
          ${storyCard(assets.bio, "BIO Špajz", "Proizvode možete pronaći u prodavnicama zdrave hrane BIO Špajz.", "#locations")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container split-banners">
        <a class="image-banner" href="#shop" style="background-image:url('${assets.bannerA}')">
          <div class="banner-content">
            <h3>Organska proizvodnja meda</h3>
            <p>od 100% prirodnih sastojaka</p>
          </div>
        </a>
        <a class="image-banner" href="#bees" style="background-image:url('${assets.bannerB}')">
          <div class="banner-content">
            <h3>Zanimljivosti o pčelama i medu</h3>
            <p>Saznajte više o pčelarstvu i lekovitom bilju.</p>
          </div>
        </a>
      </div>
    </section>
    <section class="section soft">
      <div class="container">
        <div class="feature-strip">
          ${feature("⇄", "Brza & besplatna dostava", "Besplatna dostava za narudžbine preko 4000 dinara.")}
          ${feature("%", "Akcije & Popusti", "Za stalne kupce obezbeđeni su popusti i pogodnosti.")}
          ${feature("☎", "Pozovite nas", "Za Vas smo uvek dostupni za savete i preporuke.")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>Korisni tekstovi</h2>
          <p>Saznajte sve što vas interesuje o medu i proizvodima od meda.</p>
        </div>
        <div class="blog-grid">${selectedPosts.map(postCard).join("")}</div>
      </div>
    </section>
  `;
  startHero();
}

function heroSlide(index, kicker, title, text, items, label) {
  return `
    <div class="hero-slide ${index === 0 ? "active" : ""}" data-hero-slide="${index}">
      <div class="hero-copy">
        <span class="hero-kicker">${kicker}</span>
        <h1>${title}</h1>
        <p>${text}</p>
        <div class="hero-actions">
          <a class="btn yellow" href="#shop">Saznaj više</a>
          <a class="btn hero-outline" href="#category-strong-honey">Strong Honey</a>
        </div>
        <div class="hero-stats">
          <span><strong>1948</strong> tradicija</span>
          <span><strong>${label}</strong></span>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <img class="hero-honeycomb" src="${assets.heroLayers.honeycomb}" alt="">
        <img class="honey-piece honey-left" src="${assets.heroLayers.honeyLeft}" alt="">
        <img class="honey-piece honey-right" src="${assets.heroLayers.honeyRight}" alt="">
        <img class="honey-piece honey-drop" src="${assets.heroLayers.honeyDrop}" alt="">
        <div class="hero-glow"></div>
        <img class="hero-product product-left" src="${items[0].img}" alt="${items[0].alt}">
        <img class="hero-product product-main" src="${items[1].img}" alt="${items[1].alt}">
        <img class="hero-product product-right" src="${items[2].img}" alt="${items[2].alt}">
      </div>
    </div>
  `;
}

function storyCard(img, title, text, href) {
  return `
    <article class="story-card">
      <img src="${img}" alt="${title}" loading="lazy">
      <div>
        <h3>${title}</h3>
        <p>${text}</p>
        <a class="btn ghost" href="${href}">Saznaj više</a>
      </div>
    </article>
  `;
}

function feature(icon, title, text) {
  return `
    <div class="feature">
      <span class="feature-icon">${icon}</span>
      <div>
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    </div>
  `;
}

function renderShop(category = "all") {
  clearHeroTimer();
  currentShopCategory = category;
  const categoryTitle = category === "all" ? "Shop" : categoryName(category);
  const source = category === "all" ? products : products.filter((item) => item.category === category);
  shopPage = Math.min(shopPage, Math.max(1, Math.ceil(source.length / 12)));
  const paginated = getShopList(source);
  app.innerHTML = `
    ${pageHero(categoryTitle)}
    <section class="section">
      <div class="container">
        <div class="shop-banner"><img src="${assets.shopBanner}" alt="Shop Banner"></div>
        <div class="shop-toolbar">
          <span id="shopCount">${countLabel(source.length, paginated.length)}</span>
          <div class="toolbar-actions">
            <span>Show <button class="btn ghost" data-per-page="9">9</button> <button class="btn ghost" data-per-page="12">12</button> <button class="btn ghost" data-per-page="15">15</button></span>
            <span>View :</span>
            <span class="view-icons">
              <button type="button" data-view="grid" class="${currentView === "grid" ? "active" : ""}" aria-label="Grid view">▦</button>
              <button type="button" data-view="list" class="${currentView === "list" ? "active" : ""}" aria-label="List view">☰</button>
            </span>
            <select id="sortSelect" aria-label="Sortiranje">
              <option value="default">Podrazumevano sortiranje</option>
              <option value="name">Sortiraj po nazivu</option>
              <option value="priceAsc">Sortiraj po ceni: od manje ka većoj</option>
              <option value="priceDesc">Sortiraj po ceni: od veće ka manjoj</option>
            </select>
            <input id="shopSearch" type="search" placeholder="Pretraga">
          </div>
        </div>
        <div id="shopProducts">${productGrid(paginated)}</div>
        <div class="pagination" id="pagination">${pagination(source.length)}</div>
      </div>
    </section>
  `;
  bindShopControls(source);
}

function getShopList(source) {
  return source.slice((shopPage - 1) * 12, shopPage * 12);
}

function countLabel(total, count) {
  const from = total === 0 ? 0 : (shopPage - 1) * 12 + 1;
  const to = (shopPage - 1) * 12 + count;
  return `Prikaz ${from}-${to} od ${total} rezultata`;
}

function pagination(total) {
  const pages = Math.ceil(total / 12);
  if (pages <= 1) return "";
  return Array.from({ length: pages }, (_, index) => {
    const page = index + 1;
    return `<button type="button" data-page="${page}" class="${page === shopPage ? "active" : ""}">${page}</button>`;
  }).join("");
}

function bindShopControls(source) {
  const productBox = document.getElementById("shopProducts");
  const paginationBox = document.getElementById("pagination");
  const count = document.getElementById("shopCount");
  const search = document.getElementById("shopSearch");
  const sort = document.getElementById("sortSelect");

  function update() {
    let list = [...source];
    const term = search.value.trim().toLowerCase();
    if (term) {
      list = list.filter((item) => `${item.name} ${item.desc} ${categoryName(item.category)}`.toLowerCase().includes(term));
    }
    if (sort.value === "name") list.sort((a, b) => a.name.localeCompare(b.name, "sr"));
    if (sort.value === "priceAsc") list.sort((a, b) => numericPrice(a.price) - numericPrice(b.price));
    if (sort.value === "priceDesc") list.sort((a, b) => numericPrice(b.price) - numericPrice(a.price));
    shopPage = Math.min(shopPage, Math.max(1, Math.ceil(list.length / 12)));
    const visible = getShopList(list);
    productBox.innerHTML = productGrid(visible);
    paginationBox.innerHTML = pagination(list.length);
    count.textContent = countLabel(list.length, visible.length);
  }

  search.addEventListener("input", () => {
    shopPage = 1;
    update();
  });
  sort.addEventListener("change", () => {
    shopPage = 1;
    update();
  });
  app.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.dataset.view;
      app.querySelectorAll("[data-view]").forEach((item) => item.classList.toggle("active", item === button));
      update();
    });
  });
  paginationBox.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    shopPage = Number(button.dataset.page);
    update();
    window.scrollTo({ top: app.offsetTop, behavior: "smooth" });
  });
}

function numericPrice(value) {
  return Number(value.replace(/[^\d]/g, ""));
}

function renderProduct(id) {
  clearHeroTimer();
  const item = productById(id);
  const related = products.filter((productItem) => productItem.category === item.category && productItem.id !== item.id).slice(0, 4);
  app.innerHTML = `
    <section class="section">
      <div class="container">
        <ul class="breadcrumb" style="margin-bottom:25px;color:#777">
          <li><a href="#home">Home</a></li>
          <li>/</li>
          <li><a href="#shop">Proizvodi</a></li>
          <li>/</li>
          <li><a href="#category-${item.category}">${categoryName(item.category)}</a></li>
          <li>/</li>
          <li>${item.name}</li>
        </ul>
        <div class="product-detail">
          <div class="product-gallery">
            <div class="product-main-image">
              <img src="${item.img}" alt="${item.name}">
            </div>
          </div>
          <div class="summary">
            <h1>${item.name}</h1>
            <span class="price">${item.price}</span>
            <p>${item.desc}</p>
            <p>Proizvod pripada liniji <strong>${categoryName(item.category)}</strong>. Svi proizvodi se mogu naručiti online ili telefonom: <strong>381 65 374 2004</strong>.</p>
            <a href="#delivery">Uslovi isporuke</a>
            <div class="quantity-row">
              <input type="number" min="1" value="1" aria-label="${item.name} količina">
              <button class="btn yellow" type="button" data-add="${item.id}">Dodaj u korpu</button>
            </div>
            <div class="meta">
              SKU: ${item.sku}<br>
              Kategorija: <a href="#category-${item.category}">${categoryName(item.category)}</a><br>
              Oznake: ${item.tags.map((tag) => `<a href="#shop">${tag}</a>`).join(", ")}
            </div>
          </div>
        </div>
        <div class="tabs">
          <div class="tabs-nav">
            <button type="button" class="active">Opis</button>
          </div>
          <div class="article-body">
            <h2>U skladu s prirodom</h2>
            <p>${longProductText(item)}</p>
            <p>Sastav i doziranje su predstavljeni informativno u stilu originalne prodavnice. Kod osetljivosti na polen, propolis ili biljne sastojke preporučuje se oprez i savet stručnog lica.</p>
          </div>
        </div>
        <section class="section" style="padding-bottom:0">
          <div class="section-title"><h2>Related products</h2></div>
          ${productGrid(related)}
        </section>
      </div>
    </section>
  `;
}

function longProductText(item) {
  if (item.category === "strong-honey") return "Strong Honey proizvodi kombinuju med sa voćem, proteinima ili pergom. Namenjeni su kao prirodna zamena za klasične namaze, sa naglaskom na jednostavan sastav i pun ukus.";
  if (item.category === "pro-life") return "Pro Life linija se oslanja na propolis, biljne ekstrakte i praktične oblike primene kao što su sprejevi i kapi. Proizvodi su zamišljeni za sezonsku i svakodnevnu podršku.";
  if (item.category === "plavia") return "Plavia kozmetika kombinuje med, propolis, biljna ulja, putere i pažljivo odabrane aktivne sastojke. Pakovanja i recepture prate prirodan pristup nezi kože.";
  if (item.category === "sotovi") return "Šotovi su mala pakovanja namenjena brzoj upotrebi tokom dana. Linija ističe energiju, vitamine, minerale i prirodan izvor slatkoće iz meda.";
  return "Ovaj proizvod je deo Medivi ponude na bazi meda i lekovitog bilja. Receptura je oblikovana oko prirodnih sastojaka, tradicije pčelarstva i praktične svakodnevne upotrebe.";
}

function renderAbout() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("O nama")}
    <section class="section">
      <div class="container content-layout">
        <article class="article-body">
          <img class="float" src="${assets.about}" alt="Medivi tradicija">
          <p>Priča Medivi porodice počinje 1948. godine u Banatu, kada su prve košnice postale početak dugog druženja sa pčelama i prirodom. Iz iskustva pčelarstva razvijali su se proizvodi koji povezuju med, propolis, matični mleč i lekovito bilje.</p>
          <p>Kroz generacije se pčelinjak razvijao, a recepture su dobijale savremeniji oblik. Danas se proizvodnja, prodaja i komunikacija sa kupcima oslanjaju na istu ideju: čuvati pčelu, prirodu i kvalitet sastojaka.</p>
          <p>Medivi nastupa kao porodični brend sa fokusom na prirodne proizvode, dostupne online i kroz široku mrežu prodajnih mesta u Srbiji.</p>
          <p><strong>Vaš MeDiVi</strong></p>
        </article>
        ${sidebar()}
      </div>
    </section>`;
}

function renderBees() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Nešto o pčelama")}
    <section class="section">
      <div class="container content-layout">
        <article class="article-body">
          <img class="float" src="${assets.bees}" alt="Pčele i med">
          <p>Pčela je jedno od najkorisnijih bića u prirodi. Njena uloga u oprašivanju biljaka direktno utiče na hranu, voće, livade i prirodnu raznovrsnost koja nas okružuje.</p>
          <p>Medonosne pčele žive u složenoj zajednici. Svaka jedinka ima precizan zadatak, od čuvanja košnice i negovanja legla do sakupljanja nektara, polena i smola od kojih nastaju med, polen i propolis.</p>
          <p>Ljudi su rano prepoznali vrednost pčelinjih proizvoda. Danas je pčelarstvo spoj poštovanja prema prirodi, znanja, strpljenja i pažljivog rada sa zajednicom koja ne trpi površnost.</p>
          <p>Medivi stranica ovaj deo koristi kao edukativan prostor, sa dugim tekstovima o pčelama, medu, polenu, matičnom mleču i ostalim prirodnim temama.</p>
        </article>
        ${sidebar()}
      </div>
    </section>`;
}

function renderNature() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Priroda i zdravlje")}
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>Lekovito bilje i prirodni sastojci</h2>
          <p>Stranica prikazuje sastojke koji se često sreću u prirodnim recepturama: bilje, ulja, semenke, začine i plodove.</p>
        </div>
        <div class="info-grid">
          ${herbs.map(([name, img]) => `<a class="info-tile" href="#nature"><img src="${img}" alt="${name}" loading="lazy"><h3>${name}</h3></a>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderLocations() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Naša prodajna mesta")}
    <section class="section">
      <div class="container content-layout">
        <article>
          <h2>Prodajna mesta</h2>
          <p>Medivi proizvodi dostupni su u zdravim hranama, apotekama i specijalizovanim radnjama u Beogradu, Novom Sadu i drugim gradovima Srbije.</p>
          <ul class="locations-list">${locations.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
        ${sidebar()}
      </div>
    </section>`;
}

function renderBlog() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Blog")}
    <section class="section">
      <div class="container content-layout">
        <div class="blog-grid" style="grid-template-columns:1fr 1fr">${posts.map(postCard).join("")}</div>
        ${sidebar()}
      </div>
    </section>`;
}

function renderGallery() {
  clearHeroTimer();
  const images = [
    ...assets.partners,
    ...posts.map((item) => item.img),
    ...products.slice(0, 12).map((item) => item.img)
  ];
  app.innerHTML = `${pageHero("Galerija")}
    <section class="section">
      <div class="container">
        <div class="gallery-grid">${images.map((img, index) => `<img src="${img}" alt="Galerija ${index + 1}" loading="lazy">`).join("")}</div>
      </div>
    </section>`;
}

function renderContact() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Kontakt")}
    <section class="section">
      <div class="container contact-grid">
        <div>
          <h2>Budimo u kontaktu</h2>
          <p>Ako imate pitanja, možete poslati poruku ili kontaktirati Medivi telefonom. Originalna stranica ističe odgovor u roku od 24 sata.</p>
          <div class="contact-card">
            <h3>Adresa :</h3>
            <p>Rudi Čajaveca 43<br>Beograd, Srbija</p>
            <h3>Kontakt :</h3>
            <p>011/624-0649<br>065/374-2004</p>
            <h3>Podrška :</h3>
            <p><a href="mailto:office@medivi.rs">office@medivi.rs</a><br>24 x 7 Online Support</p>
          </div>
        </div>
        <div>
          <h2>Pošaljite nam poruku</h2>
          <p>Spremni smo da odgovorimo na pitanja, preporučimo proizvod i damo savet oko korišćenja pčelinjih proizvoda i lekovitog bilja.</p>
          <form class="contact-form" id="contactForm">
            <input type="text" placeholder="Ime">
            <input type="email" placeholder="Email">
            <input class="full" type="text" placeholder="Tema">
            <textarea placeholder="Poruka"></textarea>
            <label>Please enter an answer in digits: three × four =</label>
            <input class="full" type="text" placeholder="Odgovor">
            <button class="btn yellow full" type="submit">Pošalji</button>
          </form>
        </div>
      </div>
    </section>`;
}

function renderAccount() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Moj nalog")}
    <section class="section">
      <div class="container account-page-grid">
        <form class="account-box account-form">
          <h2>Login</h2>
          <label>Username or email address</label>
          <input type="text">
          <label>Password</label>
          <input type="password">
          <button class="btn dark" type="submit">Log in</button>
        </form>
        <form class="account-box account-form">
          <h2>Register</h2>
          <label>Email address</label>
          <input type="email">
          <p>Registration is free and easy. Faster checkout, saved addresses and order tracking.</p>
          <button class="btn yellow" type="submit">Register</button>
        </form>
      </div>
    </section>`;
}

function renderCart() {
  clearHeroTimer();
  const lines = cartLines();
  const discount = cartDiscount();
  const coupon = localStorage.getItem("mediviReplicaCoupon") || "";
  app.innerHTML = `${pageHero("Korpa")}
    <section class="section">
      <div class="container">
        ${lines.length ? `
          <div class="cart-page-layout">
            <div class="cart-table">
              <div class="cart-table-head">
                <span>Proizvod</span>
                <span>Cena</span>
                <span>Količina</span>
                <span>Ukupno</span>
              </div>
              ${lines.map(({ product: item, qty }) => `
                <div class="cart-row">
                  <div class="cart-product">
                    <img src="${item.img}" alt="${item.name}">
                    <div>
                      <a href="#product-${item.id}">${item.name}</a>
                      <span>${categoryName(item.category)}</span>
                    </div>
                  </div>
                  <strong>${item.price}</strong>
                  <div class="cart-qty">
                    <button type="button" data-cart-minus="${item.id}" aria-label="Smanji količinu">−</button>
                    <input type="number" min="1" value="${qty}" data-cart-qty="${item.id}" aria-label="${item.name} količina">
                    <button type="button" data-cart-plus="${item.id}" aria-label="Povećaj količinu">+</button>
                  </div>
                  <div class="cart-row-total">
                    <strong>${formatRsd(numericPrice(item.price) * qty)}</strong>
                    <button type="button" data-cart-remove="${item.id}">Ukloni</button>
                  </div>
                </div>
              `).join("")}
              <div class="cart-table-actions">
                <a class="btn ghost" href="#shop">Nastavi kupovinu</a>
                <button class="btn dark" type="button" data-clear-cart>Obriši korpu</button>
              </div>
            </div>
            <aside class="cart-summary-box">
              <h2>Ukupno u korpi</h2>
              <div class="summary-line"><span>Subtotal</span><strong>${formatRsd(cartSubtotal())}</strong></div>
              ${discount ? `<div class="summary-line"><span>Popust</span><strong>-${formatRsd(discount)}</strong></div>` : ""}
              <div class="summary-line"><span>Dostava</span><strong>${cartShipping() === 0 ? "Besplatno" : formatRsd(cartShipping())}</strong></div>
              <div class="summary-line total"><span>Ukupno</span><strong>${formatRsd(cartTotal())}</strong></div>
              <form class="coupon-form" id="couponForm">
                <input type="text" value="${coupon}" placeholder="Kod kupona" aria-label="Kod kupona">
                <button class="btn ghost" type="submit">Primeni</button>
              </form>
              <form class="checkout-form" id="checkoutForm">
                <h3>Podaci za isporuku</h3>
                <input type="text" placeholder="Ime i prezime">
                <input type="tel" placeholder="Telefon">
                <input type="text" placeholder="Adresa">
                <textarea placeholder="Napomena"></textarea>
                <button class="btn yellow" type="submit">Potvrdi porudžbinu</button>
                <p id="checkoutMessage" class="checkout-message"></p>
              </form>
            </aside>
          </div>
        ` : `
          <div class="empty-state">
            <h2>Korpa je prazna</h2>
            <p>Dodajte proizvode iz shop-a i ovde će se prikazati količine, subtotal, dostava i ukupna cena.</p>
            <a class="btn yellow" href="#shop">Nazad na proizvode</a>
          </div>
        `}
      </div>
    </section>`;
}

function renderDelivery() {
  clearHeroTimer();
  app.innerHTML = `${pageHero("Uslovi isporuke")}
    <section class="section">
      <div class="container article-body">
        <h2>Brza & besplatna dostava</h2>
        <p>Replika prati osnovnu poruku originalne prodavnice: besplatna dostava važi za narudžbine preko 4000 dinara, a porudžbine se mogu dogovoriti i telefonom.</p>
        <p>Ova statička verzija ne šalje stvarne porudžbine.</p>
      </div>
    </section>`;
}

function postCard(item) {
  return `
    <article class="post-card">
      <a href="#post-${item.id}"><img src="${item.img}" alt="${item.title}" loading="lazy"></a>
      <div class="post-body">
        <span class="date">${item.date}</span>
        <h3><a href="#post-${item.id}">${item.title}</a></h3>
        <p>${item.excerpt}</p>
        <a href="#post-${item.id}">Saznaj više</a>
      </div>
    </article>
  `;
}

function renderPost(id) {
  clearHeroTimer();
  const item = posts.find((entry) => entry.id === id) || posts[0];
  app.innerHTML = `${pageHero(item.title)}
    <section class="section">
      <div class="container content-layout">
        <article class="article-body">
          <img src="${item.img}" alt="${item.title}" style="width:100%;margin-bottom:26px">
          <span class="date">${item.date} · ${item.category}</span>
          <p>${item.excerpt}</p>
          <p>Originalni blog koristi opširne tekstove o zdravlju, pčelama i prirodnim sastojcima. Ova replika zadržava raspored, datume, kategorije, sliku i uvod, a tekst je skraćen za statički demo.</p>
          <p>Pročitajte povezane tekstove o medu, polenu, propolisu i matičnom mleču kroz istu blog strukturu.</p>
        </article>
        ${sidebar()}
      </div>
    </section>`;
}

function sidebar() {
  return `
    <aside class="sidebar">
      <section class="widget">
        <h3>Pretraga</h3>
        <form class="search-widget">
          <input type="search" placeholder="Search for:">
          <button type="submit">⌕</button>
        </form>
      </section>
      <section class="widget">
        <h3>Kategorije</h3>
        <ul>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#blog">O medu</a></li>
        </ul>
      </section>
      <section class="widget">
        <h3>Skorašnji članci</h3>
        ${posts.slice(0, 5).map((item) => `
          <div class="recent-item">
            <img src="${item.img}" alt="${item.title}" loading="lazy">
            <div><a href="#post-${item.id}">${item.title}</a><span>${item.date}</span></div>
          </div>
        `).join("")}
      </section>
    </aside>
  `;
}

function updateFooter() {
  document.getElementById("partnerStrip").innerHTML = assets.partners.map((img, index) => `<img src="${img}" alt="Partner ${index + 1}" loading="lazy">`).join("");
  document.getElementById("footerPosts").innerHTML = posts.slice(0, 3).map((item) => `
    <div class="mini-post">
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div><a href="#post-${item.id}">${item.title}</a><span>${item.date}</span></div>
    </div>
  `).join("");
}

function clearHeroTimer() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function startHero() {
  let active = 0;
  const slides = [...document.querySelectorAll("[data-hero-slide]")];
  const dots = [...document.querySelectorAll("[data-slide]")];
  function show(next) {
    active = next;
    slides.forEach((slide, index) => slide.classList.toggle("active", index === active));
    dots.forEach((dot, index) => dot.classList.toggle("active", index === active));
  }
  dots.forEach((dot) => dot.addEventListener("click", () => show(Number(dot.dataset.slide))));
  heroTimer = setInterval(() => show((active + 1) % slides.length), 5000);
}

function route() {
  primaryNav.classList.remove("open");
  mobileToggle.setAttribute("aria-expanded", "false");
  const hash = (window.location.hash || "#home").slice(1);
  shopPage = hash.startsWith("category-") || hash === "shop" ? shopPage : 1;
  if (hash.startsWith("product-")) {
    renderProduct(hash.replace("product-", ""));
  } else if (hash.startsWith("category-")) {
    renderShop(hash.replace("category-", ""));
  } else if (hash.startsWith("post-")) {
    renderPost(hash.replace("post-", ""));
  } else {
    const routes = {
      home: renderHome,
      shop: () => renderShop("all"),
      about: renderAbout,
      bees: renderBees,
      nature: renderNature,
      locations: renderLocations,
      blog: renderBlog,
      gallery: renderGallery,
      contact: renderContact,
      account: renderAccount,
      cart: renderCart,
      delivery: renderDelivery
    };
    (routes[hash] || renderHome)();
  }
  updateActiveNav(hash);
  document.querySelectorAll("img").forEach((img) => {
    img.loading = "eager";
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function updateActiveNav(hash) {
  document.querySelectorAll(".primary-nav a").forEach((link) => {
    const target = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", target === hash || (hash.startsWith("category-") && target === "shop"));
  });
}

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openCartDrawer() {
  renderMiniCart();
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function setupSearch() {
  const modal = document.getElementById("searchModal");
  const input = document.getElementById("siteSearch");
  const results = document.getElementById("searchResults");
  document.getElementById("searchOpen").addEventListener("click", () => {
    openModal(modal);
    input.focus();
  });
  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    if (!term) {
      results.innerHTML = "";
      return;
    }
    const foundProducts = products.filter((item) => item.name.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term)).slice(0, 6);
    const foundPosts = posts.filter((item) => item.title.toLowerCase().includes(term)).slice(0, 3);
    results.innerHTML = [
      ...foundProducts.map((item) => searchResult(`#product-${item.id}`, item.img, item.name, item.price)),
      ...foundPosts.map((item) => searchResult(`#post-${item.id}`, item.img, item.title, item.date))
    ].join("") || "<p>Nema rezultata.</p>";
  });
}

function searchResult(href, img, title, meta) {
  return `
    <a class="search-result" href="${href}">
      <img src="${img}" alt="${title}">
      <span><strong>${title}</strong><br>${meta}</span>
    </a>
  `;
}

function setupEvents() {
  mobileToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (event) => {
    const closeButton = event.target.closest("[data-close-modal]");
    if (closeButton) closeModal(closeButton.closest(".modal"));
    if (event.target.classList.contains("modal")) closeModal(event.target);

    if (event.target.closest("[data-cart-open]")) {
      openCartDrawer();
      return;
    }

    if (event.target.closest("[data-cart-close]")) {
      closeCartDrawer();
    }

    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      const row = addButton.closest(".quantity-row");
      const qtyInput = row?.querySelector("input[type='number']");
      addToCart(addButton.dataset.add, qtyInput ? qtyInput.value : 1);
      addButton.textContent = "Dodato";
      openCartDrawer();
      setTimeout(() => {
        addButton.textContent = "Dodaj u korpu";
      }, 1100);
    }

    const plus = event.target.closest("[data-cart-plus]");
    if (plus) {
      const id = plus.dataset.cartPlus;
      const line = cart.find((item) => item.id === id);
      setLineQty(id, (line?.qty || 0) + 1);
    }

    const minus = event.target.closest("[data-cart-minus]");
    if (minus) {
      const id = minus.dataset.cartMinus;
      const line = cart.find((item) => item.id === id);
      setLineQty(id, Math.max(0, (line?.qty || 0) - 1));
    }

    const remove = event.target.closest("[data-cart-remove]");
    if (remove) removeLine(remove.dataset.cartRemove);

    if (event.target.closest("[data-clear-cart]")) clearCart();
  });

  document.addEventListener("change", (event) => {
    const qtyInput = event.target.closest("[data-cart-qty]");
    if (qtyInput) setLineQty(qtyInput.dataset.cartQty, qtyInput.value);
  });

  document.addEventListener("submit", (event) => {
    if (event.target.matches("#couponForm")) {
      event.preventDefault();
      const code = event.target.querySelector("input").value.trim().toUpperCase();
      if (code === "MEDIVI10") {
        localStorage.setItem("mediviReplicaCoupon", code);
      } else {
        localStorage.removeItem("mediviReplicaCoupon");
      }
      updateCartUI();
      renderCart();
      return;
    }

    if (event.target.matches("#checkoutForm")) {
      event.preventDefault();
      const message = document.getElementById("checkoutMessage");
      if (message) message.textContent = "Porudžbina je zabeležena u lokalnoj demo korpi.";
      return;
    }

    if (event.target.matches(".newsletter, .contact-form, .account-form, .account-box, .search-widget")) {
      event.preventDefault();
    }
  });
  document.querySelector('a[href="#account"]').addEventListener("dblclick", (event) => {
    event.preventDefault();
    openModal(document.getElementById("loginModal"));
  });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 350));
}

function init() {
  updateCartUI();
  renderMegaMenu();
  updateFooter();
  setupSearch();
  setupEvents();
  window.addEventListener("hashchange", route);
  route();
}

init();
