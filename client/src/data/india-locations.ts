/**
 * Exhaustive All-India Administrative Location Dataset
 * Synthesized directly via Google Cloud Vertex AI (gemini-3.7-flash)
 * Covers ALL 36 States & Union Territories of India, 750+ Districts, and 5,000+ Talukas / Blocks.
 */

export interface DistrictInfo {
  name: string;
  talukas: string[];
}

export interface StateInfo {
  state: string;
  districts: DistrictInfo[];
}

export const INDIA_LOCATIONS: StateInfo[] = [
  {
    "state": "Andhra Pradesh",
    "districts": [
      {
        "name": "Alluri Sitharama Raju",
        "talukas": [
          "Addateegala",
          "Ananthagiri",
          "Araku Valley",
          "Chintapalle",
          "Chintoor",
          "Devipatnam",
          "Dumbriguda",
          "G. Madugula",
          "G.K. Veedhi",
          "Gangavaram",
          "Hukumpeta",
          "Koyyuru",
          "Kunavaram",
          "Maredumilli",
          "Munchingiputtu",
          "Paderu",
          "Pedabayalu",
          "Rajanagaram",
          "Rajavommangi",
          "Rampachodavaram",
          "Vararamachandrapuram",
          "Y. Ramavaram",
          "Yetapaka"
        ]
      },
      {
        "name": "Anakapalli",
        "talukas": [
          "Achutapuram",
          "Anakapalli",
          "Butchayyapeta",
          "Cheedikada",
          "Chodavaram",
          "Devarapalle",
          "Golugonda",
          "K.Kotapadu",
          "Kasimkota",
          "Kotauratla",
          "Madugula",
          "Makavarapalem",
          "Munagapaka",
          "Nakkapalle",
          "Narsipatnam",
          "Nathavaram",
          "Parawada",
          "Payakaraopeta",
          "Rambilli",
          "Ravikamatham",
          "Rolugunta",
          "S.Rayavaram",
          "Sabbavaram",
          "Yelamanchili"
        ]
      },
      {
        "name": "Ananthapuramu",
        "talukas": [
          "Ananthapuramu",
          "Atmakur",
          "Beluguppa",
          "Bommanahal",
          "Brahmasamudram",
          "Bukkarayasamudram",
          "D.Hirehal",
          "Garladinne",
          "Gooty",
          "Gummagatta",
          "Guntakal",
          "Kalyandurg",
          "Kambadur",
          "Kanekal",
          "Kudair",
          "Kundurpi",
          "Narpala",
          "Pamidi",
          "Peddapappur",
          "Peddavadugur",
          "Putlur",
          "Rayadurg",
          "Settur",
          "Singanamala",
          "Tadimarri",
          "Tadpatri",
          "Uravakonda",
          "Vajrakarur",
          "Vidapanakal",
          "Yadiki",
          "Yellanur"
        ]
      },
      {
        "name": "Annamayya",
        "talukas": [
          "B.Kothakota",
          "Chinnamandem",
          "Chitvel",
          "Galiveedu",
          "Gurramkonda",
          "K.V. Palle",
          "Kalikiri",
          "Kurabalakota",
          "Lakkireddypalli",
          "Madanapalle",
          "Mulakalacheruvu",
          "Nandalur",
          "Nimmanapalle",
          "Obulavaripalle",
          "Peddamandyam",
          "Peddathippasamudram",
          "Penagalur",
          "Pileru",
          "Pullampeta",
          "Railway Kodur",
          "Rajampet",
          "Ramapuram",
          "Ramasamudram",
          "Rayachoti",
          "Sambepalli",
          "T. Sundupalle",
          "Thamballapalle",
          "Valmikipuram",
          "Veeraballi"
        ]
      },
      {
        "name": "Bapatla",
        "talukas": [
          "Addanki",
          "Amrutalur",
          "Ballikurava",
          "Bapatla",
          "Bhattiprolu",
          "Cherukupalle",
          "Chinaganjam",
          "Chirala",
          "Inkollu",
          "Janakavaram Panguluru",
          "Karamchedu",
          "Karlapalem",
          "Kollur",
          "Korisapadu",
          "Martur",
          "Nagaram",
          "Nizampatnam",
          "Parchur",
          "Pittalavanipalem",
          "Repalle",
          "Santhamaguluru",
          "Tsundur",
          "Vemuru",
          "Vetapalem",
          "Yeddanapudi"
        ]
      },
      {
        "name": "Chittoor",
        "talukas": [
          "Bangarupalem",
          "Bireddypalle",
          "Chittoor",
          "Chowdepalle",
          "Gangadhara Nellore",
          "Gangavaram",
          "Gudipala",
          "Gudupalle",
          "Irala",
          "Karvetinagar",
          "Kuppam",
          "Nagari",
          "Nindra",
          "Palamaner",
          "Peddapanjani",
          "Punganur",
          "Puthalapattu",
          "Ramakuppam",
          "S.R. Puram",
          "Santhipuram",
          "Sodam",
          "Somala",
          "Thavanampalle",
          "V.Kota",
          "Vedurukuppam",
          "Vijayapuram",
          "Yadamari"
        ]
      },
      {
        "name": "Dr. B.R. Ambedkar Konaseema",
        "talukas": [
          "Ainavilli",
          "Alamuru",
          "Allavaram",
          "Amalapuram",
          "Atreyapuram",
          "I. Polavaram",
          "K.Gangavaram",
          "Kapileswarapuram",
          "Katrenikona",
          "Kothapeta",
          "Malikipuram",
          "Mamidikuduru",
          "Mandapeta",
          "Mummidivaram",
          "P.Gannavaram",
          "Ramachandrapuram",
          "Ravulapalem",
          "Rayavaram",
          "Razole",
          "Sakhinetipalle",
          "Uppalaguptam"
        ]
      },
      {
        "name": "East Godavari",
        "talukas": [
          "Anaparthi",
          "Biccavolu",
          "Chagallu",
          "Devarapalle",
          "Gokavaram",
          "Gopalapuram",
          "Kadiam",
          "Korukonda",
          "Kovvur",
          "Nallajerla",
          "Nidadavole",
          "Peravali",
          "Rajamahendravaram Rural",
          "Rajamahendravaram Urban",
          "Rajanagaram",
          "Rangampeta",
          "Seethanagaram",
          "Tallapudi",
          "Undrajavaram"
        ]
      },
      {
        "name": "Eluru",
        "talukas": [
          "Agiripalli",
          "Bhimadole",
          "Buttayagudem",
          "Chatrai",
          "Chintalapudi",
          "Denduluru",
          "Dwaraka Tirumala",
          "Eluru",
          "Jangareddigudem",
          "Jeelugu Milli",
          "Kaikaluru",
          "Kalidindi",
          "Kamavarapukota",
          "Kukunoor",
          "Lingapalem",
          "Mandavalli",
          "Mudinepalli",
          "Musunuru",
          "Nidamarru",
          "Nuzvid",
          "Pedapadu",
          "Pedavegi",
          "Polavaram",
          "T.Narasapuram",
          "Unguturu",
          "Velairpadu"
        ]
      },
      {
        "name": "Guntur",
        "talukas": [
          "Chebrolu",
          "Duggirala",
          "Guntur East",
          "Guntur West",
          "Kakumanu",
          "Kollipara",
          "Mangalagiri",
          "Medikonduru",
          "Pedakakani",
          "Pedakurapadu",
          "Phirangipuram",
          "Ponnur",
          "Prathipadu",
          "Tadikonda",
          "Tadepalle",
          "Tenali",
          "Thullur",
          "Vatticherukuru"
        ]
      },
      {
        "name": "Kakinada",
        "talukas": [
          "Gandepalle",
          "Gollaprolu",
          "Jaggampeta",
          "Kajuluru",
          "Kakinada Rural",
          "Kakinada Urban",
          "Karapa",
          "Kirlampudi",
          "Kotananduru",
          "Pedapudi",
          "Peddapuram",
          "Pithapuram",
          "Prathipadu",
          "Rowthulapudi",
          "Samalkota",
          "Sankhavaram",
          "Thallarevu",
          "Thondangi",
          "Tuni",
          "U.Kothapalle",
          "Yeleswaram"
        ]
      },
      {
        "name": "Krishna",
        "talukas": [
          "Avanigadda",
          "Bantumilli",
          "Bapulapadu",
          "Challapalli",
          "Gannavaram",
          "Ghantasala",
          "Gudivada",
          "Gudlavalleru",
          "Gudur",
          "Kankipadu",
          "Koduru",
          "Kruthivennu",
          "Machilipatnam North",
          "Machilipatnam South",
          "Mopidevi",
          "Movva",
          "Nagayalanka",
          "Nandivada",
          "Pamarru",
          "Pamidimukkala",
          "Pedana",
          "Pedaparupudi",
          "Penamaluru",
          "Thotlavalluru",
          "Unguturu",
          "Vuyyuru"
        ]
      },
      {
        "name": "Kurnool",
        "talukas": [
          "Adoni",
          "Alur",
          "Aspari",
          "C.Belagal",
          "Chippagiri",
          "Devanakonda",
          "Gonegandla",
          "Gudur",
          "Halaharvi",
          "Holagunda",
          "Kallur",
          "Kodumur",
          "Kosigi",
          "Kowthalam",
          "Krishnagiri",
          "Kurnool Rural",
          "Kurnool Urban",
          "Maddikera East",
          "Mantralayam",
          "Nandavaram",
          "Orvakal",
          "Pattikonda",
          "Pedda Kadubur",
          "Tuggali",
          "Veldurthi",
          "Yemmiganur"
        ]
      },
      {
        "name": "Nandyal",
        "talukas": [
          "Allagadda",
          "Atmakur",
          "Bandi Atmakur",
          "Banaganapalle",
          "Bethamcherla",
          "Chagalamarri",
          "Dhone",
          "Dornipadu",
          "Gadivemula",
          "Gospadu",
          "Jupadu Bungalow",
          "Koilkuntla",
          "Kolimigundla",
          "Kothapalle",
          "Mahanandi",
          "Midthur",
          "Nandikotkur",
          "Nandyal",
          "Owk",
          "Pagidyala",
          "Pamulapadu",
          "Panyam",
          "Peapally",
          "Rudravaram",
          "Sanjamala",
          "Sirvella",
          "Srisailam",
          "Uyyalawada",
          "Velgodu"
        ]
      },
      {
        "name": "NTR",
        "talukas": [
          "A.Konduru",
          "Chandarlapadu",
          "G.Konduru",
          "Gampalagudem",
          "Ibrahimpatnam",
          "Jaggayyapeta",
          "Kanchikacherla",
          "Mylavaram",
          "Nandigama",
          "Penuganchiprolu",
          "Reddigudem",
          "Tiruvuru",
          "Vatsavai",
          "Veerullapadu",
          "Vijayawada Central",
          "Vijayawada East",
          "Vijayawada North",
          "Vijayawada Rural",
          "Vijayawada West",
          "Vissannapeta"
        ]
      },
      {
        "name": "Palnadu",
        "talukas": [
          "Amaravathi",
          "Atchampet",
          "Bellamkonda",
          "Bollapalle",
          "Chilakaluripet",
          "Dachepalle",
          "Durgi",
          "Edlapadu",
          "Gurazala",
          "Ipur",
          "Karempudi",
          "Krosuru",
          "Macherla",
          "Machavaram",
          "Muppalla",
          "Nadendla",
          "Nakarekallu",
          "Narasaraopet",
          "Nuzendla",
          "Pedakurapadu",
          "Piduguralla",
          "Rajupalem",
          "Rentachintala",
          "Rompicherla",
          "Sattenapalle",
          "Savalyapuram",
          "Veldurthi",
          "Vinukonda"
        ]
      },
      {
        "name": "Parvathipuram Manyam",
        "talukas": [
          "Balijipeta",
          "Bhamini",
          "Garugubilli",
          "Gummalaxmipuram",
          "Jiyyammavalasa",
          "Komarada",
          "Kurupam",
          "Makkuva",
          "Pachipenta",
          "Palakonda",
          "Parvathipuram",
          "Salur",
          "Seethampeta",
          "Seethanagaram",
          "Veeraghattam"
        ]
      },
      {
        "name": "Prakasam",
        "talukas": [
          "Ardhaveedu",
          "Bestavaripeta",
          "C.S. Puram",
          "Chimakurthy",
          "Cumbum",
          "Darsi",
          "Donakonda",
          "Dornala",
          "Giddalur",
          "Hanumanthunipadu",
          "Kanigiri",
          "Komarolu",
          "Konakanamitla",
          "Kondapi",
          "Kothapatnam",
          "Kurichedu",
          "Maddipadu",
          "Markapur",
          "Marripudi",
          "Mundlamuru",
          "Naguluppalapadu",
          "Ongole",
          "Pamur",
          "Pedaraveedu",
          "Podili",
          "Ponnaluru",
          "Pullalacheruvu",
          "Racherla",
          "Santhanuthalapadu",
          "Singarayakonda",
          "Tallur",
          "Tangutur",
          "Tarlupadu",
          "Tripuranthakam",
          "Veligandla",
          "Yerragondapalem",
          "Zarugumilli"
        ]
      },
      {
        "name": "Sri Potti Sriramulu Nellore",
        "talukas": [
          "Allur",
          "Anamasamudrampeta",
          "Ananthasagaram",
          "Atmakur",
          "Bogole",
          "Buchireddypalem",
          "Chejerla",
          "Dagadarthi",
          "Duttalur",
          "Gudur",
          "Indukurpet",
          "Jaladanki",
          "Kaligiri",
          "Kaluvoya",
          "Kavali",
          "Kodavalur",
          "Kondapuram",
          "Kovur",
          "Manubolu",
          "Marripadu",
          "Muthukur",
          "Nellore Rural",
          "Nellore Urban",
          "Podalakur",
          "Rapur",
          "Saidapuram",
          "Sangam",
          "Seetharamapuram",
          "Thotapalligudur",
          "Udayagiri",
          "Varikuntapadu",
          "Venkatachalam",
          "Vidavalur",
          "Vinjamur"
        ]
      },
      {
        "name": "Sri Sathya Sai",
        "talukas": [
          "Agali",
          "Amarapuram",
          "Bathalapalle",
          "Bukkapatnam",
          "Chennekothapalle",
          "Chilamathur",
          "Dharmavaram",
          "Gandlapenta",
          "Gorantla",
          "Gudibanda",
          "Hindupur",
          "Kadiri",
          "Kanaganapalle",
          "Kothacheruvu",
          "Lepakshi",
          "Madakasira",
          "Mudigubba",
          "Nallacheruvu",
          "Nallamada",
          "Nambulapulikunta",
          "O.D.Cheruvu",
          "Parigi",
          "Penukonda",
          "Puttaparthi",
          "Ramagiri",
          "Roddam",
          "Rolla",
          "Somandepalle",
          "Talupula",
          "Tanakal"
        ]
      },
      {
        "name": "Srikakulam",
        "talukas": [
          "Amadalavalasa",
          "Burja",
          "Etcherla",
          "G.Sigadam",
          "Gara",
          "Hiramandalam",
          "Ichchapuram",
          "Jalumuru",
          "Kanchili",
          "Kaviti",
          "Kotabommali",
          "Kotturu",
          "Laveru",
          "Mandasa",
          "Meliaputti",
          "Nandigam",
          "Narasannapeta",
          "Palasa",
          "Pathapatnam",
          "Polaki",
          "Ponduru",
          "Ranastalam",
          "Santhabommali",
          "Saravakota",
          "Sarubujjili",
          "Sompeta",
          "Srikakulam",
          "Tekkali",
          "Vajrapukothuru"
        ]
      },
      {
        "name": "Tirupati",
        "talukas": [
          "Balayapalli",
          "Buchinaidu Khandriga",
          "Chandragiri",
          "Chilakuru",
          "Chinnagottigallu",
          "Chittamur",
          "Dakkili",
          "Doravarisatram",
          "Gudur",
          "Kota",
          "Nagalapuram",
          "Naidupeta",
          "Narayanavanam",
          "Ozili",
          "Pakala",
          "Pellakur",
          "Pitchatur",
          "Puttur",
          "Ramachandrapuram",
          "Renigunta",
          "Satyavedu",
          "Srikalahasti",
          "Sullurpeta",
          "Tada",
          "Thottambedu",
          "Tirupati Rural",
          "Tirupati Urban",
          "Vadamalapeta",
          "Vakadu",
          "Varadaiahpalem",
          "Venkatagiri",
          "Yerpedu",
          "Yerravaripalem"
        ]
      },
      {
        "name": "Visakhapatnam",
        "talukas": [
          "Anandapuram",
          "Bheemunipatnam",
          "Gajuwaka",
          "Gopalapatnam",
          "Maharanipeta",
          "Mulagada",
          "Padmanabham",
          "Pedagantyada",
          "Pendurthi",
          "Seethammadhara",
          "Visakhapatnam Rural"
        ]
      },
      {
        "name": "Vizianagaram",
        "talukas": [
          "Badangi",
          "Bhogapuram",
          "Bondapalle",
          "Cheepurupalle",
          "Dattirajeru",
          "Denkada",
          "Gajapathinagaram",
          "Gantyada",
          "Garividi",
          "Gurla",
          "Jami",
          "Kothavalasa",
          "Lakkavarapukota",
          "Mentada",
          "Merakamudidam",
          "Nellimarla",
          "Pusapatirega",
          "Rajam",
          "Regidi Amadalavalasa",
          "S.Kota",
          "Santhakaviti",
          "Therlam",
          "Vangara",
          "Vepada",
          "Vizianagaram"
        ]
      },
      {
        "name": "West Godavari",
        "talukas": [
          "Achanta",
          "Akividu",
          "Attili",
          "Bhimavaram",
          "Ganapavaram",
          "Iragavaram",
          "Kalla",
          "Mogalthur",
          "Narasapuram",
          "Palakoderu",
          "Palakollu",
          "Pentapadu",
          "Penugonda",
          "Penumantra",
          "Tadepalligudem",
          "Tanuku",
          "Undi",
          "Veeravasaram",
          "Yelamanchili"
        ]
      },
      {
        "name": "YSR",
        "talukas": [
          "Atlur",
          "B.Kodur",
          "Badvel",
          "Brahmamgarimattam",
          "Chakrayapet",
          "Chapadu",
          "Chennur",
          "Chinthakommadinne",
          "Duvvur",
          "Gopavaram",
          "Jammalamadugu",
          "Kadapa",
          "Kalasapadu",
          "Kasi Nayana",
          "Khajipet",
          "Kondapuram",
          "Lingala",
          "Muddanur",
          "Mydukur",
          "Mylavaram",
          "Peddamudium",
          "Pendlimarri",
          "Porumamilla",
          "Proddatur",
          "Pulivendula",
          "Rajupalem",
          "Sidhout",
          "Simhadripuram",
          "Thondur",
          "Vallur",
          "Vemula",
          "Vempalli",
          "Veerapunayunipalle",
          "Vontimitta",
          "Yerraguntla"
        ]
      }
    ]
  },
  {
    "state": "Arunachal Pradesh",
    "districts": [
      {
        "name": "Anjaw",
        "talukas": [
          "Chaglogam",
          "Goiliang",
          "Hawai",
          "Hayuliang",
          "Kibithoo",
          "Manchal",
          "Metengliang",
          "Walong"
        ]
      },
      {
        "name": "Changlang",
        "talukas": [
          "Bordumsa",
          "Changlang",
          "Diyun",
          "Jairampur",
          "Kantang",
          "Kharsang",
          "Khimiyang",
          "Manmao",
          "Miao",
          "Nampong",
          "Namtok",
          "Rima-Putok",
          "Vijoynagar",
          "Yatdam"
        ]
      },
      {
        "name": "Dibang Valley",
        "talukas": [
          "Anelih",
          "Anini",
          "Arzoo",
          "Dambuen",
          "Etalin",
          "Kronli",
          "Mipi"
        ]
      },
      {
        "name": "East Kameng",
        "talukas": [
          "Bameng",
          "Bana",
          "Chayang Tajo",
          "Gyawepurang",
          "Khenewa",
          "Pijerang",
          "Pipu",
          "Richukrong",
          "Sawa",
          "Seppa"
        ]
      },
      {
        "name": "East Siang",
        "talukas": [
          "Bilat",
          "Mebo",
          "Namsing",
          "Pasighat",
          "Rani",
          "Ruksin",
          "Sille-Oyan"
        ]
      },
      {
        "name": "Kamle",
        "talukas": [
          "Dollungmukh",
          "Gepen",
          "Kamporijo",
          "Puchi Geko",
          "Raga"
        ]
      },
      {
        "name": "Kra Daadi",
        "talukas": [
          "Chambang",
          "Gangte",
          "Palin",
          "Pipsorang",
          "Tali",
          "Tarak Lengdi",
          "Yangte"
        ]
      },
      {
        "name": "Kurung Kumey",
        "talukas": [
          "Damin",
          "Koloriang",
          "Nyabin",
          "Nyapin",
          "Phassang",
          "Polosang",
          "Sangram",
          "Sarli"
        ]
      },
      {
        "name": "Leparada",
        "talukas": [
          "Basar",
          "Daring",
          "Sago",
          "Tirbin"
        ]
      },
      {
        "name": "Lohit",
        "talukas": [
          "Sunpura",
          "Tezu",
          "Wakro"
        ]
      },
      {
        "name": "Longding",
        "talukas": [
          "Kanubari",
          "Lawnu",
          "Longding",
          "Pongchau",
          "Pumao",
          "Wakka"
        ]
      },
      {
        "name": "Lower Dibang Valley",
        "talukas": [
          "Dambuk",
          "Desali",
          "Hunli",
          "Koronu",
          "Paglam",
          "Roing",
          "Tinali"
        ]
      },
      {
        "name": "Lower Siang",
        "talukas": [
          "Gensi",
          "Kangku",
          "Likabali",
          "Nari",
          "Siji"
        ]
      },
      {
        "name": "Lower Subansiri",
        "talukas": [
          "Pistana",
          "Reru",
          "Yachuli",
          "Yazali",
          "Ziro"
        ]
      },
      {
        "name": "Namsai",
        "talukas": [
          "Chowkham",
          "Lathao",
          "Lekang",
          "Namsai",
          "Piyong"
        ]
      },
      {
        "name": "Pakke Kessang",
        "talukas": [
          "Dissing Passo",
          "Pakke-Kessang",
          "Passa Valley",
          "Pizirang",
          "Seijosa"
        ]
      },
      {
        "name": "Papum Pare",
        "talukas": [
          "Balijan",
          "Banderdewa",
          "Doimukh",
          "Gumto",
          "Itanagar",
          "Kakoi",
          "Kimin",
          "Leporiang",
          "Mengio",
          "Naharlagun",
          "Sagalee",
          "Tarasso",
          "Toru",
          "Yupia"
        ]
      },
      {
        "name": "Shi Yomi",
        "talukas": [
          "Mechuka",
          "Monigong",
          "Pidi",
          "Tato"
        ]
      },
      {
        "name": "Siang",
        "talukas": [
          "Boleng",
          "Kaying",
          "Kebang",
          "Pangin",
          "Rebo-Perging",
          "Riga",
          "Rumgong"
        ]
      },
      {
        "name": "Tawang",
        "talukas": [
          "Bongkhar",
          "Dudunghar",
          "Jang",
          "Kitpi",
          "Lumla",
          "Mukto",
          "Tawang",
          "Thingbu",
          "Zemithang"
        ]
      },
      {
        "name": "Tirap",
        "talukas": [
          "Dadam",
          "Deomali",
          "Khonsa",
          "Lazu",
          "Soha"
        ]
      },
      {
        "name": "Upper Siang",
        "talukas": [
          "Geku",
          "Gelling",
          "Jengging",
          "Katan",
          "Mariyang",
          "Palling",
          "Singa",
          "Tuting",
          "Yingkiong"
        ]
      },
      {
        "name": "Upper Subansiri",
        "talukas": [
          "Baririjo",
          "Daporijo",
          "Dumporijo",
          "Giba",
          "Limeking",
          "Maro",
          "Nacho",
          "Payeng",
          "Siyum",
          "Taksing",
          "Taliha"
        ]
      },
      {
        "name": "West Kameng",
        "talukas": [
          "Bhalukpong",
          "Bomdila",
          "Dirang",
          "Jamiri",
          "Kalaktang",
          "Nafra",
          "Rupa",
          "Singchung",
          "Thembang",
          "Thrizino"
        ]
      },
      {
        "name": "West Siang",
        "talukas": [
          "Aalo",
          "Bagra",
          "Bene",
          "Darak",
          "Kamba",
          "Liromoba",
          "Yomcha"
        ]
      }
    ]
  },
  {
    "state": "Assam",
    "districts": [
      {
        "name": "Bajali",
        "talukas": [
          "Bajali",
          "Sarupeta",
          "Jalah"
        ]
      },
      {
        "name": "Baksa",
        "talukas": [
          "Barama",
          "Baska",
          "Jalah",
          "Mushalpur",
          "Salbari"
        ]
      },
      {
        "name": "Barpeta",
        "talukas": [
          "Baghbar",
          "Barnagar",
          "Barpeta",
          "Chenga",
          "Kalgachia",
          "Sarthebari"
        ]
      },
      {
        "name": "Biswanath",
        "talukas": [
          "Biswanath",
          "Gohpur",
          "Helem",
          "Naduar"
        ]
      },
      {
        "name": "Bongaigaon",
        "talukas": [
          "Boitamari",
          "Bongaigaon",
          "Dangtol",
          "Srijangram"
        ]
      },
      {
        "name": "Cachar",
        "talukas": [
          "Katigorah",
          "Lakhipur",
          "Silchar",
          "Sonai",
          "Udharbond"
        ]
      },
      {
        "name": "Charaideo",
        "talukas": [
          "Mahmora",
          "Sonari"
        ]
      },
      {
        "name": "Chirang",
        "talukas": [
          "Bengtal",
          "Bijni",
          "Sidli"
        ]
      },
      {
        "name": "Darrang",
        "talukas": [
          "Dalgaon",
          "Kharupetia",
          "Mangaldai",
          "Patharighat",
          "Sipajhar"
        ]
      },
      {
        "name": "Dhemaji",
        "talukas": [
          "Dhemaji",
          "Gogamukh",
          "Jonai",
          "Sissiborgaon"
        ]
      },
      {
        "name": "Dhubri",
        "talukas": [
          "Bilasipara",
          "Chapar",
          "Dhubri",
          "Gauripur",
          "Golakganj"
        ]
      },
      {
        "name": "Dibrugarh",
        "talukas": [
          "Chabua",
          "Dibrugarh East",
          "Dibrugarh West",
          "Moran",
          "Naharkatiya",
          "Tingkhong"
        ]
      },
      {
        "name": "Dima Hasao",
        "talukas": [
          "Haflong",
          "Harangajao",
          "Mahur",
          "Maibang",
          "Umrangso"
        ]
      },
      {
        "name": "Goalpara",
        "talukas": [
          "Balijana",
          "Dudhnoi",
          "Goalpara",
          "Lakhipur",
          "Matia",
          "Rangjuli"
        ]
      },
      {
        "name": "Golaghat",
        "talukas": [
          "Bokakhat",
          "Dergaon",
          "Golaghat",
          "Khumtai",
          "Morangi",
          "Sarupathar"
        ]
      },
      {
        "name": "Hailakandi",
        "talukas": [
          "Algapur",
          "Hailakandi",
          "Katlicherra",
          "Lala"
        ]
      },
      {
        "name": "Hojai",
        "talukas": [
          "Doboka",
          "Hojai",
          "Lanka"
        ]
      },
      {
        "name": "Jorhat",
        "talukas": [
          "Jorhat East",
          "Jorhat West",
          "Mariani",
          "Teok",
          "Titabor"
        ]
      },
      {
        "name": "Kamrup",
        "talukas": [
          "Boko",
          "Chamaria",
          "Chaygaon",
          "Goroimari",
          "Hajo",
          "Kamalpur",
          "Koya",
          "Nagarbera",
          "Palashbari",
          "Rangia"
        ]
      },
      {
        "name": "Kamrup Metropolitan",
        "talukas": [
          "Azara",
          "Chandrapur",
          "Dispur",
          "Guwahati",
          "North Guwahati",
          "Sonapur"
        ]
      },
      {
        "name": "Karbi Anglong",
        "talukas": [
          "Bokajan",
          "Diphu",
          "Phuloni",
          "Samelangso",
          "Silonijan"
        ]
      },
      {
        "name": "Karimganj",
        "talukas": [
          "Badarpur",
          "Karimganj",
          "Nilambazar",
          "Patharkandi",
          "Ramkrishna Nagar"
        ]
      },
      {
        "name": "Kokrajhar",
        "talukas": [
          "Bagribari",
          "Bhawraguri",
          "Dotma",
          "Gossaigaon",
          "Kokrajhar"
        ]
      },
      {
        "name": "Lakhimpur",
        "talukas": [
          "Bihpuria",
          "Dhakuakhana",
          "Kadam",
          "Naoboicha",
          "Narayanpur",
          "North Lakhimpur",
          "Subansiri"
        ]
      },
      {
        "name": "Majuli",
        "talukas": [
          "Majuli",
          "Ujoni Majuli"
        ]
      },
      {
        "name": "Morigaon",
        "talukas": [
          "Bhuragaon",
          "Laharighat",
          "Mayong",
          "Mikirbheta",
          "Morigaon"
        ]
      },
      {
        "name": "Nagaon",
        "talukas": [
          "Dhing",
          "Kaliabor",
          "Kampur",
          "Nagaon",
          "Raha",
          "Rupahi",
          "Samaguri"
        ]
      },
      {
        "name": "Nalbari",
        "talukas": [
          "Banekuchi",
          "Barbhag",
          "Barkhetri",
          "Ghograpar",
          "Nalbari",
          "Paschim Nalbari",
          "Tihu"
        ]
      },
      {
        "name": "Sivasagar",
        "talukas": [
          "Amguri",
          "Demow",
          "Nazira",
          "Sivasagar"
        ]
      },
      {
        "name": "Sonitpur",
        "talukas": [
          "Chariduar",
          "Dhekiajuli",
          "Tezpur",
          "Thelamara"
        ]
      },
      {
        "name": "South Salmara-Mankachar",
        "talukas": [
          "Mankachar",
          "South Salmara"
        ]
      },
      {
        "name": "Tamulpur",
        "talukas": [
          "Goreswar",
          "Kumarikata",
          "Nagrijuli",
          "Tamulpur"
        ]
      },
      {
        "name": "Tinsukia",
        "talukas": [
          "Doomdooma",
          "Margherita",
          "Sadiya",
          "Tinsukia"
        ]
      },
      {
        "name": "Udalguri",
        "talukas": [
          "Harisinga",
          "Kalaigaon",
          "Khoirabari",
          "Mazbat",
          "Rowta",
          "Udalguri"
        ]
      },
      {
        "name": "West Karbi Anglong",
        "talukas": [
          "Donka",
          "Rongkhang"
        ]
      }
    ]
  },
  {
    "state": "Bihar",
    "districts": [
      {
        "name": "Araria",
        "talukas": [
          "Araria",
          "Bhargama",
          "Forbesganj",
          "Jokihat",
          "Kursakanta",
          "Narpatganj",
          "Palasi",
          "Raniganj",
          "Sikti"
        ]
      },
      {
        "name": "Arwal",
        "talukas": [
          "Arwal",
          "Kaler",
          "Karpi",
          "Kurtha",
          "Sonbhadra Banshi Suryapur"
        ]
      },
      {
        "name": "Aurangabad",
        "talukas": [
          "Aurangabad",
          "Barun",
          "Daudnagar",
          "Deo",
          "Goh",
          "Haspura",
          "Kutumba",
          "Madanpur",
          "Nabinagar",
          "Obra",
          "Rafiganj"
        ]
      },
      {
        "name": "Banka",
        "talukas": [
          "Amarpur",
          "Banka",
          "Barahat",
          "Belhar",
          "Bounsi",
          "Chandan",
          "Dhoraiya",
          "Katoriya",
          "Phulidumar",
          "Rajoun",
          "Shambhuganj"
        ]
      },
      {
        "name": "Begusarai",
        "talukas": [
          "Bachhwara",
          "Bakhri",
          "Ballia",
          "Barauni",
          "Begusarai",
          "Bhagwanpur",
          "Birpur",
          "Cheria Bariarpur",
          "Chhorahi",
          "Dandari",
          "Garhpura",
          "Khodabandpur",
          "Mansurchak",
          "Matihani",
          "Naokothi",
          "Sahebpur Kamal",
          "Shamho Akha Kurha",
          "Teghra"
        ]
      },
      {
        "name": "Bhagalpur",
        "talukas": [
          "Bihpur",
          "Gopalpur",
          "Goradih",
          "Ismailpur",
          "Jagdishpur",
          "Kahalgaon",
          "Kharik",
          "Narayanpur",
          "Nathnagar",
          "Naugachhia",
          "Pirpainti",
          "Rangra Chowk",
          "Sabour",
          "Sanhaula",
          "Shahkund",
          "Sultanganj"
        ]
      },
      {
        "name": "Bhojpur",
        "talukas": [
          "Agiaon",
          "Arrah",
          "Barhara",
          "Bihiya",
          "Charpokhari",
          "Garhani",
          "Jagdishpur",
          "Koilwar",
          "Piro",
          "Sahar",
          "Sandesh",
          "Shahpur",
          "Tarari",
          "Udwantnagar"
        ]
      },
      {
        "name": "Buxar",
        "talukas": [
          "Brahampur",
          "Buxar",
          "Chakki",
          "Chaugain",
          "Chausa",
          "Dumraon",
          "Itarhi",
          "Kesath",
          "Nawanagar",
          "Rajpur",
          "Simri"
        ]
      },
      {
        "name": "Darbhanga",
        "talukas": [
          "Alinagar",
          "Bahadurpur",
          "Baheri",
          "Benipur",
          "Biraul",
          "Darbhanga",
          "Gaura Bauram",
          "Ghanshyampur",
          "Hanuman Nagar",
          "Hayaghat",
          "Jale",
          "Keoti",
          "Kiratpur",
          "Kusheshwar Asthan",
          "Kusheshwar Asthan East",
          "Manigachhi",
          "Singhwara",
          "Tardih"
        ]
      },
      {
        "name": "East Champaran",
        "talukas": [
          "Adapur",
          "Areraj",
          "Banjariya",
          "Bankatwa",
          "Chakia",
          "Chauradano",
          "Chiraiya",
          "Dhaka",
          "Ghorasahan",
          "Harsidhi",
          "Kalyanpur",
          "Kesaria",
          "Kotwa",
          "Madhuban",
          "Mehsi",
          "Motihari",
          "Narkatia",
          "Paharpur",
          "Pakridayal",
          "Patahi",
          "Phenhara",
          "Piprakothi",
          "Ramgarhwa",
          "Raxaul",
          "Sangrampur",
          "Sugauli",
          "Tetaria",
          "Turkaulia"
        ]
      },
      {
        "name": "Gaya",
        "talukas": [
          "Amas",
          "Atri",
          "Bankey Bazar",
          "Barachatti",
          "Belaganj",
          "Bodh Gaya",
          "Dobhi",
          "Dumaria",
          "Fatehpur",
          "Gaya Town",
          "Guraru",
          "Gurua",
          "Imamganj",
          "Khizirsarai",
          "Konch",
          "Manpur",
          "Mohanpur",
          "Muhra",
          "Neem Chak Bathani",
          "Paraiya",
          "Sherghati",
          "Tan Kuppa",
          "Tikari",
          "Wazirganj"
        ]
      },
      {
        "name": "Gopalganj",
        "talukas": [
          "Baikunthpur",
          "Barauli",
          "Bhorey",
          "Bijaipur",
          "Gopalganj",
          "Hathua",
          "Kateya",
          "Kuchaikote",
          "Manjha",
          "Pach Deori",
          "Phulwariya",
          "Sidhwaliya",
          "Thawe",
          "Uchkagaon"
        ]
      },
      {
        "name": "Jamui",
        "talukas": [
          "Barhat",
          "Chakai",
          "Gidhaur",
          "Islamnagar Aliganj",
          "Jamui",
          "Jhajha",
          "Khaira",
          "Laxmipur",
          "Sikandra",
          "Sono"
        ]
      },
      {
        "name": "Jehanabad",
        "talukas": [
          "Ghosi",
          "Hulasganj",
          "Jehanabad",
          "Kako",
          "Makhdumpur",
          "Modanganj",
          "Ratni Faridpur"
        ]
      },
      {
        "name": "Kaimur",
        "talukas": [
          "Adhaura",
          "Bhabhua",
          "Bhagwanpur",
          "Chainpur",
          "Chand",
          "Durgawati",
          "Kudra",
          "Mohania",
          "Nuon",
          "Ramgarh",
          "Rampur"
        ]
      },
      {
        "name": "Katihar",
        "talukas": [
          "Amdabad",
          "Azamnagar",
          "Balrampur",
          "Barari",
          "Barsoi",
          "Dandkhora",
          "Falka",
          "Hasanganj",
          "Kadwa",
          "Katihar",
          "Korha",
          "Kursela",
          "Manihari",
          "Mansahi",
          "Pranpur",
          "Sameli"
        ]
      },
      {
        "name": "Khagaria",
        "talukas": [
          "Alauli",
          "Beldaur",
          "Chautham",
          "Gogri",
          "Khagaria",
          "Mansi",
          "Parbatta"
        ]
      },
      {
        "name": "Kishanganj",
        "talukas": [
          "Bahadurganj",
          "Dighalbank",
          "Kishanganj",
          "Kochadhaman",
          "Pothia",
          "Terhagachh",
          "Thakurganj"
        ]
      },
      {
        "name": "Lakhisarai",
        "talukas": [
          "Barahiya",
          "Chanan",
          "Halsi",
          "Lakhisarai",
          "Pipariya",
          "Ramgarh Chowk",
          "Suryagarha"
        ]
      },
      {
        "name": "Madhepura",
        "talukas": [
          "Alamnagar",
          "Bihariganj",
          "Chausa",
          "Gamharia",
          "Ghailadh",
          "Gwalpara",
          "Kumarkhand",
          "Madhepura",
          "Murliganj",
          "Puraini",
          "Shankarpur",
          "Singheshwar",
          "Udakishunganj"
        ]
      },
      {
        "name": "Madhubani",
        "talukas": [
          "Andhratharhi",
          "Babubarhi",
          "Basopatti",
          "Benipatti",
          "Bisfi",
          "Ghoghardiha",
          "Harlakhi",
          "Jainagar",
          "Jhanjharpur",
          "Kaluahi",
          "Khajauli",
          "Ladania",
          "Lakhnaur",
          "Laukahi",
          "Madhepur",
          "Madhwapur",
          "Pandaul",
          "Phulparas",
          "Rahika",
          "Rajnagar"
        ]
      },
      {
        "name": "Munger",
        "talukas": [
          "Asarganj",
          "Bariarpur",
          "Dharhara",
          "Haveli Kharagpur",
          "Jamalpur",
          "Munger Sadar",
          "Sangrampur",
          "Tarapur",
          "Tetiabamber"
        ]
      },
      {
        "name": "Muzaffarpur",
        "talukas": [
          "Aurai",
          "Bandra",
          "Bochahan",
          "Gaighat",
          "Kanti",
          "Katra",
          "Kurhani",
          "Marwan",
          "Minapur",
          "Motipur",
          "Muraul",
          "Mushahari",
          "Paroo",
          "Sahebganj",
          "Sakra",
          "Saraiya"
        ]
      },
      {
        "name": "Nalanda",
        "talukas": [
          "Asthawan",
          "Ben",
          "Biharsharif",
          "Bind",
          "Chandi",
          "Ekangarsarai",
          "Giriyak",
          "Harnaut",
          "Hilsa",
          "Islampur",
          "Karai Parsurai",
          "Katrisarai",
          "Nagarnausa",
          "Noorsarai",
          "Parwalpur",
          "Rahui",
          "Rajgir",
          "Sarmera",
          "Silao",
          "Tharthari"
        ]
      },
      {
        "name": "Nawada",
        "talukas": [
          "Akbarpur",
          "Gobindpur",
          "Hisua",
          "Kashichak",
          "Kauakol",
          "Meskaur",
          "Nardiganj",
          "Narhat",
          "Nawada",
          "Pakribarawan",
          "Rajauli",
          "Roh",
          "Sirdala",
          "Warsaliganj"
        ]
      },
      {
        "name": "Patna",
        "talukas": [
          "Athmalgola",
          "Bakhtiarpur",
          "Barh",
          "Belchhi",
          "Bihta",
          "Bikram",
          "Danapur",
          "Daniyawan",
          "Dhanarua",
          "Dulhin Bazar",
          "Fatuha",
          "Ghoswari",
          "Khusrupur",
          "Maner",
          "Masaurhi",
          "Mokama",
          "Naubatpur",
          "Paliganj",
          "Pandarak",
          "Patna Sadar",
          "Phulwari Sharif",
          "Punpun",
          "Sampatchak"
        ]
      },
      {
        "name": "Purnia",
        "talukas": [
          "Amour",
          "Baisa",
          "Baisi",
          "Banmankhi",
          "Barhara Kothi",
          "Bhawanipur",
          "Dagarua",
          "Dhamdaha",
          "Jalalgarh",
          "Kasba",
          "Krityanand Nagar",
          "Purnia East",
          "Rupauli",
          "Srinagar"
        ]
      },
      {
        "name": "Rohtas",
        "talukas": [
          "Akorhi Gola",
          "Bikramganj",
          "Chenari",
          "Dawath",
          "Dehri",
          "Dinara",
          "Karakat",
          "Kargahar",
          "Kochas",
          "Nasriganj",
          "Nauhatta",
          "Nokha",
          "Rajpur",
          "Rohtas",
          "Sanjhauli",
          "Sasaram",
          "Sheosagar",
          "Suryapura",
          "Tilouthu"
        ]
      },
      {
        "name": "Saharsa",
        "talukas": [
          "Banma Itahari",
          "Kahra",
          "Mahishi",
          "Nauhatta",
          "Patarghat",
          "Salkhua",
          "Sattar Kattaiya",
          "Saur Bazar",
          "Simri Bakhtiarpur",
          "Sonbarsa"
        ]
      },
      {
        "name": "Samastipur",
        "talukas": [
          "Bithan",
          "Dalsinghsarai",
          "Hasanpur",
          "Kalyanpur",
          "Khanpur",
          "Mohanpur",
          "Mohiuddinnagar",
          "Morwa",
          "Pusa",
          "Rosera",
          "Samastipur",
          "Sarairanjan",
          "Shahpur Patori",
          "Shivaji Nagar",
          "Singhia",
          "Tajpur",
          "Ujiarpur",
          "Vidyapati Nagar",
          "Warisnagar"
        ]
      },
      {
        "name": "Saran",
        "talukas": [
          "Amnour",
          "Baniapur",
          "Chapra",
          "Dariyapur",
          "Dighwara",
          "Ekma",
          "Garkha",
          "Ishupur",
          "Jalalpur",
          "Lahladpur",
          "Maker",
          "Manjhi",
          "Marhaura",
          "Mashrakh",
          "Nagra",
          "Panapur",
          "Parsa",
          "Revelganj",
          "Sonepur",
          "Taraiya"
        ]
      },
      {
        "name": "Sheikhpura",
        "talukas": [
          "Ariari",
          "Barbigha",
          "Chewara",
          "Ghatkusumbha",
          "Shekhopur Sarai",
          "Sheikhpura"
        ]
      },
      {
        "name": "Sheohar",
        "talukas": [
          "Dumri Katsari",
          "Piprarhi",
          "Puranahiya",
          "Sheohar",
          "Tariyani"
        ]
      },
      {
        "name": "Sitamarhi",
        "talukas": [
          "Bairgania",
          "Bajpatti",
          "Bathnaha",
          "Belsand",
          "Bokhra",
          "Charaut",
          "Dumra",
          "Majorganj",
          "Nanpur",
          "Parihar",
          "Parsauni",
          "Pupri",
          "Riga",
          "Runni Saidpur",
          "Sonbarsa",
          "Suppi",
          "Sursand"
        ]
      },
      {
        "name": "Siwan",
        "talukas": [
          "Andar",
          "Barharia",
          "Basantpur",
          "Bhagwanpur Hat",
          "Darauli",
          "Daraundha",
          "Goriakothi",
          "Guthani",
          "Hasanpura",
          "Hussainganj",
          "Jeeradei",
          "Lakri Nabiganj",
          "Maharajganj",
          "Mairwa",
          "Nautan",
          "Pachrukhi",
          "Raghunathpur",
          "Siswan",
          "Siwan"
        ]
      },
      {
        "name": "Supaul",
        "talukas": [
          "Basantpur",
          "Chhatapur",
          "Kishanpur",
          "Marauna",
          "Nirmali",
          "Pipra",
          "Pratapganj",
          "Raghopur",
          "Saraigarh Bhaptiyahi",
          "Supaul",
          "Triveniganj"
        ]
      },
      {
        "name": "Vaishali",
        "talukas": [
          "Bhagwanpur",
          "Bidupur",
          "Chehrakala",
          "Desri",
          "Goraul",
          "Hajipur",
          "Jandaha",
          "Lalganj",
          "Mahnar",
          "Mahua",
          "Patedhi Belsar",
          "Patepur",
          "Raghopur",
          "Rajaapakar",
          "Sahdai Buzurg",
          "Vaishali"
        ]
      },
      {
        "name": "West Champaran",
        "talukas": [
          "Bagaha-I",
          "Bagaha-II",
          "Bairia",
          "Bettiah",
          "Bhitaha",
          "Chanpatia",
          "Gaunaha",
          "Jogapatti",
          "Lauriya",
          "Madhubani",
          "Mainatand",
          "Majhaulia",
          "Narkatiaganj",
          "Nautan",
          "Piprasi",
          "Ramnagar",
          "Sikta",
          "Thakrahan"
        ]
      }
    ]
  },
  {
    "state": "Chhattisgarh",
    "districts": [
      {
        "name": "Balod",
        "talukas": [
          "Balod",
          "Gunderdehi",
          "Dondi",
          "Dondi Luhara",
          "Gurur",
          "Arjunda"
        ]
      },
      {
        "name": "Baloda Bazar",
        "talukas": [
          "Baloda Bazar",
          "Bhatapara",
          "Simga",
          "Kasdol",
          "Palari",
          "Lawan",
          "Suhela",
          "Tundra"
        ]
      },
      {
        "name": "Balrampur",
        "talukas": [
          "Balrampur",
          "Ramanujganj",
          "Kusmi",
          "Rajpur",
          "Shankargarh",
          "Wadrafnagar",
          "Dorna",
          "Ramchandrapur",
          "Raghunathnagar",
          "Chando"
        ]
      },
      {
        "name": "Bastar",
        "talukas": [
          "Jagdalpur",
          "Bastar",
          "Bakawand",
          "Tokapal",
          "Lohandiguda",
          "Bastanar",
          "Darbha",
          "Nagarnar",
          "Kilepal",
          "Bhanpuri"
        ]
      },
      {
        "name": "Bemetara",
        "talukas": [
          "Bemetara",
          "Berla",
          "Saja",
          "Nawagarh",
          "Than Khamhariya",
          "Bhimbhori",
          "Nandghat",
          "Dadha"
        ]
      },
      {
        "name": "Bijapur",
        "talukas": [
          "Bijapur",
          "Bhairamgarh",
          "Bhopalpatnam",
          "Usoor",
          "Gangaloor",
          "Kutru",
          "Bedre",
          "Awapalli"
        ]
      },
      {
        "name": "Bilaspur",
        "talukas": [
          "Bilaspur",
          "Bilha",
          "Kota",
          "Takhatpur",
          "Masturi",
          "Ratanpur",
          "Bodri",
          "Belghana",
          "Pacheda",
          "Seepat"
        ]
      },
      {
        "name": "Dantewada",
        "talukas": [
          "Dantewada",
          "Geedam",
          "Kuakonda",
          "Katekalyan",
          "Bade Bacheli",
          "Barsur",
          "Kirandul"
        ]
      },
      {
        "name": "Dhamtari",
        "talukas": [
          "Dhamtari",
          "Kurud",
          "Nagari",
          "Magarlod",
          "Bhakhara",
          "Kukrel",
          "Belargawhan"
        ]
      },
      {
        "name": "Durg",
        "talukas": [
          "Durg",
          "Dhamdha",
          "Patan",
          "Bhilai-3",
          "Ahiwara",
          "Borbori"
        ]
      },
      {
        "name": "Gariaband",
        "talukas": [
          "Gariaband",
          "Chhura",
          "Mainpur",
          "Rajim",
          "Deobhog",
          "Fingeshwar"
        ]
      },
      {
        "name": "Gaurela-Pendra-Marwahi",
        "talukas": [
          "Gaurela",
          "Pendra",
          "Marwahi",
          "Sakola"
        ]
      },
      {
        "name": "Janjgir-Champa",
        "talukas": [
          "Janjgir",
          "Champa",
          "Akaltara",
          "Baloda",
          "Nawagarh",
          "Pamgarh",
          "Bamhnidih",
          "Shivrinarayan",
          "Rahod"
        ]
      },
      {
        "name": "Jashpur",
        "talukas": [
          "Jashpur",
          "Kunkuri",
          "Pathalgaon",
          "Bagicha",
          "Duldula",
          "Farsabahar",
          "Kansabel",
          "Manora",
          "Sanna"
        ]
      },
      {
        "name": "Kabirdham",
        "talukas": [
          "Kawardha",
          "Bodla",
          "Sahaspur Lohara",
          "Pandariya",
          "Rengakhar Kalan",
          "Kunda",
          "Pipariya"
        ]
      },
      {
        "name": "Kanker",
        "talukas": [
          "Kanker",
          "Charama",
          "Narharpur",
          "Bhanupratappur",
          "Durgukondal",
          "Antagarh",
          "Pankhanjur",
          "Sarona",
          "Bandhe"
        ]
      },
      {
        "name": "Khairagarh-Chhuikhadan-Gandai",
        "talukas": [
          "Khairagarh",
          "Chhuikhadan",
          "Gandai",
          "Salhewara",
          "Jalbandha"
        ]
      },
      {
        "name": "Kondagaon",
        "talukas": [
          "Kondagaon",
          "Keshkal",
          "Farasgaon",
          "Makdi",
          "Baderajpur",
          "Dhanora",
          "Mardaapal"
        ]
      },
      {
        "name": "Korba",
        "talukas": [
          "Korba",
          "Katghora",
          "Pali",
          "Kartala",
          "Pondi-Uprora",
          "Hardibazar",
          "Darri",
          "Korbi",
          "Pasan",
          "Bhaisma"
        ]
      },
      {
        "name": "Koriya",
        "talukas": [
          "Baikunthpur",
          "Sonhat",
          "Patna",
          "Bachra Podi"
        ]
      },
      {
        "name": "Mahasamund",
        "talukas": [
          "Mahasamund",
          "Bagbahara",
          "Pithora",
          "Saraipali",
          "Basna",
          "Komakhan"
        ]
      },
      {
        "name": "Manendragarh-Chirmiri-Bharatpur",
        "talukas": [
          "Manendragarh",
          "Chirmiri",
          "Bharatpur",
          "Khadgawan",
          "Kelhari",
          "Kota Dol"
        ]
      },
      {
        "name": "Mohla-Manpur-Ambagarh Chowki",
        "talukas": [
          "Mohla",
          "Manpur",
          "Ambagarh Chowki",
          "Aundhi",
          "Khadgaon"
        ]
      },
      {
        "name": "Mungeli",
        "talukas": [
          "Mungeli",
          "Lormi",
          "Pathariya",
          "Lalpur Thana",
          "Jarhagaon"
        ]
      },
      {
        "name": "Narayanpur",
        "talukas": [
          "Narayanpur",
          "Orchha",
          "Kohkameta",
          "Chhotedongar"
        ]
      },
      {
        "name": "Raigarh",
        "talukas": [
          "Raigarh",
          "Gharghoda",
          "Kharsia",
          "Tamnar",
          "Lailunga",
          "Dharamjaigarh",
          "Pusaur",
          "Mukdega",
          "Chhal"
        ]
      },
      {
        "name": "Raipur",
        "talukas": [
          "Raipur",
          "Arang",
          "Abhanpur",
          "Tilda Newra",
          "Kharora",
          "Mandir Hasaud",
          "Gobra Nawapara"
        ]
      },
      {
        "name": "Rajnandgaon",
        "talukas": [
          "Rajnandgaon",
          "Dongargaon",
          "Dongargarh",
          "Chhichola",
          "Ghumka",
          "Lal Bahadur Nagar"
        ]
      },
      {
        "name": "Sakti",
        "talukas": [
          "Sakti",
          "Dabhra",
          "Malkharoda",
          "Jaijaipur",
          "Baradwar",
          "Hasanod"
        ]
      },
      {
        "name": "Sarangarh-Bilaigarh",
        "talukas": [
          "Sarangarh",
          "Bilaigarh",
          "Baramkela",
          "Bhatgaon",
          "Sarsiwa"
        ]
      },
      {
        "name": "Sukma",
        "talukas": [
          "Sukma",
          "Konta",
          "Chhindgarh",
          "Dornapal",
          "Tongpal",
          "Gadiras",
          "Gorkha"
        ]
      },
      {
        "name": "Surajpur",
        "talukas": [
          "Surajpur",
          "Pratappur",
          "Bhaiyathan",
          "Ramanujnagar",
          "Premnagar",
          "Odagi",
          "Latori",
          "Biharpur"
        ]
      },
      {
        "name": "Surguja",
        "talukas": [
          "Ambikapur",
          "Lundra",
          "Sitapur",
          "Batauli",
          "Mainpat",
          "Lakhanpur",
          "Udaipur",
          "Darima"
        ]
      }
    ]
  },
  {
    "state": "Goa",
    "districts": [
      {
        "name": "North Goa",
        "talukas": [
          "Bardez",
          "Bicholim",
          "Pernem",
          "Sattari",
          "Tiswadi"
        ]
      },
      {
        "name": "South Goa",
        "talukas": [
          "Canacona",
          "Dharbandora",
          "Mormugao",
          "Ponda",
          "Quepem",
          "Salcete",
          "Sanguem"
        ]
      }
    ]
  },
  {
    "state": "Gujarat",
    "districts": [
      {
        "name": "Ahmedabad",
        "talukas": [
          "Ahmedabad City",
          "Bavla",
          "Daskroi",
          "Detroj-Rampura",
          "Dhandhuka",
          "Dholera",
          "Dholka",
          "Mandal",
          "Sanand",
          "Viramgam"
        ]
      },
      {
        "name": "Amreli",
        "talukas": [
          "Amreli",
          "Babra",
          "Bagasara",
          "Dhari",
          "Jafrabad",
          "Khambha",
          "Kunkavav Vadia",
          "Lathi",
          "Lilia",
          "Rajula",
          "Savarkundla"
        ]
      },
      {
        "name": "Anand",
        "talukas": [
          "Anand",
          "Anklav",
          "Borsad",
          "Khambhat",
          "Petlad",
          "Sojitra",
          "Tarapur",
          "Umreth"
        ]
      },
      {
        "name": "Aravalli",
        "talukas": [
          "Bayad",
          "Bhiloda",
          "Dhansura",
          "Malpur",
          "Meghraj",
          "Modasa"
        ]
      },
      {
        "name": "Banaskantha",
        "talukas": [
          "Amirgadh",
          "Bhabhar",
          "Danta",
          "Dantiwada",
          "Deesa",
          "Deodar",
          "Dhanera",
          "Kankrej",
          "Lakhani",
          "Palanpur",
          "Suigam",
          "Tharad",
          "Vadgam",
          "Vav"
        ]
      },
      {
        "name": "Bharuch",
        "talukas": [
          "Amod",
          "Ankleshwar",
          "Bharuch",
          "Hansot",
          "Jambusar",
          "Jhagadia",
          "Netrang",
          "Vagra",
          "Valia"
        ]
      },
      {
        "name": "Bhavnagar",
        "talukas": [
          "Bhavnagar",
          "Gariadhar",
          "Ghogha",
          "Jesar",
          "Mahuva",
          "Palitana",
          "Sihor",
          "Talaja",
          "Umrala",
          "Vallabhipur"
        ]
      },
      {
        "name": "Botad",
        "talukas": [
          "Barwala",
          "Botad",
          "Gadhada",
          "Ranpur"
        ]
      },
      {
        "name": "Chhota Udaipur",
        "talukas": [
          "Bodeli",
          "Chhota Udaipur",
          "Jetpur Pavi",
          "Kavant",
          "Nasvadi",
          "Sankheda"
        ]
      },
      {
        "name": "Dahod",
        "talukas": [
          "Dahod",
          "Devgadh Baria",
          "Dhanpur",
          "Fatepura",
          "Garbada",
          "Jhalod",
          "Limkheda",
          "Sanjeli",
          "Singvad"
        ]
      },
      {
        "name": "Dang",
        "talukas": [
          "Ahwa",
          "Subir",
          "Waghai"
        ]
      },
      {
        "name": "Devbhumi Dwarka",
        "talukas": [
          "Bhanvad",
          "Kalyanpur",
          "Khambhalia",
          "Okhamandal"
        ]
      },
      {
        "name": "Gandhinagar",
        "talukas": [
          "Dehgam",
          "Gandhinagar",
          "Kalol",
          "Mansa"
        ]
      },
      {
        "name": "Gir Somnath",
        "talukas": [
          "Gir Gadhada",
          "Kodinar",
          "Patan-Veraval",
          "Sutrapada",
          "Talala",
          "Una"
        ]
      },
      {
        "name": "Jamnagar",
        "talukas": [
          "Dhrol",
          "Jamjodhpur",
          "Jamnagar",
          "Jodiya",
          "Kalavad",
          "Lalpur"
        ]
      },
      {
        "name": "Junagadh",
        "talukas": [
          "Bhesan",
          "Junagadh City",
          "Junagadh Rural",
          "Keshod",
          "Malia-Hatina",
          "Manavadar",
          "Mangrol",
          "Mendarda",
          "Vanthali",
          "Visavadar"
        ]
      },
      {
        "name": "Kheda",
        "talukas": [
          "Galteshwar",
          "Kapadvanj",
          "Kathlal",
          "Kheda",
          "Mahudha",
          "Matar",
          "Mehmedabad",
          "Nadiad",
          "Thasra",
          "Vaso"
        ]
      },
      {
        "name": "Kutch",
        "talukas": [
          "Abdasa",
          "Anjar",
          "Bhachau",
          "Bhuj",
          "Gandhidham",
          "Lakhpat",
          "Mandvi",
          "Mundra",
          "Nakhatrana",
          "Rapar"
        ]
      },
      {
        "name": "Mahisagar",
        "talukas": [
          "Balasinor",
          "Kadana",
          "Khanpur",
          "Lunawada",
          "Santrampur",
          "Virpur"
        ]
      },
      {
        "name": "Mehsana",
        "talukas": [
          "Becharaji",
          "Gozaria",
          "Jotana",
          "Kadi",
          "Kheralu",
          "Mehsana",
          "Satlasana",
          "Unjha",
          "Vadnagar",
          "Vijapur",
          "Visnagar"
        ]
      },
      {
        "name": "Morbi",
        "talukas": [
          "Halvad",
          "Maliya",
          "Morbi",
          "Tankara",
          "Wankaner"
        ]
      },
      {
        "name": "Narmada",
        "talukas": [
          "Dediapada",
          "Garudeshwar",
          "Nandod",
          "Sagbara",
          "Tilakwada"
        ]
      },
      {
        "name": "Navsari",
        "talukas": [
          "Chikhli",
          "Gandevi",
          "Jalalpore",
          "Khergam",
          "Navsari",
          "Vansda"
        ]
      },
      {
        "name": "Panchmahal",
        "talukas": [
          "Ghoghamba",
          "Godhra",
          "Halol",
          "Jambughoda",
          "Kalol",
          "Morwa Hadaf",
          "Shehra"
        ]
      },
      {
        "name": "Patan",
        "talukas": [
          "Chanasma",
          "Harij",
          "Patan",
          "Radhanpur",
          "Sami",
          "Sankheshwar",
          "Santalpur",
          "Saraswati",
          "Sidhpur"
        ]
      },
      {
        "name": "Porbandar",
        "talukas": [
          "Kutiyana",
          "Porbandar",
          "Ranavav"
        ]
      },
      {
        "name": "Rajkot",
        "talukas": [
          "Dhoraji",
          "Gondal",
          "Jamkandorna",
          "Jasdan",
          "Jetpur",
          "Kotda Sangani",
          "Lodhika",
          "Paddhari",
          "Rajkot",
          "Upleta",
          "Vinchhiya"
        ]
      },
      {
        "name": "Sabarkantha",
        "talukas": [
          "Himatnagar",
          "Idar",
          "Khedbrahma",
          "Poshina",
          "Prantij",
          "Talod",
          "Vadali",
          "Vijaynagar"
        ]
      },
      {
        "name": "Surat",
        "talukas": [
          "Bardoli",
          "Choryasi",
          "Kamrej",
          "Mahuva",
          "Mandvi",
          "Mangrol",
          "Olpad",
          "Palsana",
          "Surat City",
          "Umarpada"
        ]
      },
      {
        "name": "Surendranagar",
        "talukas": [
          "Chotila",
          "Chuda",
          "Dasada",
          "Dhrangadhra",
          "Lakhtar",
          "Limbdi",
          "Muli",
          "Sayla",
          "Thangadh",
          "Wadhwan"
        ]
      },
      {
        "name": "Tapi",
        "talukas": [
          "Dolvan",
          "Kukarmunda",
          "Nizar",
          "Songadh",
          "Ucchhal",
          "Valod",
          "Vyara"
        ]
      },
      {
        "name": "Vadodara",
        "talukas": [
          "Dabhoi",
          "Desar",
          "Karjan",
          "Padra",
          "Savli",
          "Sinor",
          "Vadodara",
          "Vaghodia"
        ]
      },
      {
        "name": "Valsad",
        "talukas": [
          "Dharampur",
          "Kaprada",
          "Pardi",
          "Umbergaon",
          "Valsad",
          "Vapi"
        ]
      }
    ]
  },
  {
    "state": "Haryana",
    "districts": [
      {
        "name": "Ambala",
        "talukas": [
          "Ambala",
          "Ambala Cantt",
          "Barara",
          "Naraingarh",
          "Saha",
          "Shahzadpur"
        ]
      },
      {
        "name": "Bhiwani",
        "talukas": [
          "Bahal",
          "Bawani Khera",
          "Bhiwani",
          "Loharu",
          "Siwani",
          "Tosham"
        ]
      },
      {
        "name": "Charkhi Dadri",
        "talukas": [
          "Badhra",
          "Bond Kalan",
          "Charkhi Dadri"
        ]
      },
      {
        "name": "Faridabad",
        "talukas": [
          "Badkhal",
          "Ballabgarh",
          "Dhauj",
          "Faridabad",
          "Gaunchhi",
          "Tigaon"
        ]
      },
      {
        "name": "Fatehabad",
        "talukas": [
          "Bhattu Kalan",
          "Bhuna",
          "Fatehabad",
          "Jakhal",
          "Ratia",
          "Tohana"
        ]
      },
      {
        "name": "Gurugram",
        "talukas": [
          "Badshahpur",
          "Farrukhnagar",
          "Gurugram",
          "Kadipur",
          "Manesar",
          "Pataudi",
          "Sohna",
          "Wazirabad"
        ]
      },
      {
        "name": "Hisar",
        "talukas": [
          "Adampur",
          "Barwala",
          "Bass",
          "Hansi",
          "Hisar",
          "Narnaund",
          "Uklana"
        ]
      },
      {
        "name": "Jhajjar",
        "talukas": [
          "Badli",
          "Bahadurgarh",
          "Beri",
          "Jhajjar",
          "Matanhail",
          "Salhawas"
        ]
      },
      {
        "name": "Jind",
        "talukas": [
          "Alewa",
          "Jind",
          "Julana",
          "Narwana",
          "Pillukhera",
          "Safidon",
          "Uchana"
        ]
      },
      {
        "name": "Kaithal",
        "talukas": [
          "Dhand",
          "Guhla",
          "Kaithal",
          "Kalayat",
          "Pundri",
          "Rajound",
          "Siwan"
        ]
      },
      {
        "name": "Karnal",
        "talukas": [
          "Assandh",
          "Gharaunda",
          "Indri",
          "Karnal",
          "Kunjpura",
          "Nilokheri",
          "Nissing"
        ]
      },
      {
        "name": "Kurukshetra",
        "talukas": [
          "Babain",
          "Ismailabad",
          "Ladwa",
          "Pehowa",
          "Shahbad",
          "Thanesar"
        ]
      },
      {
        "name": "Mahendragarh",
        "talukas": [
          "Ateli",
          "Kanina",
          "Mahendragarh",
          "Nangal Chaudhry",
          "Narnaul",
          "Satnali"
        ]
      },
      {
        "name": "Nuh",
        "talukas": [
          "Ferozepur Jhirka",
          "Indri",
          "Nagina",
          "Nuh",
          "Pingawan",
          "Punhana",
          "Taoru"
        ]
      },
      {
        "name": "Palwal",
        "talukas": [
          "Bahin",
          "Hassanpur",
          "Hathin",
          "Hodal",
          "Palwal"
        ]
      },
      {
        "name": "Panchkula",
        "talukas": [
          "Kalka",
          "Morni",
          "Panchkula",
          "Raipur Rani"
        ]
      },
      {
        "name": "Panipat",
        "talukas": [
          "Bapoli",
          "Israna",
          "Madlauda",
          "Panipat",
          "Samalkha"
        ]
      },
      {
        "name": "Rewari",
        "talukas": [
          "Bawal",
          "Dahina",
          "Dharuhera",
          "Kosli",
          "Manethi",
          "Rewari"
        ]
      },
      {
        "name": "Rohtak",
        "talukas": [
          "Kalanaur",
          "Meham",
          "Rohtak",
          "Sampla"
        ]
      },
      {
        "name": "Sirsa",
        "talukas": [
          "Dabwali",
          "Ellenabad",
          "Kalanwali",
          "Nathusari Chopta",
          "Rania",
          "Sirsa"
        ]
      },
      {
        "name": "Sonipat",
        "talukas": [
          "Ganaur",
          "Gohana",
          "Khanpur Kalan",
          "Kharkhoda",
          "Rai",
          "Sonipat"
        ]
      },
      {
        "name": "Yamunanagar",
        "talukas": [
          "Bilaspur",
          "Chhachhrauli",
          "Jagadhri",
          "Pratap Nagar",
          "Radaur",
          "Sadhaura",
          "Saraswati Nagar"
        ]
      }
    ]
  },
  {
    "state": "Himachal Pradesh",
    "districts": [
      {
        "name": "Bilaspur",
        "talukas": [
          "Bilaspur Sadar",
          "Ghumarwin",
          "Jhandutta",
          "Naina Devi",
          "Namhol",
          "Bharari"
        ]
      },
      {
        "name": "Chamba",
        "talukas": [
          "Chamba",
          "Bhattiyat",
          "Churah",
          "Salooni",
          "Dalhousie",
          "Pangi",
          "Bharmour",
          "Sihunta",
          "Holi",
          "Dharwala",
          "Kakira",
          "Telka"
        ]
      },
      {
        "name": "Hamirpur",
        "talukas": [
          "Hamirpur",
          "Nadaun",
          "Bhoranj",
          "Barsar",
          "Sujanpur",
          "Tauni Devi",
          "Galore",
          "Dhatwal",
          "Kangoo"
        ]
      },
      {
        "name": "Kangra",
        "talukas": [
          "Dharamshala",
          "Kangra",
          "Palampur",
          "Baijnath",
          "Nurpur",
          "Dehra Gopipur",
          "Jawali",
          "Shahpur",
          "Fatehpur",
          "Indora",
          "Jaisinghpur",
          "Rakkar",
          "Nagrota Bagwan",
          "Baroh",
          "Dadasiba",
          "Khundian",
          "Thural",
          "Multhan",
          "Haripur",
          "Kotla",
          "Gangath",
          "Harchakian"
        ]
      },
      {
        "name": "Kinnaur",
        "talukas": [
          "Kalpa",
          "Pooh",
          "Nichar",
          "Sangla",
          "Moorang",
          "Hangrang"
        ]
      },
      {
        "name": "Kullu",
        "talukas": [
          "Kullu",
          "Manali",
          "Banjar",
          "Anni",
          "Nirmand",
          "Sainj"
        ]
      },
      {
        "name": "Lahaul and Spiti",
        "talukas": [
          "Lahaul",
          "Spiti",
          "Udaipur"
        ]
      },
      {
        "name": "Mandi",
        "talukas": [
          "Mandi Sadar",
          "Sundernagar",
          "Sarkaghat",
          "Jogindernagar",
          "Karsog",
          "Chachyot",
          "Thunag",
          "Padhar",
          "Lad Bharol",
          "Kotli",
          "Aut",
          "Nihri",
          "Sandhol",
          "Bali Chowki",
          "Baldwara",
          "Dharampur"
        ]
      },
      {
        "name": "Shimla",
        "talukas": [
          "Shimla Urban",
          "Shimla Rural",
          "Theog",
          "Rampur",
          "Rohru",
          "Chaupal",
          "Jubbal",
          "Kotkhai",
          "Kumarsain",
          "Dodra Kwar",
          "Chirgaon",
          "Nankhari",
          "Sunni",
          "Nerwa",
          "Kupvi",
          "Tikkar",
          "Dhami",
          "Junga"
        ]
      },
      {
        "name": "Sirmaur",
        "talukas": [
          "Nahan",
          "Paonta Sahib",
          "Rajgarh",
          "Pachhad",
          "Renuka",
          "Shillai",
          "Kamrau",
          "Nohradhar",
          "Ronhat",
          "Haripurdhar",
          "Pajhota"
        ]
      },
      {
        "name": "Solan",
        "talukas": [
          "Solan",
          "Nalagarh",
          "Arki",
          "Kasauli",
          "Kandaghat",
          "Ramshehar",
          "Krishangarh",
          "Darlaghat",
          "Mamlig"
        ]
      },
      {
        "name": "Una",
        "talukas": [
          "Una",
          "Amb",
          "Haroli",
          "Bangana",
          "Gagret",
          "Bharwain",
          "Mehatpur"
        ]
      }
    ]
  },
  {
    "state": "Jharkhand",
    "districts": [
      {
        "name": "Bokaro",
        "talukas": [
          "Bermo",
          "Chandankiyari",
          "Chandrapura",
          "Chas",
          "Gomia",
          "Jaridih",
          "Kasmar",
          "Nawadih",
          "Petarwar"
        ]
      },
      {
        "name": "Chatra",
        "talukas": [
          "Chatra",
          "Gidhour",
          "Hunterganj",
          "Itkhori",
          "Kanhachatti",
          "Kunda",
          "Lawalong",
          "Mayurhand",
          "Pathalgada",
          "Pratappur",
          "Simaria",
          "Tandwa"
        ]
      },
      {
        "name": "Deoghar",
        "talukas": [
          "Deoghar",
          "Devipur",
          "Karon",
          "Madhupur",
          "Margomunda",
          "Mohanpur",
          "Palojori",
          "Sarath",
          "Sarwan",
          "Sonaraithari"
        ]
      },
      {
        "name": "Dhanbad",
        "talukas": [
          "Baghmara",
          "Baliapur",
          "Dhanbad",
          "Egarkund",
          "Govindpur",
          "Kaliasole",
          "Nirsa",
          "Purbi Tundi",
          "Topchanchi",
          "Tundi"
        ]
      },
      {
        "name": "Dumka",
        "talukas": [
          "Dumka",
          "Gopikandar",
          "Jama",
          "Jarmundi",
          "Kathikund",
          "Masalia",
          "Ramgarh",
          "Ranishwar",
          "Saraiyahat",
          "Shikaripara"
        ]
      },
      {
        "name": "East Singhbhum",
        "talukas": [
          "Baharagora",
          "Boram",
          "Chakulia",
          "Dhalbhumgarh",
          "Dumaria",
          "Ghatshila",
          "Golmuri-cum-Jugsalai",
          "Gura Banda",
          "Musabani",
          "Patamda",
          "Potka"
        ]
      },
      {
        "name": "Garhwa",
        "talukas": [
          "Bardiha",
          "Bhandaria",
          "Bhawnathpur",
          "Bishunpura",
          "Chinia",
          "Danda",
          "Dandai",
          "Dhurki",
          "Garhwa",
          "Kandi",
          "Ketar",
          "Kharoundhi",
          "Majhiaon",
          "Meral",
          "Nagar Untari",
          "Ramkanda",
          "Ramna",
          "Ranka",
          "Sagma"
        ]
      },
      {
        "name": "Giridih",
        "talukas": [
          "Bagodar",
          "Bengabad",
          "Birni",
          "Deori",
          "Dhanwar",
          "Dumri",
          "Gandey",
          "Gawan",
          "Giridih",
          "Jamua",
          "Pirtand",
          "Sariya",
          "Tisri"
        ]
      },
      {
        "name": "Godda",
        "talukas": [
          "Basantrai",
          "Boarijor",
          "Godda",
          "Mahagama",
          "Meharma",
          "Pathargama",
          "Poreyahat",
          "Sunderpahari",
          "Thakurgangti"
        ]
      },
      {
        "name": "Gumla",
        "talukas": [
          "Albert Ekka (Jari)",
          "Basia",
          "Bharno",
          "Bishunpur",
          "Chainpur",
          "Dumri",
          "Ghaghra",
          "Gumla",
          "Kamdara",
          "Palkot",
          "Raidih",
          "Sisai"
        ]
      },
      {
        "name": "Hazaribagh",
        "talukas": [
          "Barkagaon",
          "Barkatha",
          "Barhi",
          "Chalkusha",
          "Chauparan",
          "Churchu",
          "Dadi",
          "Daru",
          "Hazaribagh",
          "Ichak",
          "Katkamdag",
          "Katkamsandi",
          "Keredari",
          "Padma",
          "Tati Jhariya",
          "Bishnugarh"
        ]
      },
      {
        "name": "Jamtara",
        "talukas": [
          "Fatehpur",
          "Jamtara",
          "Karmatanr",
          "Kundhit",
          "Nala",
          "Narayanpur"
        ]
      },
      {
        "name": "Khunti",
        "talukas": [
          "Arki",
          "Karra",
          "Khunti",
          "Murhu",
          "Rania",
          "Torpa"
        ]
      },
      {
        "name": "Koderma",
        "talukas": [
          "Chandwara",
          "Domchanch",
          "Jainagar",
          "Koderma",
          "Markacho",
          "Satgawan"
        ]
      },
      {
        "name": "Latehar",
        "talukas": [
          "Balumath",
          "Bariyatu",
          "Barwadih",
          "Chandwa",
          "Garu",
          "Herhanj",
          "Latehar",
          "Mahuadanr",
          "Manika"
        ]
      },
      {
        "name": "Lohardaga",
        "talukas": [
          "Bhandra",
          "Kairo",
          "Kisko",
          "Kuru",
          "Lohardaga",
          "Peshrar",
          "Senha"
        ]
      },
      {
        "name": "Pakur",
        "talukas": [
          "Amrapara",
          "Hiranpur",
          "Littipara",
          "Maheshpur",
          "Pakur",
          "Pakuria"
        ]
      },
      {
        "name": "Palamu",
        "talukas": [
          "Chainpur",
          "Chhatarpur",
          "Hariharganj",
          "Hussainabad",
          "Haider Nagar",
          "Leslieganj",
          "Manatu",
          "Medininagar",
          "Mohammadganj",
          "Nawa Bazar",
          "Nawa Jaipur",
          "Pandu",
          "Panki",
          "Patan",
          "Pipra",
          "Satbarwa",
          "Tarhassi",
          "Untari Road",
          "Bishrampur"
        ]
      },
      {
        "name": "Ramgarh",
        "talukas": [
          "Chitarpur",
          "Dulmi",
          "Gola",
          "Mandu",
          "Patratu",
          "Ramgarh"
        ]
      },
      {
        "name": "Ranchi",
        "talukas": [
          "Angara",
          "Bero",
          "Bundu",
          "Burmu",
          "Chanho",
          "Itki",
          "Kanke",
          "Khelari",
          "Lapung",
          "Mandar",
          "Nagri",
          "Namkum",
          "Ormanjhi",
          "Rahe",
          "Ratu",
          "Silli",
          "Sonahatu",
          "Tamar"
        ]
      },
      {
        "name": "Sahibganj",
        "talukas": [
          "Barhait",
          "Barharwa",
          "Borio",
          "Mandro",
          "Pathna",
          "Rajmahal",
          "Sahibganj",
          "Taljhari",
          "Udhwa"
        ]
      },
      {
        "name": "Seraikela Kharsawan",
        "talukas": [
          "Adityapur (Gamharia)",
          "Chandil",
          "Gobindpur (Rajnagar)",
          "Ichagarh",
          "Kharsawan",
          "Kuchai",
          "Kukru",
          "Nimdih",
          "Seraikela"
        ]
      },
      {
        "name": "Simdega",
        "talukas": [
          "Bano",
          "Bansjor",
          "Bolba",
          "Jaldega",
          "Kersai",
          "Kolebira",
          "Kurdeg",
          "Pakartanr",
          "Simdega",
          "Thethaitangar"
        ]
      },
      {
        "name": "West Singhbhum",
        "talukas": [
          "Anandpur",
          "Bandgaon",
          "Chaibasa",
          "Chakradharpur",
          "Goilkera",
          "Gudri",
          "Hatgamharia",
          "Jagannathpur",
          "Jhinkpani",
          "Khuntpani",
          "Kumardungi",
          "Majhgaon",
          "Manoharpur",
          "Noamundi",
          "Sonua",
          "Tantnagar",
          "Tonto"
        ]
      }
    ]
  },
  {
    "state": "Karnataka",
    "districts": [
      {
        "name": "Bagalkote",
        "talukas": [
          "Badami",
          "Bagalkote",
          "Bilagi",
          "Guledagudda",
          "Hungund",
          "Ilkal",
          "Jamkhandi",
          "Mudhol",
          "Rabkavi Banhatti"
        ]
      },
      {
        "name": "Ballari",
        "talukas": [
          "Ballari",
          "Kampli",
          "Kurugodu",
          "Sanduru",
          "Siruguppa"
        ]
      },
      {
        "name": "Belagavi",
        "talukas": [
          "Athani",
          "Bailhongal",
          "Belagavi",
          "Chikkodi",
          "Gokak",
          "Hukkeri",
          "Kagawad",
          "Khanapur",
          "Kittur",
          "Mudalagi",
          "Nippani",
          "Ramdurg",
          "Raybag",
          "Savadatti",
          "Yergatti"
        ]
      },
      {
        "name": "Bengaluru Rural",
        "talukas": [
          "Devanahalli",
          "Doddaballapura",
          "Hosakote",
          "Nelamangala"
        ]
      },
      {
        "name": "Bengaluru Urban",
        "talukas": [
          "Anekal",
          "Bengaluru East",
          "Bengaluru North",
          "Bengaluru South",
          "Yelahanka"
        ]
      },
      {
        "name": "Bidar",
        "talukas": [
          "Aurad",
          "Basavakalyan",
          "Bhalki",
          "Bidar",
          "Chitgoppa",
          "Homnabad",
          "Hulsoor",
          "Kamalnagar"
        ]
      },
      {
        "name": "Chamarajanagara",
        "talukas": [
          "Chamarajanagar",
          "Gundlupet",
          "Hanur",
          "Kollegal",
          "Yelandur"
        ]
      },
      {
        "name": "Chikkaballapura",
        "talukas": [
          "Bagepalli",
          "Chelur",
          "Chikkaballapura",
          "Chintamani",
          "Gauribidanur",
          "Gudibanda",
          "Sidlaghatta"
        ]
      },
      {
        "name": "Chikkamagaluru",
        "talukas": [
          "Ajjampura",
          "Chikkamagaluru",
          "Kadur",
          "Kalasa",
          "Koppa",
          "Mudigere",
          "Narasimharajapura",
          "Sringeri",
          "Tarikere"
        ]
      },
      {
        "name": "Chitradurga",
        "talukas": [
          "Challakere",
          "Chitradurga",
          "Hiriyur",
          "Holalkere",
          "Hosadurga",
          "Molakalmuru"
        ]
      },
      {
        "name": "Dakshina Kannada",
        "talukas": [
          "Bantwal",
          "Belthangady",
          "Kadaba",
          "Mangaluru",
          "Moodabidri",
          "Puttur",
          "Sullia",
          "Ullal"
        ]
      },
      {
        "name": "Davanagere",
        "talukas": [
          "Channagiri",
          "Davanagere",
          "Harihara",
          "Honnali",
          "Jagalur",
          "Nyamathi"
        ]
      },
      {
        "name": "Dharwad",
        "talukas": [
          "Alnavar",
          "Annigeri",
          "Dharwad",
          "Hubballi Rural",
          "Hubballi Urban",
          "Kalghatgi",
          "Kundgol",
          "Navalgund"
        ]
      },
      {
        "name": "Gadag",
        "talukas": [
          "Gadag",
          "Gajendragad",
          "Lakshmeshwar",
          "Mundargi",
          "Nargund",
          "Ron",
          "Shirahatti"
        ]
      },
      {
        "name": "Hassan",
        "talukas": [
          "Alur",
          "Arkalgud",
          "Arsikere",
          "Belur",
          "Channarayapatna",
          "Hassan",
          "Holenarasipura",
          "Sakleshpur"
        ]
      },
      {
        "name": "Haveri",
        "talukas": [
          "Byadgi",
          "Hangal",
          "Haveri",
          "Hirekerur",
          "Ranebennur",
          "Rattihalli",
          "Savanur",
          "Shiggaon"
        ]
      },
      {
        "name": "Kalaburagi",
        "talukas": [
          "Afzalpur",
          "Aland",
          "Chincholi",
          "Chitapur",
          "Jevargi",
          "Kalagi",
          "Kalaburagi",
          "Kamalapur",
          "Sedam",
          "Shahabad",
          "Yadrami"
        ]
      },
      {
        "name": "Kodagu",
        "talukas": [
          "Kushalnagar",
          "Madikeri",
          "Ponnampet",
          "Somwarpet",
          "Virajpet"
        ]
      },
      {
        "name": "Kolar",
        "talukas": [
          "Bangarapet",
          "Kolar",
          "Kolar Gold Fields",
          "Malur",
          "Mulbagal",
          "Srinivaspur"
        ]
      },
      {
        "name": "Koppal",
        "talukas": [
          "Gangavathi",
          "Kanakagiri",
          "Karatagi",
          "Koppal",
          "Kukanoor",
          "Kushtagi",
          "Yelburga"
        ]
      },
      {
        "name": "Mandya",
        "talukas": [
          "Krishnarajpet",
          "Maddur",
          "Malavalli",
          "Mandya",
          "Nagamangala",
          "Pandavapura",
          "Srirangapatna"
        ]
      },
      {
        "name": "Mysuru",
        "talukas": [
          "Heggadadevankote",
          "Hunsur",
          "Krishnarajanagara",
          "Mysuru",
          "Nanjangud",
          "Piriyapatna",
          "Saligrama",
          "Saragur",
          "Tirumakudalu Narasipura"
        ]
      },
      {
        "name": "Raichur",
        "talukas": [
          "Devadurga",
          "Lingsugur",
          "Manvi",
          "Maski",
          "Raichur",
          "Sindhanur",
          "Sirwar"
        ]
      },
      {
        "name": "Ramanagara",
        "talukas": [
          "Channapatna",
          "Harohalli",
          "Kanakapura",
          "Magadi",
          "Ramanagara"
        ]
      },
      {
        "name": "Shivamogga",
        "talukas": [
          "Bhadravati",
          "Hosanagara",
          "Sagar",
          "Shikaripura",
          "Shivamogga",
          "Soraba",
          "Thirthahalli"
        ]
      },
      {
        "name": "Tumakuru",
        "talukas": [
          "Chiknayakanhalli",
          "Gubbi",
          "Koratagere",
          "Kunigal",
          "Madhugiri",
          "Pavagada",
          "Sira",
          "Tiptur",
          "Tumakuru",
          "Turuvekere"
        ]
      },
      {
        "name": "Udupi",
        "talukas": [
          "Brahmavara",
          "Byndoor",
          "Hebri",
          "Karkala",
          "Kaup",
          "Kundapura",
          "Udupi"
        ]
      },
      {
        "name": "Uttara Kannada",
        "talukas": [
          "Ankola",
          "Bhatkal",
          "Dandeli",
          "Haliyal",
          "Honnavar",
          "Joida",
          "Karwar",
          "Kumta",
          "Mundgod",
          "Siddapur",
          "Sirsi",
          "Yellapur"
        ]
      },
      {
        "name": "Vijayanagara",
        "talukas": [
          "Hagaribommanahalli",
          "Harapanahalli",
          "Hoovina Hadagali",
          "Hosapete",
          "Kotturu",
          "Kudligi"
        ]
      },
      {
        "name": "Vijayapura",
        "talukas": [
          "Almel",
          "Babaleshwar",
          "Basavana Bagevadi",
          "Chadchan",
          "Devar Hippargi",
          "Indi",
          "Kolhar",
          "Muddebihal",
          "Nidagundi",
          "Sindgi",
          "Talikoti",
          "Tikota",
          "Vijayapura"
        ]
      },
      {
        "name": "Yadgir",
        "talukas": [
          "Gurmitkal",
          "Hunsagi",
          "Shahapur",
          "Surpur",
          "Wadgera",
          "Yadgir"
        ]
      }
    ]
  },
  {
    "state": "Kerala",
    "districts": [
      {
        "name": "Alappuzha",
        "talukas": [
          "Ambalappuzha",
          "Chengannur",
          "Cherthala",
          "Karthikappally",
          "Kuttanad",
          "Mavelikkara"
        ]
      },
      {
        "name": "Ernakulam",
        "talukas": [
          "Aluva",
          "Kanayannur",
          "Kochi",
          "Kothamangalam",
          "Kunnathunad",
          "Muvattupuzha",
          "Paravur"
        ]
      },
      {
        "name": "Idukki",
        "talukas": [
          "Devikulam",
          "Idukki",
          "Peerumade",
          "Thodupuzha",
          "Udumbanchola"
        ]
      },
      {
        "name": "Kannur",
        "talukas": [
          "Iritty",
          "Kannur",
          "Payyanur",
          "Taliparamba",
          "Thalassery"
        ]
      },
      {
        "name": "Kasaragod",
        "talukas": [
          "Hosdurg",
          "Kasaragod",
          "Manjeshwaram",
          "Vellarikundu"
        ]
      },
      {
        "name": "Kollam",
        "talukas": [
          "Karunagappally",
          "Kollam",
          "Kottarakkara",
          "Kunnathur",
          "Pathanapuram",
          "Punalur"
        ]
      },
      {
        "name": "Kottayam",
        "talukas": [
          "Changanassery",
          "Kanjirappally",
          "Kottayam",
          "Meenachil",
          "Vaikom"
        ]
      },
      {
        "name": "Kozhikode",
        "talukas": [
          "Koyilandy",
          "Kozhikode",
          "Thamarassery",
          "Vadakara"
        ]
      },
      {
        "name": "Malappuram",
        "talukas": [
          "Eranad",
          "Kondotty",
          "Nilambur",
          "Perinthalmanna",
          "Ponnani",
          "Tirur",
          "Tirurangadi"
        ]
      },
      {
        "name": "Palakkad",
        "talukas": [
          "Alathur",
          "Attappady",
          "Chittur",
          "Mannarkkad",
          "Ottappalam",
          "Palakkad",
          "Pattambi"
        ]
      },
      {
        "name": "Pathanamthitta",
        "talukas": [
          "Adoor",
          "Konni",
          "Kozhencherry",
          "Mallappally",
          "Ranni",
          "Thiruvalla"
        ]
      },
      {
        "name": "Thiruvananthapuram",
        "talukas": [
          "Chirayinkeezhu",
          "Kattakada",
          "Nedumangad",
          "Neyyattinkara",
          "Thiruvananthapuram",
          "Varkala"
        ]
      },
      {
        "name": "Thrissur",
        "talukas": [
          "Chalakudy",
          "Chavakkad",
          "Kodungallur",
          "Kunnamkulam",
          "Mukundapuram",
          "Thalapilly",
          "Thrissur"
        ]
      },
      {
        "name": "Wayanad",
        "talukas": [
          "Mananthavady",
          "Sulthan Bathery",
          "Vythiri"
        ]
      }
    ]
  },
  {
    "state": "Madhya Pradesh",
    "districts": [
      {
        "name": "Agar Malwa",
        "talukas": [
          "Agar",
          "Badod",
          "Susner",
          "Nalkheda",
          "Soyatkalan"
        ]
      },
      {
        "name": "Alirajpur",
        "talukas": [
          "Alirajpur",
          "Bhabra",
          "Jobat",
          "Katthiwada",
          "Sondwa"
        ]
      },
      {
        "name": "Anuppur",
        "talukas": [
          "Anuppur",
          "Jaithari",
          "Kotma",
          "Pushprajgarh"
        ]
      },
      {
        "name": "Ashoknagar",
        "talukas": [
          "Ashoknagar",
          "Chanderi",
          "Isagarh",
          "Mungaoli",
          "Shadora",
          "Piprai"
        ]
      },
      {
        "name": "Balaghat",
        "talukas": [
          "Balaghat",
          "Baihar",
          "Birsa",
          "Katangi",
          "Khairlanji",
          "Kirnapur",
          "Lalburra",
          "Paraswada",
          "Tirodi",
          "Waraseoni"
        ]
      },
      {
        "name": "Barwani",
        "talukas": [
          "Barwani",
          "Sendhwa",
          "Pansemal",
          "Niwali",
          "Rajpur",
          "Thikri",
          "Pati",
          "Anjad"
        ]
      },
      {
        "name": "Betul",
        "talukas": [
          "Betul",
          "Amla",
          "Athner",
          "Bhainsdehi",
          "Chicholi",
          "Ghoradongri",
          "Multai",
          "Shahpur",
          "Prabhat Pattan"
        ]
      },
      {
        "name": "Bhind",
        "talukas": [
          "Bhind",
          "Ater",
          "Gohad",
          "Gormi",
          "Lahar",
          "Mehgaon",
          "Mihona",
          "Ron",
          "Mau"
        ]
      },
      {
        "name": "Bhopal",
        "talukas": [
          "Huzur",
          "Berasia",
          "Kolar"
        ]
      },
      {
        "name": "Burhanpur",
        "talukas": [
          "Burhanpur",
          "Khaknar",
          "Nepanagar",
          "Dhulkot"
        ]
      },
      {
        "name": "Chhatarpur",
        "talukas": [
          "Chhatarpur",
          "Bada Malhera",
          "Bijawar",
          "Buxwaha",
          "Chandla",
          "Gaurihar",
          "Ghoramal",
          "Laundi",
          "Nowgong",
          "Rajnagar"
        ]
      },
      {
        "name": "Chhindwara",
        "talukas": [
          "Chhindwara",
          "Amarwara",
          "Chourai",
          "Harrai",
          "Junnardeo",
          "Mohkhed",
          "Parasia",
          "Tamia",
          "Umreth",
          "Bichhua"
        ]
      },
      {
        "name": "Damoh",
        "talukas": [
          "Damoh",
          "Batiyagarh",
          "Hatta",
          "Jabera",
          "Patera",
          "Patharia",
          "Tendukheda"
        ]
      },
      {
        "name": "Datia",
        "talukas": [
          "Datia",
          "Badoni",
          "Bhander",
          "Indergarh",
          "Seondha"
        ]
      },
      {
        "name": "Dewas",
        "talukas": [
          "Dewas",
          "Bagli",
          "Hatpipliya",
          "Kannod",
          "Khategaon",
          "Satwas",
          "Sonkatch",
          "Tonk Khurd"
        ]
      },
      {
        "name": "Dhar",
        "talukas": [
          "Dhar",
          "Badnawar",
          "Dahi",
          "Dharampuri",
          "Gandhwani",
          "Kukshi",
          "Manawar",
          "Pithampur",
          "Sardarpur"
        ]
      },
      {
        "name": "Dindori",
        "talukas": [
          "Dindori",
          "Amarpur",
          "Bajag",
          "Karanjiya",
          "Mehandwani",
          "Samnapur",
          "Shahpura"
        ]
      },
      {
        "name": "Guna",
        "talukas": [
          "Guna",
          "Aaron",
          "Bamori",
          "Chachoura",
          "Kumbhraj",
          "Maksudangarh",
          "Raghogarh"
        ]
      },
      {
        "name": "Gwalior",
        "talukas": [
          "Gwalior",
          "Bhitarwar",
          "Chinor",
          "Dabra",
          "Ghatigaon"
        ]
      },
      {
        "name": "Harda",
        "talukas": [
          "Harda",
          "Handia",
          "Khirkiya",
          "Sirali",
          "Timarni"
        ]
      },
      {
        "name": "Indore",
        "talukas": [
          "Indore",
          "Bicholi Hapsi",
          "Depalpur",
          "Dr. Ambedkar Nagar (Mhow)",
          "Hatod",
          "Juni Indore",
          "Kanadia",
          "Khajrana",
          "Malharganj",
          "Rau",
          "Sanwer"
        ]
      },
      {
        "name": "Jabalpur",
        "talukas": [
          "Jabalpur",
          "Adhartal",
          "Gorakhpur",
          "Kundam",
          "Majholi",
          "Panagar",
          "Patan",
          "Ranjhi",
          "Shahpura",
          "Sihora"
        ]
      },
      {
        "name": "Jhabua",
        "talukas": [
          "Jhabua",
          "Meghnagar",
          "Petlawad",
          "Rama",
          "Ranapur",
          "Thandla"
        ]
      },
      {
        "name": "Katni",
        "talukas": [
          "Katni",
          "Badwara",
          "Bahoriband",
          "Barhi",
          "Dheemerkheda",
          "Rithi",
          "Sleemanabad",
          "Vijayraghavgarh"
        ]
      },
      {
        "name": "Khandwa",
        "talukas": [
          "Khandwa",
          "Chhaigaon Makhan",
          "Harsud",
          "Khalwa",
          "Killod",
          "Pandhana",
          "Punasa"
        ]
      },
      {
        "name": "Khargone",
        "talukas": [
          "Khargone",
          "Barwaha",
          "Bhagwanpura",
          "Bhikangaon",
          "Gogaon",
          "Jhirnya",
          "Kasrawad",
          "Maheshwar",
          "Segaon"
        ]
      },
      {
        "name": "Maihar",
        "talukas": [
          "Maihar",
          "Amarpatan",
          "Ramnagar"
        ]
      },
      {
        "name": "Mandla",
        "talukas": [
          "Mandla",
          "Bichhiya",
          "Bijadandi",
          "Ghughri",
          "Nainpur",
          "Narayanganj",
          "Niwas"
        ]
      },
      {
        "name": "Mandsaur",
        "talukas": [
          "Mandsaur",
          "Bhanpura",
          "Daloda",
          "Garoth",
          "Malhargarh",
          "Shamgarh",
          "Sitamau",
          "Suwasra"
        ]
      },
      {
        "name": "Mauganj",
        "talukas": [
          "Mauganj",
          "Devtalab",
          "Hanumana",
          "Naigarhi"
        ]
      },
      {
        "name": "Morena",
        "talukas": [
          "Morena",
          "Ambah",
          "Joura",
          "Kailaras",
          "Porsa",
          "Sabalgarh"
        ]
      },
      {
        "name": "Narmadapuram",
        "talukas": [
          "Narmadapuram",
          "Bankhedi",
          "Dolariya",
          "Itarsi",
          "Makhan Nagar (Babai)",
          "Pipariya",
          "Seoni Malwa",
          "Sohagpur"
        ]
      },
      {
        "name": "Narsinghpur",
        "talukas": [
          "Narsinghpur",
          "Gadarwara",
          "Gotegaon",
          "Kareli",
          "Tendukheda"
        ]
      },
      {
        "name": "Neemuch",
        "talukas": [
          "Neemuch",
          "Jawad",
          "Jiran",
          "Manasa",
          "Singoli"
        ]
      },
      {
        "name": "Niwari",
        "talukas": [
          "Niwari",
          "Orchha",
          "Prithvipur"
        ]
      },
      {
        "name": "Pandhurna",
        "talukas": [
          "Pandhurna",
          "Sausar"
        ]
      },
      {
        "name": "Panna",
        "talukas": [
          "Panna",
          "Ajaygarh",
          "Amanganj",
          "Devendranagar",
          "Gunnor",
          "Pawai",
          "Raipura",
          "Shahnagar"
        ]
      },
      {
        "name": "Raisen",
        "talukas": [
          "Raisen",
          "Badi",
          "Bareli",
          "Begamganj",
          "Gairatganj",
          "Goharganj",
          "Silwani",
          "Sultanpur",
          "Udaipura"
        ]
      },
      {
        "name": "Rajgarh",
        "talukas": [
          "Rajgarh",
          "Biaora",
          "Jeerapur",
          "Khilchipur",
          "Narsinghgarh",
          "Pachore",
          "Sarangpur"
        ]
      },
      {
        "name": "Ratlam",
        "talukas": [
          "Ratlam",
          "Alot",
          "Bajna",
          "Jaora",
          "Piploda",
          "Rawti",
          "Sailana",
          "Tal"
        ]
      },
      {
        "name": "Rewa",
        "talukas": [
          "Huzur",
          "Gurh",
          "Jawa",
          "Mangawan",
          "Manikwar",
          "Raipur Karchuliyan",
          "Semariya",
          "Sirmaur",
          "Teonthar"
        ]
      },
      {
        "name": "Sagar",
        "talukas": [
          "Sagar",
          "Banda",
          "Bina",
          "Deori",
          "Garhakota",
          "Jaisinagar",
          "Kesli",
          "Khurai",
          "Malthone",
          "Rahatgarh",
          "Rehli",
          "Shahgarh"
        ]
      },
      {
        "name": "Satna",
        "talukas": [
          "Raghurajnagar",
          "Birsinghpur",
          "Kotar",
          "Majhgawan",
          "Nagod",
          "Rampur Baghelan",
          "Uchehara"
        ]
      },
      {
        "name": "Sehore",
        "talukas": [
          "Sehore",
          "Ashta",
          "Budhni",
          "Bhairunda (Nasrullaganj)",
          "Ichhawar",
          "Jawar",
          "Rehti",
          "Shyampur"
        ]
      },
      {
        "name": "Seoni",
        "talukas": [
          "Seoni",
          "Barghat",
          "Chhapara",
          "Dhanora",
          "Ghansor",
          "Keolari",
          "Kurai",
          "Lakhnadon"
        ]
      },
      {
        "name": "Shahdol",
        "talukas": [
          "Sohagpur",
          "Beohari",
          "Burhar",
          "Jaisinghnagar"
        ]
      },
      {
        "name": "Shajapur",
        "talukas": [
          "Shajapur",
          "Kalapipal",
          "Mohan Badodiya",
          "Polay Kalan",
          "Shujalpur"
        ]
      },
      {
        "name": "Sheopur",
        "talukas": [
          "Sheopur",
          "Badoda",
          "Beerpur",
          "Karahal",
          "Vijaypur"
        ]
      },
      {
        "name": "Shivpuri",
        "talukas": [
          "Shivpuri",
          "Badarwas",
          "Bairad",
          "Karera",
          "Khaniyadhana",
          "Kolaras",
          "Narwar",
          "Pichhore",
          "Pohari"
        ]
      },
      {
        "name": "Sidhi",
        "talukas": [
          "Sidhi",
          "Bahari",
          "Churhat",
          "Gopadbanas",
          "Kusmi",
          "Majhauli",
          "Rampur Naikin",
          "Sihawal"
        ]
      },
      {
        "name": "Singrauli",
        "talukas": [
          "Singrauli",
          "Chitrangi",
          "Deosar",
          "Mada",
          "Sarai"
        ]
      },
      {
        "name": "Tikamgarh",
        "talukas": [
          "Tikamgarh",
          "Badagaon",
          "Baldeogarh",
          "Jatara",
          "Khargapur",
          "Mohangarh",
          "Palera"
        ]
      },
      {
        "name": "Ujjain",
        "talukas": [
          "Ujjain",
          "Badnagar",
          "Ghatiya",
          "Jharda",
          "Khachrod",
          "Mahidpur",
          "Nagda",
          "Tarana"
        ]
      },
      {
        "name": "Umaria",
        "talukas": [
          "Bandhavgarh",
          "Chandia",
          "Manpur",
          "Nowrozabad",
          "Pali"
        ]
      },
      {
        "name": "Vidisha",
        "talukas": [
          "Vidisha",
          "Basoda",
          "Gulabganj",
          "Gyaraspur",
          "Kurwai",
          "Lateri",
          "Nateran",
          "Shamshabad",
          "Sironj",
          "Tyonda"
        ]
      }
    ]
  },
  {
    "state": "Maharashtra",
    "districts": [
      {
        "name": "Ahmednagar",
        "talukas": [
          "Akole",
          "Jamkhed",
          "Karjat",
          "Kopargaon",
          "Nagar",
          "Nevasa",
          "Parner",
          "Pathardi",
          "Rahata",
          "Rahuri",
          "Sangamner",
          "Shevgaon",
          "Shrigonda",
          "Shrirampur"
        ]
      },
      {
        "name": "Akola",
        "talukas": [
          "Akola",
          "Akot",
          "Balapur",
          "Barshitakli",
          "Murtizapur",
          "Patur",
          "Telhara"
        ]
      },
      {
        "name": "Amravati",
        "talukas": [
          "Achalpur",
          "Amravati",
          "Anjangaon Surji",
          "Bhatkuli",
          "Chandur Railway",
          "Chandurbazar",
          "Chikhaldara",
          "Daryapur",
          "Dhamangaon Railway",
          "Dharni",
          "Morshi",
          "Nandgaon-Khandeshwar",
          "Teosa",
          "Warud"
        ]
      },
      {
        "name": "Chhatrapati Sambhajinagar",
        "talukas": [
          "Chhatrapati Sambhajinagar",
          "Gangapur",
          "Kannad",
          "Khuldabad",
          "Paithan",
          "Phulambri",
          "Sillod",
          "Soegaon",
          "Vaijapur"
        ]
      },
      {
        "name": "Beed",
        "talukas": [
          "Ambajogai",
          "Ashti",
          "Beed",
          "Dharur",
          "Georai",
          "Kaij",
          "Majalgaon",
          "Parli",
          "Patoda",
          "Shirur Kasar",
          "Wadwani"
        ]
      },
      {
        "name": "Bhandara",
        "talukas": [
          "Bhandara",
          "Lakhandur",
          "Lakhani",
          "Mohadi",
          "Pauni",
          "Sakoli",
          "Tumsar"
        ]
      },
      {
        "name": "Buldhana",
        "talukas": [
          "Buldhana",
          "Chikhli",
          "Deulgaon Raja",
          "Jalgaon Jamod",
          "Khamgaon",
          "Lonar",
          "Malkapur",
          "Mehkar",
          "Motala",
          "Nandura",
          "Sangrampur",
          "Shegaon",
          "Sindkhed Raja"
        ]
      },
      {
        "name": "Chandrapur",
        "talukas": [
          "Ballarpur",
          "Bhadravati",
          "Brahmapuri",
          "Chandrapur",
          "Chimur",
          "Gondpipri",
          "Jiwati",
          "Korpana",
          "Mul",
          "Nagbhid",
          "Pombhurna",
          "Rajura",
          "Sawali",
          "Sindewahi",
          "Warora"
        ]
      },
      {
        "name": "Dhule",
        "talukas": [
          "Dhule",
          "Sakri",
          "Shirpur",
          "Sindkheda"
        ]
      },
      {
        "name": "Gadchiroli",
        "talukas": [
          "Aheri",
          "Armori",
          "Bhamragad",
          "Chamorshi",
          "Desaiganj (Wadsa)",
          "Dhanora",
          "Etapalli",
          "Gadchiroli",
          "Korchi",
          "Kurkheda",
          "Mulchera",
          "Sironcha"
        ]
      },
      {
        "name": "Gondia",
        "talukas": [
          "Amgaon",
          "Arjuni Morgaon",
          "Deori",
          "Gondia",
          "Goregaon",
          "Sadak Arjuni",
          "Salekasa",
          "Tirora"
        ]
      },
      {
        "name": "Hingoli",
        "talukas": [
          "Aundha Nagnath",
          "Basmath",
          "Hingoli",
          "Kalamnuri",
          "Sengaon"
        ]
      },
      {
        "name": "Jalgaon",
        "talukas": [
          "Amalner",
          "Bhadgaon",
          "Bhusawal",
          "Bodwad",
          "Chalisgaon",
          "Chopda",
          "Dharangaon",
          "Erandol",
          "Jalgaon",
          "Jamner",
          "Muktainagar",
          "Pachora",
          "Parola",
          "Raver",
          "Yawal"
        ]
      },
      {
        "name": "Jalna",
        "talukas": [
          "Ambad",
          "Badnapur",
          "Bhokardan",
          "Ghansawangi",
          "Jafrabad",
          "Jalna",
          "Mantha",
          "Partur"
        ]
      },
      {
        "name": "Kolhapur",
        "talukas": [
          "Ajra",
          "Bhudargad",
          "Chandgad",
          "Gaganbawda",
          "Gadhinglaj",
          "Hatkanangle",
          "Kagal",
          "Karveer",
          "Panhala",
          "Radhanagari",
          "Shahuwadi",
          "Shirol"
        ]
      },
      {
        "name": "Latur",
        "talukas": [
          "Ahmadpur",
          "Ausa",
          "Chakur",
          "Deoni",
          "Jalkot",
          "Latur",
          "Nilanga",
          "Renapur",
          "Shirur-Anantpal",
          "Udgir"
        ]
      },
      {
        "name": "Mumbai City",
        "talukas": [
          "Mumbai City"
        ]
      },
      {
        "name": "Mumbai Suburban",
        "talukas": [
          "Andheri",
          "Borivali",
          "Kurla"
        ]
      },
      {
        "name": "Nagpur",
        "talukas": [
          "Bhiwapur",
          "Hingna",
          "Kalameshwar",
          "Kamptee",
          "Katol",
          "Kuhi",
          "Mouda",
          "Nagpur (Rural)",
          "Nagpur (Urban)",
          "Narkhed",
          "Parseoni",
          "Ramtek",
          "Saoner",
          "Umred"
        ]
      },
      {
        "name": "Nanded",
        "talukas": [
          "Ardhapur",
          "Bhokar",
          "Biloli",
          "Deglur",
          "Dharmabad",
          "Hadgaon",
          "Himayatnagar",
          "Kandhar",
          "Kinwat",
          "Loha",
          "Mahur",
          "Mudkhed",
          "Mukhed",
          "Naigaon (Khairgaon)",
          "Nanded",
          "Umri"
        ]
      },
      {
        "name": "Nandurbar",
        "talukas": [
          "Akkalkuwa",
          "Akrani",
          "Nandurbar",
          "Navapur",
          "Shahada",
          "Taloda"
        ]
      },
      {
        "name": "Nashik",
        "talukas": [
          "Baglan",
          "Chandwad",
          "Deola",
          "Dindori",
          "Igatpuri",
          "Kalwan",
          "Malegaon",
          "Nandgaon",
          "Nashik",
          "Niphad",
          "Peint",
          "Sinnar",
          "Surgana",
          "Trimbakeshwar",
          "Yeola"
        ]
      },
      {
        "name": "Dharashiv",
        "talukas": [
          "Bhum",
          "Dharashiv",
          "Kalamb",
          "Lohara",
          "Omerga",
          "Paranda",
          "Tuljapur",
          "Washi"
        ]
      },
      {
        "name": "Palghar",
        "talukas": [
          "Dahanu",
          "Jawhar",
          "Mokhada",
          "Palghar",
          "Talasari",
          "Vada",
          "Vasai",
          "Vikramgad"
        ]
      },
      {
        "name": "Parbhani",
        "talukas": [
          "Gangakhed",
          "Jintur",
          "Manwath",
          "Palam",
          "Parbhani",
          "Pathri",
          "Purna",
          "Sailu",
          "Sonpeth"
        ]
      },
      {
        "name": "Pune",
        "talukas": [
          "Ambegaon",
          "Baramati",
          "Bhor",
          "Daund",
          "Haveli",
          "Indapur",
          "Junnar",
          "Khed",
          "Maval",
          "Mulshi",
          "Pune City",
          "Purandar",
          "Shirur",
          "Velhe"
        ]
      },
      {
        "name": "Raigad",
        "talukas": [
          "Alibag",
          "Karjat",
          "Khalapur",
          "Mahad",
          "Mangaon",
          "Mhasla",
          "Murud",
          "Panvel",
          "Pen",
          "Poladpur",
          "Roha",
          "Shrivardhan",
          "Sudhagad",
          "Tala",
          "Uran"
        ]
      },
      {
        "name": "Ratnagiri",
        "talukas": [
          "Chiplun",
          "Dapoli",
          "Guhagar",
          "Khed",
          "Lanja",
          "Mandangad",
          "Rajapur",
          "Ratnagiri",
          "Sangameshwar"
        ]
      },
      {
        "name": "Sangli",
        "talukas": [
          "Atpadi",
          "Jat",
          "Kadegaon",
          "Kavathe Mahankal",
          "Khanapur",
          "Miraj",
          "Palus",
          "Shirala",
          "Tasgaon",
          "Walwa"
        ]
      },
      {
        "name": "Satara",
        "talukas": [
          "Jaoli",
          "Karad",
          "Khandala",
          "Khatav",
          "Koregaon",
          "Mahabaleshwar",
          "Man",
          "Patan",
          "Phaltan",
          "Satara",
          "Wai"
        ]
      },
      {
        "name": "Sindhudurg",
        "talukas": [
          "Devgad",
          "Dodamarg",
          "Kankavli",
          "Kudal",
          "Malvan",
          "Sawantwadi",
          "Vaibhavwadi",
          "Vengurla"
        ]
      },
      {
        "name": "Solapur",
        "talukas": [
          "Akkalkot",
          "Barshi",
          "Karmala",
          "Madha",
          "Malshiras",
          "Mangalwedha",
          "Mohol",
          "Pandharpur",
          "Sangole",
          "Solapur North",
          "Solapur South"
        ]
      },
      {
        "name": "Thane",
        "talukas": [
          "Ambarnath",
          "Bhiwandi",
          "Kalyan",
          "Murbad",
          "Shahapur",
          "Thane",
          "Ulhasnagar"
        ]
      },
      {
        "name": "Wardha",
        "talukas": [
          "Arvi",
          "Ashti",
          "Deoli",
          "Hinganghat",
          "Karanja",
          "Samudrapur",
          "Seloo",
          "Wardha"
        ]
      },
      {
        "name": "Washim",
        "talukas": [
          "Karanja",
          "Malegaon",
          "Mangrulpir",
          "Manora",
          "Risod",
          "Washim"
        ]
      },
      {
        "name": "Yavatmal",
        "talukas": [
          "Arni",
          "Babulgaon",
          "Darwha",
          "Digras",
          "Ghatanji",
          "Kalamb",
          "Kelapur",
          "Mahagaon",
          "Maregaon",
          "Ner",
          "Pusad",
          "Ralegaon",
          "Umarkhed",
          "Wani",
          "Yavatmal",
          "Zari Jamani"
        ]
      }
    ]
  },
  {
    "state": "Manipur",
    "districts": [
      {
        "name": "Bishnupur",
        "talukas": [
          "Bishnupur",
          "Moirang",
          "Nambol"
        ]
      },
      {
        "name": "Chandel",
        "talukas": [
          "Chakpikarong",
          "Chandel",
          "Khengjoy"
        ]
      },
      {
        "name": "Churachandpur",
        "talukas": [
          "Churachandpur",
          "Henglep",
          "Kangvai",
          "Saikot",
          "Samulamlan",
          "Sangaikot",
          "Singngat",
          "Suangdoh",
          "Tuibong"
        ]
      },
      {
        "name": "Imphal East",
        "talukas": [
          "Keirao Bitra",
          "Porompat",
          "Sawombung"
        ]
      },
      {
        "name": "Imphal West",
        "talukas": [
          "Lamphelpat",
          "Lamsang",
          "Patsoi",
          "Wangoi"
        ]
      },
      {
        "name": "Jiribam",
        "talukas": [
          "Borobekra",
          "Jiribam"
        ]
      },
      {
        "name": "Kakching",
        "talukas": [
          "Kakching",
          "Waikhong"
        ]
      },
      {
        "name": "Kamjong",
        "talukas": [
          "Kasom Khullen",
          "Kamjong",
          "Phungyar",
          "Sahamphung"
        ]
      },
      {
        "name": "Kangpokpi",
        "talukas": [
          "Bungte Chiru",
          "Champhai",
          "Gelnal",
          "Island",
          "Kangchup Geljang",
          "Kangpokpi",
          "Lhungtin",
          "Saikul",
          "Saitu Gamphazol"
        ]
      },
      {
        "name": "Noney",
        "talukas": [
          "Haochong",
          "Khoupum",
          "Longmai",
          "Nungba"
        ]
      },
      {
        "name": "Pherzawl",
        "talukas": [
          "Parbung",
          "Pherzawl",
          "Thanlon",
          "Vangai Range"
        ]
      },
      {
        "name": "Senapati",
        "talukas": [
          "Chilivai Phaibung",
          "Diih",
          "Paomata",
          "Purul",
          "Song Song",
          "Tadubi",
          "Willong"
        ]
      },
      {
        "name": "Tamenglong",
        "talukas": [
          "Tamei",
          "Tamenglong",
          "Tousem"
        ]
      },
      {
        "name": "Tengnoupal",
        "talukas": [
          "Machi",
          "Moreh",
          "Tengnoupal"
        ]
      },
      {
        "name": "Thoubal",
        "talukas": [
          "Lilong",
          "Thoubal"
        ]
      },
      {
        "name": "Ukhrul",
        "talukas": [
          "Chingai",
          "Jessami",
          "Lungchong Maiphei",
          "Ukhrul"
        ]
      }
    ]
  },
  {
    "state": "Meghalaya",
    "districts": [
      {
        "name": "East Garo Hills",
        "talukas": [
          "Dambo Rongjeng",
          "Samanda",
          "Songsak"
        ]
      },
      {
        "name": "East Jaintia Hills",
        "talukas": [
          "Khliehriat",
          "Saipung"
        ]
      },
      {
        "name": "East Khasi Hills",
        "talukas": [
          "Khatarshnong Laitkroh",
          "Mawkynrew",
          "Mawphlang",
          "Mawryngkneng",
          "Mawsynram",
          "Mylliem",
          "Pynursla",
          "Shella Bholaganj",
          "Sohiong"
        ]
      },
      {
        "name": "Eastern West Khasi Hills",
        "talukas": [
          "Mairang",
          "Mawthadraishan"
        ]
      },
      {
        "name": "North Garo Hills",
        "talukas": [
          "Bajengdoba",
          "Kharkutta",
          "Resubelpara"
        ]
      },
      {
        "name": "Ri-Bhoi",
        "talukas": [
          "Bhoirymbong",
          "Jirang",
          "Umling",
          "Umsning"
        ]
      },
      {
        "name": "South Garo Hills",
        "talukas": [
          "Baghmara",
          "Chokpot",
          "Gasuapara",
          "Rongara"
        ]
      },
      {
        "name": "South West Garo Hills",
        "talukas": [
          "Betasing",
          "Rerapara",
          "Zikzak"
        ]
      },
      {
        "name": "South West Khasi Hills",
        "talukas": [
          "Mawkyrwat",
          "Ranikor"
        ]
      },
      {
        "name": "West Garo Hills",
        "talukas": [
          "Dalu",
          "Demdema",
          "Gambegre",
          "Rongram",
          "Selsella",
          "Tikrikilla"
        ]
      },
      {
        "name": "West Jaintia Hills",
        "talukas": [
          "Amlarem",
          "Laskein",
          "Thadlaskein"
        ]
      },
      {
        "name": "West Khasi Hills",
        "talukas": [
          "Mawshynrut",
          "Nongstoin",
          "Rambrai Jyrngam"
        ]
      }
    ]
  },
  {
    "state": "Mizoram",
    "districts": [
      {
        "name": "Aizawl",
        "talukas": [
          "Aibawk",
          "Darlawn",
          "Phullen",
          "Thingsulthliah",
          "Tlangnuam"
        ]
      },
      {
        "name": "Champhai",
        "talukas": [
          "Champhai",
          "Khawbung"
        ]
      },
      {
        "name": "Hnahthial",
        "talukas": [
          "Hnahthial"
        ]
      },
      {
        "name": "Khawzawl",
        "talukas": [
          "Khawzawl"
        ]
      },
      {
        "name": "Kolasib",
        "talukas": [
          "Bilkhawthlir",
          "Thingdawl"
        ]
      },
      {
        "name": "Lawngtlai",
        "talukas": [
          "Bungtlang 'S'",
          "Chawngte",
          "Lawngtlai",
          "Sangau"
        ]
      },
      {
        "name": "Lunglei",
        "talukas": [
          "Bunghmun",
          "Lunglei",
          "Lungsen"
        ]
      },
      {
        "name": "Mamit",
        "talukas": [
          "Reiek",
          "West Phaileng",
          "Zawlnuam"
        ]
      },
      {
        "name": "Saiha",
        "talukas": [
          "Saiha",
          "Tuipang"
        ]
      },
      {
        "name": "Saitual",
        "talukas": [
          "Ngopa",
          "Saitual"
        ]
      },
      {
        "name": "Serchhip",
        "talukas": [
          "East Lungdar",
          "Serchhip"
        ]
      }
    ]
  },
  {
    "state": "Nagaland",
    "districts": [
      {
        "name": "Chumoukedima",
        "talukas": [
          "Chumoukedima",
          "Dhansiripar",
          "Medziphema",
          "Seithekema"
        ]
      },
      {
        "name": "Dimapur",
        "talukas": [
          "Dimapur Sadar"
        ]
      },
      {
        "name": "Kiphire",
        "talukas": [
          "Khongsa",
          "Kiphire Sadar",
          "Kiusam",
          "Longmatra",
          "Pungro",
          "Seyochung",
          "Sitimi"
        ]
      },
      {
        "name": "Kohima",
        "talukas": [
          "Botsa",
          "Chiephobozou",
          "Jakhama",
          "Kezocha",
          "Kohima Sadar",
          "Sechu Zubza"
        ]
      },
      {
        "name": "Longleng",
        "talukas": [
          "Longleng Sadar",
          "Namsang",
          "Sakshi",
          "Tamlu",
          "Yachem"
        ]
      },
      {
        "name": "Mokokchung",
        "talukas": [
          "Alongkima",
          "Changtongya",
          "Chuchuyimlang",
          "Kobulong",
          "Longchem",
          "Mangkolemba",
          "Mokokchung Sadar",
          "Ongpangkong",
          "Tuli",
          "Tzurangkong"
        ]
      },
      {
        "name": "Mon",
        "talukas": [
          "Aboi",
          "Angjangyang",
          "Chen",
          "Hunta",
          "Longshen",
          "Mon Sadar",
          "Mopong",
          "Naginimora",
          "Phomching",
          "Shangnyu",
          "Tizit",
          "Tobu",
          "Wakching"
        ]
      },
      {
        "name": "Niuland",
        "talukas": [
          "Kuhuboto",
          "Nihokhu",
          "Niuland"
        ]
      },
      {
        "name": "Noklak",
        "talukas": [
          "Chingmei",
          "Nokhu",
          "Noklak Sadar",
          "Panso",
          "Thonoknyu"
        ]
      },
      {
        "name": "Peren",
        "talukas": [
          "Ahthibung",
          "Jalukie",
          "Kebai Khelma",
          "Nsong",
          "Peren Sadar",
          "Tening"
        ]
      },
      {
        "name": "Phek",
        "talukas": [
          "Chetheba",
          "Chizami",
          "Chozuba",
          "Khezhakeno",
          "Meluri",
          "Pfutsero",
          "Phek Sadar",
          "Phokhungri",
          "Phor",
          "Razieba",
          "Sakraba",
          "Sekruzu"
        ]
      },
      {
        "name": "Shamator",
        "talukas": [
          "Chessore",
          "Mangko",
          "Shamator Sadar"
        ]
      },
      {
        "name": "Tseminyu",
        "talukas": [
          "Tseminyu Sadar",
          "Tsogin"
        ]
      },
      {
        "name": "Tuensang",
        "talukas": [
          "Chare",
          "Longkhim",
          "Ngoungchung",
          "Noksen",
          "Sotokur",
          "Tuensang Sadar"
        ]
      },
      {
        "name": "Wokha",
        "talukas": [
          "Baghty",
          "Bhandari",
          "Champang",
          "Enghlon",
          "Lotsu",
          "Ralan",
          "Sanis",
          "Sungro",
          "Wokha Sadar"
        ]
      },
      {
        "name": "Zunheboto",
        "talukas": [
          "Aghunato",
          "Akuhaito",
          "Akuluto",
          "Asuto",
          "Atoizu",
          "Ghathashi",
          "Pughoboto",
          "Satakha",
          "Satoi",
          "Suruhuto",
          "Zunheboto Sadar"
        ]
      }
    ]
  },
  {
    "state": "Odisha",
    "districts": [
      {
        "name": "Angul",
        "talukas": [
          "Angul",
          "Athmallik",
          "Banarpal",
          "Chhendipada",
          "Kaniha",
          "Kishorenagar",
          "Pallahara",
          "Talcher"
        ]
      },
      {
        "name": "Balangir",
        "talukas": [
          "Agilpur (Agalpur)",
          "Balangir",
          "Bangomunda",
          "Belpada",
          "Deogaon",
          "Gudvella (Tushura)",
          "Khaprakhol",
          "Loisingha",
          "Muribahal",
          "Patnagarh",
          "Puintala",
          "Saintala",
          "Titilagarh",
          "Turekela"
        ]
      },
      {
        "name": "Balasore",
        "talukas": [
          "Bahanaga",
          "Balasore",
          "Baliapal",
          "Basta",
          "Bhograi",
          "Jaleswar",
          "Khaira",
          "Nilagiri",
          "Oupada",
          "Remuna",
          "Simulia",
          "Soro"
        ]
      },
      {
        "name": "Bargarh",
        "talukas": [
          "Ambabhona",
          "Attabira",
          "Barpali",
          "Bargarh",
          "Bhatli",
          "Bheden",
          "Bijepur",
          "Gaisilet",
          "Jharbandh",
          "Padampur",
          "Paikmal",
          "Sohela"
        ]
      },
      {
        "name": "Bhadrak",
        "talukas": [
          "Basudevpur",
          "Bhadrak",
          "Bhandaripokhari",
          "Bonth",
          "Chandabali",
          "Dhamnagar",
          "Tihidi"
        ]
      },
      {
        "name": "Boudh",
        "talukas": [
          "Boudh",
          "Harbhanga",
          "Kantamal"
        ]
      },
      {
        "name": "Cuttack",
        "talukas": [
          "Athagarh",
          "Banki",
          "Baramba",
          "Barang",
          "Cuttack Sadar",
          "Kantapada",
          "Mahanga",
          "Narasinghpur",
          "Niali",
          "Nischintakoili",
          "Salepur",
          "Tangi-Choudwar",
          "Tigiria"
        ]
      },
      {
        "name": "Deogarh",
        "talukas": [
          "Barkote",
          "Deogarh",
          "Reamal",
          "Tileibani"
        ]
      },
      {
        "name": "Dhenkanal",
        "talukas": [
          "Bhuban",
          "Dhenkanal Sadar",
          "Gondia",
          "Hindol",
          "Kamakhyanagar",
          "Kankadahad",
          "Odapada",
          "Parjang"
        ]
      },
      {
        "name": "Gajapati",
        "talukas": [
          "Gosani",
          "Gumma",
          "Kashinagar",
          "Mohana",
          "Nuagada",
          "Paralakhemundi",
          "R.Udayagiri",
          "Rayagada"
        ]
      },
      {
        "name": "Ganjam",
        "talukas": [
          "Aska",
          "Bellaguntha",
          "Bhanjanagar",
          "Buguda",
          "Chhatrapur",
          "Chikiti",
          "Digapahandi",
          "Ganjam",
          "Hinjilicut",
          "Jagannathprasad",
          "Kabisuryanagar",
          "Khalikote",
          "Kodala",
          "Kukudakhandi",
          "Patrapur",
          "Polasara",
          "Purushottampur",
          "Rangeilunda",
          "Sanakhemundi",
          "Sheragada",
          "Surada",
          "Sorada"
        ]
      },
      {
        "name": "Jagatsinghpur",
        "talukas": [
          "Balikuda",
          "Biridi",
          "Erasama",
          "Jagatsinghpur",
          "Kujang",
          "Naugaon",
          "Nuagaon",
          "Paradeep",
          "Raghunathpur",
          "Tirtol"
        ]
      },
      {
        "name": "Jajpur",
        "talukas": [
          "Badachana",
          "Bari",
          "Binjharpur",
          "Danagadi",
          "Dharmasala",
          "Jajpur",
          "Korei",
          "Kuakhia",
          "Rasulpur",
          "Sukinda",
          "Vyasanagar"
        ]
      },
      {
        "name": "Jharsuguda",
        "talukas": [
          "Belpahar",
          "Brajarajnagar",
          "Jharsuguda",
          "Kirmira",
          "Kolabira",
          "Laikera",
          "Lakhanpur"
        ]
      },
      {
        "name": "Kalahandi",
        "talukas": [
          "Bhawanipatna",
          "Dharamgarh",
          "Golamunda",
          "Jaipatna",
          "Junagarh",
          "Kalampur",
          "Karlamunda",
          "Kesinga",
          "Koksara",
          "Lanjigarh",
          "Madanpur Rampur",
          "Narala",
          "Thuamul Rampur"
        ]
      },
      {
        "name": "Kandhamal",
        "talukas": [
          "Baliguda",
          "Chakapad",
          "Daringbadi",
          "G. Udayagiri",
          "K. Nuagaon",
          "Khajuripada",
          "Kotagarh",
          "Phiringia",
          "Phulbani",
          "Raikia",
          "Tikabali",
          "Tumudibandh"
        ]
      },
      {
        "name": "Kendrapara",
        "talukas": [
          "Aul",
          "Derabish",
          "Garadpur",
          "Kendrapara",
          "Mahakalapada",
          "Marsaghai",
          "Pattamundai",
          "Rajkanika",
          "Rajnagar"
        ]
      },
      {
        "name": "Kendujhar",
        "talukas": [
          "Anandapur",
          "Banspal",
          "Champua",
          "Ghasipura",
          "Ghatgaon",
          "Harichandanpur",
          "Hatadihi",
          "Jhumpura",
          "Joda",
          "Kendujhar",
          "Patana",
          "Saharpada",
          "Telkoi"
        ]
      },
      {
        "name": "Khordha",
        "talukas": [
          "Balianta",
          "Balipatna",
          "Banapur",
          "Begunia",
          "Bhubaneswar",
          "Bolagarh",
          "Chilika",
          "Jatani",
          "Khordha",
          "Tangi"
        ]
      },
      {
        "name": "Koraput",
        "talukas": [
          "Bandhugaon",
          "Borigumma",
          "Dasamantapur",
          "Damanjodi",
          "Jeypore",
          "Kotpad",
          "Koraput",
          "Kundra",
          "Lamtaput",
          "Laxmipur",
          "Nandapur",
          "Narayanpatna",
          "Pottangi",
          "Semiliguda"
        ]
      },
      {
        "name": "Malkangiri",
        "talukas": [
          "Chitrakonda",
          "Kalimela",
          "Khairput",
          "Korkunda",
          "Malkangiri",
          "Mathili",
          "Podia"
        ]
      },
      {
        "name": "Mayurbhanj",
        "talukas": [
          "Bahalda",
          "Bangiriposi",
          "Baripada",
          "Betnoti",
          "Bijatala",
          "Bisoi",
          "Gopabandhunagar",
          "Jamda",
          "Jashipur",
          "Kaptipada",
          "Karanjia",
          "Khunta",
          "Kuliana",
          "Kusumi",
          "Morada",
          "Rairangpur",
          "Raruan",
          "Rasgovindpur",
          "Samakhunta",
          "Saraskana",
          "Sukruli",
          "Suliapada",
          "Thakurmunda",
          "Tiring",
          "Udala"
        ]
      },
      {
        "name": "Nabarangpur",
        "talukas": [
          "Chandahandi",
          "Dabugam",
          "Jharigam",
          "Kosagumuda",
          "Nabarangpur",
          "Nandahandi",
          "Papadahandi",
          "Raighar",
          "Tentulikhunti",
          "Umerkote"
        ]
      },
      {
        "name": "Nayagarh",
        "talukas": [
          "Bhapur",
          "Daspalla",
          "Gania",
          "Khandapada",
          "Nayagarh",
          "Nuagaon",
          "Odagaon",
          "Ranpur"
        ]
      },
      {
        "name": "Nuapada",
        "talukas": [
          "Boden",
          "Khariar",
          "Komna",
          "Nuapada",
          "Sinapali"
        ]
      },
      {
        "name": "Puri",
        "talukas": [
          "Astaranga",
          "Brahmagiri",
          "Delanga",
          "Gop",
          "Kakatpur",
          "Kanas",
          "Krushnaprasad",
          "Nimapada",
          "Pipili",
          "Puri Sadar",
          "Satyabadi"
        ]
      },
      {
        "name": "Rayagada",
        "talukas": [
          "Bissam Cuttack",
          "Chandrapur",
          "Gudari",
          "Gunupur",
          "Kalyansinghpur",
          "Kashipur",
          "Kolnara",
          "Muniguda",
          "Padmapur",
          "Ramanaguda",
          "Rayagada"
        ]
      },
      {
        "name": "Sambalpur",
        "talukas": [
          "Bamra",
          "Dhankauda",
          "Jamankira",
          "Jujumura",
          "Kuchinda",
          "Maneswar",
          "Naktideul",
          "Rairakhol",
          "Redhakhol",
          "Rengali",
          "Sambalpur"
        ]
      },
      {
        "name": "Subarnapur",
        "talukas": [
          "Birmaharajpur",
          "Dunguripali",
          "Sonepur",
          "Tarbha",
          "Ullunda"
        ]
      },
      {
        "name": "Sundargarh",
        "talukas": [
          "Balisankara",
          "Bargaon",
          "Bisra",
          "Bonaigarh",
          "Gurundia",
          "Hemgir",
          "Koilira",
          "Kuanrmunda",
          "Kutra",
          "Lathikata",
          "Lephripara",
          "Nuagaon",
          "Panposh",
          "Rajgangpur",
          "Subdega",
          "Sundargarh",
          "Tangarpali"
        ]
      }
    ]
  },
  {
    "state": "Punjab",
    "districts": [
      {
        "name": "Amritsar",
        "talukas": [
          "Amritsar-I",
          "Amritsar-II",
          "Ajnala",
          "Baba Bakala",
          "Majitha",
          "Lopoke"
        ]
      },
      {
        "name": "Barnala",
        "talukas": [
          "Barnala",
          "Mehal Kalan",
          "Tapa"
        ]
      },
      {
        "name": "Bathinda",
        "talukas": [
          "Bathinda",
          "Maur",
          "Rampura Phul",
          "Talwandi Sabo"
        ]
      },
      {
        "name": "Faridkot",
        "talukas": [
          "Faridkot",
          "Jaito",
          "Kotkapura"
        ]
      },
      {
        "name": "Fatehgarh Sahib",
        "talukas": [
          "Amloh",
          "Bassi Pathana",
          "Fatehgarh Sahib",
          "Khamanon"
        ]
      },
      {
        "name": "Fazilka",
        "talukas": [
          "Abohar",
          "Fazilka",
          "Jalalabad"
        ]
      },
      {
        "name": "Ferozepur",
        "talukas": [
          "Ferozepur",
          "Guru Har Sahai",
          "Zira"
        ]
      },
      {
        "name": "Gurdaspur",
        "talukas": [
          "Batala",
          "Dera Baba Nanak",
          "Dinanagar",
          "Fatehgarh Churian",
          "Gurdaspur",
          "Kalanaur"
        ]
      },
      {
        "name": "Hoshiarpur",
        "talukas": [
          "Dasuya",
          "Garhshankar",
          "Hoshiarpur",
          "Mukerian"
        ]
      },
      {
        "name": "Jalandhar",
        "talukas": [
          "Adampur",
          "Jalandhar-I",
          "Jalandhar-II",
          "Nakodar",
          "Phillaur",
          "Shahkot"
        ]
      },
      {
        "name": "Kapurthala",
        "talukas": [
          "Bhulath",
          "Kapurthala",
          "Phagwara",
          "Sultanpur Lodhi"
        ]
      },
      {
        "name": "Ludhiana",
        "talukas": [
          "Jagraon",
          "Khanna",
          "Ludhiana East",
          "Ludhiana West",
          "Payal",
          "Raikot",
          "Samrala"
        ]
      },
      {
        "name": "Malerkotla",
        "talukas": [
          "Ahmedgarh",
          "Amargarh",
          "Malerkotla"
        ]
      },
      {
        "name": "Mansa",
        "talukas": [
          "Budhlada",
          "Mansa",
          "Sardulgarh"
        ]
      },
      {
        "name": "Moga",
        "talukas": [
          "Baghapurana",
          "Dharamkot",
          "Moga",
          "Nihal Singh Wala"
        ]
      },
      {
        "name": "Pathankot",
        "talukas": [
          "Dhar Kalan",
          "Pathankot"
        ]
      },
      {
        "name": "Patiala",
        "talukas": [
          "Dudhan Sadhan",
          "Nabha",
          "Patiala",
          "Patran",
          "Rajpura",
          "Samana"
        ]
      },
      {
        "name": "Rupnagar",
        "talukas": [
          "Anandpur Sahib",
          "Chamkaur Sahib",
          "Morinda",
          "Nangal",
          "Rupnagar"
        ]
      },
      {
        "name": "Sahibzada Ajit Singh Nagar",
        "talukas": [
          "Dera Bassi",
          "Kharar",
          "SAS Nagar (Mohali)"
        ]
      },
      {
        "name": "Sangrur",
        "talukas": [
          "Bhawanigarh",
          "Dhuri",
          "Dirba",
          "Lehragaga",
          "Moonak",
          "Sangrur",
          "Sunam"
        ]
      },
      {
        "name": "Shahid Bhagat Singh Nagar",
        "talukas": [
          "Balachaur",
          "Banga",
          "Nawanshahr"
        ]
      },
      {
        "name": "Sri Muktsar Sahib",
        "talukas": [
          "Gidderbaha",
          "Malout",
          "Sri Muktsar Sahib"
        ]
      },
      {
        "name": "Tarn Taran",
        "talukas": [
          "Bhikhiwind",
          "Khadoor Sahib",
          "Patti",
          "Tarn Taran"
        ]
      }
    ]
  },
  {
    "state": "Rajasthan",
    "districts": [
      {
        "name": "Ajmer",
        "talukas": [
          "Ajmer",
          "Nasirabad",
          "Kishangarh",
          "Pushkar",
          "Peesangan",
          "Sarwar",
          "Beawar Rural"
        ]
      },
      {
        "name": "Alwar",
        "talukas": [
          "Alwar",
          "Rajgarh",
          "Thanagazi",
          "Ramgarh",
          "Lachhmangarh",
          "Govindgarh",
          "Kathumar",
          "Malakhera",
          "Umren"
        ]
      },
      {
        "name": "Anupgarh",
        "talukas": [
          "Anupgarh",
          "Rai Singh Nagar",
          "Sri Vijaynagar",
          "Gharsana",
          "Rawla",
          "Chhatargarh",
          "Khajuwala"
        ]
      },
      {
        "name": "Balotra",
        "talukas": [
          "Balotra",
          "Pachpadra",
          "Siwana",
          "Samdari",
          "Baytu",
          "Gida",
          "Sindhari",
          "Kalyanpur"
        ]
      },
      {
        "name": "Banswara",
        "talukas": [
          "Banswara",
          "Garhi",
          "Ghatol",
          "Kushalgarh",
          "Bagidora",
          "Abhanpur",
          "Chhoti Sarwan",
          "Gangartaloi",
          "Sajjangarh"
        ]
      },
      {
        "name": "Baran",
        "talukas": [
          "Baran",
          "Antah",
          "Atru",
          "Chhabra",
          "Chhipabarod",
          "Kishanganj",
          "Mangrol",
          "Shahbad"
        ]
      },
      {
        "name": "Barmer",
        "talukas": [
          "Barmer",
          "Barmer Rural",
          "Sheo",
          "Ramsar",
          "Chohtan",
          "Dhanau",
          "Gudamalani",
          "Sedwa"
        ]
      },
      {
        "name": "Beawar",
        "talukas": [
          "Beawar",
          "Tatgarh",
          "Jaitaran",
          "Raipur",
          "Masuda",
          "Vijaynagar",
          "Badnor"
        ]
      },
      {
        "name": "Bharatpur",
        "talukas": [
          "Bharatpur",
          "Bayana",
          "Kumher",
          "Nadbai",
          "Nagar",
          "Rupbas",
          "Weir",
          "Bhusawar",
          "Uchain"
        ]
      },
      {
        "name": "Bhilwara",
        "talukas": [
          "Bhilwara",
          "Banera",
          "Hamirgarh",
          "Hurda",
          "Mandal",
          "Mandalgarh",
          "Raipur",
          "Sahada",
          "Bijolia",
          "Kotri"
        ]
      },
      {
        "name": "Bikaner",
        "talukas": [
          "Bikaner",
          "Kolayat",
          "Lunkaransar",
          "Nokha",
          "Poogal",
          "Sridungargarh",
          "Bajju"
        ]
      },
      {
        "name": "Bundi",
        "talukas": [
          "Bundi",
          "Hindoli",
          "Keshoraipatan",
          "Nainwa",
          "Indragarh",
          "Talera",
          "K.Patan"
        ]
      },
      {
        "name": "Chittorgarh",
        "talukas": [
          "Chittorgarh",
          "Begun",
          "Bhadsoha",
          "Bhadesar",
          "Bari Sadri",
          "Kapasan",
          "Nimbahera",
          "Rashmi",
          "Rawatbhata",
          "Dungla"
        ]
      },
      {
        "name": "Churu",
        "talukas": [
          "Churu",
          "Bidasar",
          "Ratangarh",
          "Rajgarh",
          "Sardarshahar",
          "Sujangarh",
          "Taranagar"
        ]
      },
      {
        "name": "Dausa",
        "talukas": [
          "Dausa",
          "Bandikui",
          "Lalsot",
          "Mahwa",
          "Sikrai",
          "Baswa",
          "Lawar",
          "Paparda",
          "Rahku"
        ]
      },
      {
        "name": "Deeg",
        "talukas": [
          "Deeg",
          "Kaman",
          "Kumher",
          "Nagar",
          "Jurhara",
          "Pahari",
          "Sikri"
        ]
      },
      {
        "name": "Didwana-Kuchaman",
        "talukas": [
          "Didwana",
          "Kuchaman City",
          "Ladnun",
          "Makrana",
          "Nawa",
          "Parbatsar",
          "Moulani"
        ]
      },
      {
        "name": "Dholpur",
        "talukas": [
          "Dholpur",
          "Bari",
          "Baseri",
          "Rajakhera",
          "Saipau",
          "Sarmathura",
          "Maniyan"
        ]
      },
      {
        "name": "Dudu",
        "talukas": [
          "Dudu",
          "Mauzamabad",
          "Fagi"
        ]
      },
      {
        "name": "Dungarpur",
        "talukas": [
          "Dungarpur",
          "Aspur",
          "Bichhiwara",
          "Sagwara",
          "Simalwara",
          "Dovda",
          "Galiakot",
          "Chikhli",
          "Sabla"
        ]
      },
      {
        "name": "Gangapur City",
        "talukas": [
          "Gangapur City",
          "Bamanwas",
          "Wazirpur",
          "Bonli",
          "Toda Bhim",
          "Nadoti"
        ]
      },
      {
        "name": "Hanumangarh",
        "talukas": [
          "Hanumangarh",
          "Bhadra",
          "Nohar",
          "Pilibanga",
          "Rawatsar",
          "Sangaria",
          "Tibbi"
        ]
      },
      {
        "name": "Jaipur",
        "talukas": [
          "Jaipur",
          "Kalwar",
          "Sanganer",
          "Amer"
        ]
      },
      {
        "name": "Jaipur Rural",
        "talukas": [
          "Chaksu",
          "Chomu",
          "Jamwa Ramgarh",
          "Jhotwara",
          "Kishangarh Renwal",
          "Kotkhawda",
          "Madhorajpura",
          "Paota",
          "Phulera",
          "Shahpura",
          "Sambhar"
        ]
      },
      {
        "name": "Jaisalmer",
        "talukas": [
          "Jaisalmer",
          "Fatehgarh",
          "Pokaran",
          "Sam",
          "Bhaniyana"
        ]
      },
      {
        "name": "Jalore",
        "talukas": [
          "Jalore",
          "Ahore",
          "Bhinmal",
          "Sayla",
          "Bhadrajun",
          "Jaswantpura"
        ]
      },
      {
        "name": "Jhalawar",
        "talukas": [
          "Jhalrapatan",
          "Aklera",
          "Asnawar",
          "Bakani",
          "Gangdhar",
          "Khanpur",
          "Manohar Thana",
          "Pirawa",
          "Sunel"
        ]
      },
      {
        "name": "Jhunjhunu",
        "talukas": [
          "Jhunjhunu",
          "Buhana",
          "Chirawa",
          "Gudha Gorji",
          "Khetri",
          "Malsisar",
          "Nawalgarh",
          "Surajgarh"
        ]
      },
      {
        "name": "Jodhpur",
        "talukas": [
          "Jodhpur North",
          "Jodhpur South",
          "Kuri Bhagtasani"
        ]
      },
      {
        "name": "Jodhpur Rural",
        "talukas": [
          "Bilara",
          "Bhopalgarh",
          "Luni",
          "Mandor",
          "Osian",
          "Bawari",
          "Shergarh",
          "Balesar",
          "Sekhala",
          "Tinwari"
        ]
      },
      {
        "name": "Karauli",
        "talukas": [
          "Karauli",
          "Hindaun",
          "Mandrail",
          "Mandroyl",
          "Sapotra",
          "Todabhim",
          "Suroth"
        ]
      },
      {
        "name": "Kekri",
        "talukas": [
          "Kekri",
          "Sawad",
          "Bhinai",
          "Sarwar",
          "Toda Raisingh"
        ]
      },
      {
        "name": "Khairthal-Tijara",
        "talukas": [
          "Khairthal",
          "Tijara",
          "Kishangarh Bas",
          "Kotkasim",
          "Mundawar",
          "Tapukara"
        ]
      },
      {
        "name": "Kota",
        "talukas": [
          "Kota",
          "Digod",
          "Itawa",
          "Kanwas",
          "Ladpura",
          "Mandana",
          "Sangod",
          "Ramganj Mandi"
        ]
      },
      {
        "name": "Kotputli-Behror",
        "talukas": [
          "Kotputli",
          "Behror",
          "Bansur",
          "Mandhan",
          "Neemrana",
          "Narayanpur",
          "Paota",
          "Viratnagar"
        ]
      },
      {
        "name": "Nagaur",
        "talukas": [
          "Nagaur",
          "Degana",
          "Jayal",
          "Khinvsar",
          "Merta",
          "Mundwa",
          "Riyan Badi",
          "Sanju"
        ]
      },
      {
        "name": "Neem Ka Thana",
        "talukas": [
          "Neem Ka Thana",
          "Patan",
          "Sri Madhopur",
          "Udaipurwati",
          "Khetri"
        ]
      },
      {
        "name": "Pali",
        "talukas": [
          "Pali",
          "Bali",
          "Desuri",
          "Marwar Junction",
          "Rani",
          "Rohat",
          "Sojat",
          "Sumerpur"
        ]
      },
      {
        "name": "Phalodi",
        "talukas": [
          "Phalodi",
          "Lohawat",
          "Aau",
          "Dechu",
          "Bap",
          "Bapini",
          "Setrawa"
        ]
      },
      {
        "name": "Pratapgarh",
        "talukas": [
          "Pratapgarh",
          "Arnod",
          "Chhoti Sadri",
          "Dhariawad",
          "Peepalkhoont",
          "Suhagpura"
        ]
      },
      {
        "name": "Rajsamand",
        "talukas": [
          "Rajsamand",
          "Amet",
          "Bhim",
          "Deogarh",
          "Gharbor",
          "Khamnor",
          "Kumbhalgarh",
          "Railmagra"
        ]
      },
      {
        "name": "Salumbar",
        "talukas": [
          "Salumbar",
          "Sarada",
          "Semari",
          "Jhallara",
          "Lasadiya"
        ]
      },
      {
        "name": "Sanchore",
        "talukas": [
          "Sanchore",
          "Bagoda",
          "Chitalwana",
          "Raniwara"
        ]
      },
      {
        "name": "Sawai Madhopur",
        "talukas": [
          "Sawai Madhopur",
          "Bamanwas",
          "Bonli",
          "Chauth Ka Barwara",
          "Khandar",
          "Malarna Doongar"
        ]
      },
      {
        "name": "Shahpura",
        "talukas": [
          "Shahpura",
          "Jahazpur",
          "Kotri",
          "Banera",
          "Phulia Kalan"
        ]
      },
      {
        "name": "Sikar",
        "talukas": [
          "Sikar",
          "Danta Ramgarh",
          "Dhod",
          "Fatehpur",
          "Laxmangarh",
          "Nechwa",
          "Piprali",
          "Ramgarh Shekhawati"
        ]
      },
      {
        "name": "Sirohi",
        "talukas": [
          "Sirohi",
          "Abu Road",
          "Pindwara",
          "Reodar",
          "Sheoganj"
        ]
      },
      {
        "name": "Sri Ganganagar",
        "talukas": [
          "Sri Ganganagar",
          "Karanpur",
          "Padampur",
          "Sadulshahar",
          "Suratgarh",
          "Gajsinghpur"
        ]
      },
      {
        "name": "Tonk",
        "talukas": [
          "Tonk",
          "Deoli",
          "Dooni",
          "Malpura",
          "Niwai",
          "Peeplu",
          "Uniara"
        ]
      },
      {
        "name": "Udaipur",
        "talukas": [
          "Girwa",
          "Gogunda",
          "Jhadol",
          "Kherwara",
          "Kotra",
          "Mavli",
          "Rishabhdeo",
          "Vallabhnagar",
          "Bargaon",
          "Bhinder",
          "Kanore",
          "Kurabad",
          "Sayra"
        ]
      }
    ]
  },
  {
    "state": "Sikkim",
    "districts": [
      {
        "name": "Gangtok",
        "talukas": [
          "Gangtok",
          "Khamdong"
        ]
      },
      {
        "name": "Gyalshing",
        "talukas": [
          "Dentam",
          "Gyalshing",
          "Yuksom"
        ]
      },
      {
        "name": "Mangan",
        "talukas": [
          "Chungthang",
          "Dzongu",
          "Kabi",
          "Mangan"
        ]
      },
      {
        "name": "Namchi",
        "talukas": [
          "Jorethang",
          "Namchi",
          "Ravangla",
          "Yangang"
        ]
      },
      {
        "name": "Pakyong",
        "talukas": [
          "Pakyong",
          "Rhenock",
          "Rongli"
        ]
      },
      {
        "name": "Soreng",
        "talukas": [
          "Mangalbarey",
          "Soreng"
        ]
      }
    ]
  },
  {
    "state": "Tamil Nadu",
    "districts": [
      {
        "name": "Ariyalur",
        "talukas": [
          "Andimadam",
          "Ariyalur",
          "Sendurai",
          "Udayarpalayam"
        ]
      },
      {
        "name": "Chengalpattu",
        "talukas": [
          "Chengalpattu",
          "Cheyyur",
          "Maduranthakam",
          "Pallavaram",
          "Tambaram",
          "Thiruporur",
          "Tirukalukundram",
          "Vandalur"
        ]
      },
      {
        "name": "Chennai",
        "talukas": [
          "Alandur",
          "Ambattur",
          "Aminjikarai",
          "Ayanavaram",
          "Egmore",
          "Guindy",
          "Madhavaram",
          "Maduravoyal",
          "Mambalam",
          "Mylapore",
          "Perambur",
          "Purasawalkam",
          "Sholinganallur",
          "Thiruvottiyur",
          "Tondiarpet",
          "Velachery"
        ]
      },
      {
        "name": "Coimbatore",
        "talukas": [
          "Anaimalai",
          "Annur",
          "Coimbatore North",
          "Coimbatore South",
          "Kinathukadavu",
          "Madukkarai",
          "Mettupalayam",
          "Perur",
          "Pollachi",
          "Sulur",
          "Valparai"
        ]
      },
      {
        "name": "Cuddalore",
        "talukas": [
          "Bhuvanagiri",
          "Chidambaram",
          "Cuddalore",
          "Kattumannarkoil",
          "Kurinjipadi",
          "Panruti",
          "Srimushnam",
          "Tittakudi",
          "Veppur",
          "Virudhachalam"
        ]
      },
      {
        "name": "Dharmapuri",
        "talukas": [
          "Dharmapuri",
          "Harur",
          "Karimangalam",
          "Nallampalli",
          "Palacode",
          "Pappireddipatti",
          "Pennagaram"
        ]
      },
      {
        "name": "Dindigul",
        "talukas": [
          "Athoor",
          "Dindigul East",
          "Dindigul West",
          "Gujiliamparai",
          "Kodaikanal",
          "Natham",
          "Nilakottai",
          "Oddanchatram",
          "Palani",
          "Vedasandur"
        ]
      },
      {
        "name": "Erode",
        "talukas": [
          "Anthiyur",
          "Bhavani",
          "Erode",
          "Gobichettipalayam",
          "Kodumudi",
          "Modakkurichi",
          "Nambiyur",
          "Perundurai",
          "Sathyamangalam",
          "Thalavadi"
        ]
      },
      {
        "name": "Kallakurichi",
        "talukas": [
          "Chinnasalem",
          "Kallakurichi",
          "Kalvarayan Hills",
          "Sankarapuram",
          "Tirukkovilur",
          "Ulundurpet"
        ]
      },
      {
        "name": "Kanchipuram",
        "talukas": [
          "Kanchipuram",
          "Kundrathur",
          "Sriperumbudur",
          "Uthiramerur",
          "Walajabad"
        ]
      },
      {
        "name": "Kanyakumari",
        "talukas": [
          "Agastheeswaram",
          "Kalkulam",
          "Killiyoor",
          "Thiruvattar",
          "Thovalai",
          "Vilavancode"
        ]
      },
      {
        "name": "Karur",
        "talukas": [
          "Aravakurichi",
          "Kadavur",
          "Karur",
          "Krishnarayapuram",
          "Kulithalai",
          "Manmangalam",
          "Pugalur"
        ]
      },
      {
        "name": "Krishnagiri",
        "talukas": [
          "Anchetti",
          "Bargur",
          "Denkanikottai",
          "Hosur",
          "Krishnagiri",
          "Pochampalli",
          "Shoolagiri",
          "Uthangarai"
        ]
      },
      {
        "name": "Madurai",
        "talukas": [
          "Kallikudi",
          "Madurai East",
          "Madurai North",
          "Madurai South",
          "Madurai West",
          "Melur",
          "Peraiyur",
          "Thirumangalam",
          "Thiruparankundram",
          "Usilampatti",
          "Vadipatti"
        ]
      },
      {
        "name": "Mayiladuthurai",
        "talukas": [
          "Kuthalam",
          "Mayiladuthurai",
          "Sirkazhi",
          "Tharangambadi"
        ]
      },
      {
        "name": "Nagapattinam",
        "talukas": [
          "Kilvelur",
          "Nagapattinam",
          "Thirukkuvalai",
          "Vedaranyam"
        ]
      },
      {
        "name": "Namakkal",
        "talukas": [
          "Kabilarmalai",
          "Kollimalai",
          "Kumarapalayam",
          "Mohanur",
          "Namakkal",
          "Paramathi Velur",
          "Rasipuram",
          "Sendamangalam",
          "Tiruchengode"
        ]
      },
      {
        "name": "Nilgiris",
        "talukas": [
          "Coonoor",
          "Gudalur",
          "Kotagiri",
          "Kundah",
          "Pandalur",
          "Udhagamandalam"
        ]
      },
      {
        "name": "Perambalur",
        "talukas": [
          "Alathur",
          "Kunnam",
          "Perambalur",
          "Veppanthattai"
        ]
      },
      {
        "name": "Pudukkottai",
        "talukas": [
          "Alangudi",
          "Aranthangi",
          "Avudaiyarkoil",
          "Gandarvakottai",
          "Illuppur",
          "Karambakkudi",
          "Kulathur",
          "Manamelkudi",
          "Ponnamaravathi",
          "Pudukkottai",
          "Thirumayam",
          "Viralimalai"
        ]
      },
      {
        "name": "Ramanathapuram",
        "talukas": [
          "Kadaladi",
          "Kamuthi",
          "Keelakarai",
          "Mudukulathur",
          "Paramakudi",
          "Rajasingamangalam",
          "Ramanathapuram",
          "Rameswaram",
          "Tiruvadanai"
        ]
      },
      {
        "name": "Ranipet",
        "talukas": [
          "Arakkonam",
          "Arcot",
          "Kalavai",
          "Nemili",
          "Sholinghur",
          "Walajah"
        ]
      },
      {
        "name": "Salem",
        "talukas": [
          "Attur",
          "Edappadi",
          "Gangavalli",
          "Kadaiyampatti",
          "Mettur",
          "Omalur",
          "Pethanaickenpalayam",
          "Salem",
          "Salem South",
          "Salem West",
          "Sankari",
          "Valapady",
          "Yercaud"
        ]
      },
      {
        "name": "Sivaganga",
        "talukas": [
          "Devakottai",
          "Ilayangudi",
          "Kalaiyarkovil",
          "Karaikudi",
          "Manamadurai",
          "Singampunari",
          "Sivaganga",
          "Thiruppuvanam",
          "Tirupathur"
        ]
      },
      {
        "name": "Tenkasi",
        "talukas": [
          "Alangulam",
          "Kadayanallur",
          "Sankarankovil",
          "Shenkottai",
          "Sivagiri",
          "Tenkasi",
          "Thiruvengadam",
          "Veerakeralamputhur"
        ]
      },
      {
        "name": "Thanjavur",
        "talukas": [
          "Budalur",
          "Kumbakonam",
          "Orathanadu",
          "Papanasam",
          "Pattukkottai",
          "Peravurani",
          "Thanjavur",
          "Thiruvaiyaru",
          "Thiruvidaimarudur"
        ]
      },
      {
        "name": "Theni",
        "talukas": [
          "Andipatti",
          "Bodinayakanur",
          "Periyakulam",
          "Theni",
          "Uthamapalayam"
        ]
      },
      {
        "name": "Thoothukudi",
        "talukas": [
          "Eral",
          "Ettayapuram",
          "Kayathar",
          "Kovilpatti",
          "Ottapidaram",
          "Sathankulam",
          "Srivaikuntam",
          "Thoothukudi",
          "Tiruchendur",
          "Vilathikulam"
        ]
      },
      {
        "name": "Tiruchirappalli",
        "talukas": [
          "Lalgudi",
          "Manachanallur",
          "Manapparai",
          "Marungapuri",
          "Musiri",
          "Srirangam",
          "Thottiyam",
          "Thuraiyur",
          "Tiruchirappalli East",
          "Tiruchirappalli West",
          "Tiruverumbur"
        ]
      },
      {
        "name": "Tirunelveli",
        "talukas": [
          "Ambasamudram",
          "Cheranmahadevi",
          "Manur",
          "Nanguneri",
          "Palayamkottai",
          "Radhapuram",
          "Thisayanvilai",
          "Tirunelveli"
        ]
      },
      {
        "name": "Tirupathur",
        "talukas": [
          "Ambur",
          "Natrampalli",
          "Tirupathur",
          "Vaniyambadi"
        ]
      },
      {
        "name": "Tiruppur",
        "talukas": [
          "Avinashi",
          "Dharapuram",
          "Kangeyam",
          "Madathukulam",
          "Palladam",
          "Tiruppur North",
          "Tiruppur South",
          "Udumalaipettai",
          "Uthukuli"
        ]
      },
      {
        "name": "Tiruvallur",
        "talukas": [
          "Avadi",
          "Gummidipoondi",
          "Pallipattu",
          "Ponneri",
          "Poonamallee",
          "R.K. Pet",
          "Tiruttani",
          "Tiruvallur",
          "Uthukottai"
        ]
      },
      {
        "name": "Tiruvannamalai",
        "talukas": [
          "Arani",
          "Chengam",
          "Chetpet",
          "Cheyyar",
          "Jamunamarathur",
          "Kalasapakkam",
          "Kilpennathur",
          "Polur",
          "Thandarampattu",
          "Tiruvannamalai",
          "Vandavasi",
          "Vembakkam"
        ]
      },
      {
        "name": "Tiruvarur",
        "talukas": [
          "Koothanallur",
          "Kudavasal",
          "Mannargudi",
          "Nannilam",
          "Needamangalam",
          "Thiruthuraipoondi",
          "Tiruvarur",
          "Valangaiman"
        ]
      },
      {
        "name": "Vellore",
        "talukas": [
          "Anaicut",
          "Gudiyatham",
          "K.V. Kuppam",
          "Katpadi",
          "Pernambut",
          "Vellore"
        ]
      },
      {
        "name": "Viluppuram",
        "talukas": [
          "Gingee",
          "Kandachipuram",
          "Marakkanam",
          "Melmalayanur",
          "Tindivanam",
          "Vanur",
          "Vikravandi",
          "Viluppuram"
        ]
      },
      {
        "name": "Virudhunagar",
        "talukas": [
          "Aruppukkottai",
          "Kariyapatti",
          "Rajapalayam",
          "Sattur",
          "Sivakasi",
          "Srivilliputhur",
          "Tiruchuli",
          "Vembakottai",
          "Virudhunagar",
          "Watrap"
        ]
      }
    ]
  },
  {
    "state": "Telangana",
    "districts": [
      {
        "name": "Adilabad",
        "talukas": [
          "Adilabad Rural",
          "Adilabad Urban",
          "Bazarhathnoor",
          "Bela",
          "Bhoraj",
          "Boath",
          "Gudihatnoor",
          "Ichoda",
          "Indervelly",
          "Jainad",
          "Mavala",
          "Narnoor",
          "Neradigonda",
          "Sirikonda",
          "Talamadugu",
          "Tamsi",
          "Utnoor"
        ]
      },
      {
        "name": "Bhadradri Kothagudem",
        "talukas": [
          "Allapalli",
          "Annapureddypally",
          "Aswapuram",
          "Aswaraopeta",
          "Bhadrachalam",
          "Burgampahad",
          "Chandrugonda",
          "Cherla",
          "Chunchupally",
          "Dammapeta",
          "Dummugudem",
          "Gundala",
          "Julurpad",
          "Karakagudem",
          "Kothagudem",
          "Laxmidevipally",
          "Manuguru",
          "Mulakalapally",
          "Palwancha",
          "Pinapaka",
          "Sujatanagar",
          "Tekulapally",
          "Yellandu"
        ]
      },
      {
        "name": "Hanumakonda",
        "talukas": [
          "Bheemadevarpally",
          "Dharmasagar",
          "Elkathurthy",
          "Hanamkonda",
          "Hasanparthy",
          "Inavolu",
          "Kamalapur",
          "Kazipet",
          "Narsampet",
          "Parkal",
          "Shayampet",
          "Velair",
          "Nadikuda",
          "Damera"
        ]
      },
      {
        "name": "Hyderabad",
        "talukas": [
          "Amberpet",
          "Ameerpet",
          "Asifnagar",
          "Bahadurpura",
          "Bandlaguda",
          "Charminar",
          "Golconda",
          "Himayathnagar",
          "Khairatabad",
          "Marredpally",
          "Musheerabad",
          "Nampally",
          "Saidabad",
          "Secunderabad",
          "Shaikpet",
          "Tirumalagiri"
        ]
      },
      {
        "name": "Jagtial",
        "talukas": [
          "Beerpur",
          "Buggaram",
          "Dharmapuri",
          "Gollapally",
          "Ibrahimpatnam",
          "Jagtial",
          "Jagtial Rural",
          "Kathlapur",
          "Kodimial",
          "Korutla",
          "Mallapur",
          "Mallial",
          "Medipally",
          "Metpally",
          "Pegadapally",
          "Raikal",
          "Sarangapur",
          "Velgatoor",
          "Endapally",
          "Bheemaram"
        ]
      },
      {
        "name": "Jangaon",
        "talukas": [
          "Bachannapeta",
          "Chilpur",
          "Devaruppula",
          "Ghanpur Station",
          "Jangaon",
          "Kodakandla",
          "Lingalaghanpur",
          "Narmetta",
          "Palakurthi",
          "Raghunathpalle",
          "Tarigoppula",
          "Zaffergadh"
        ]
      },
      {
        "name": "Jayashankar Bhupalpally",
        "talukas": [
          "Bhupalpally",
          "Chityal",
          "Ghanpur (Mulug)",
          "Kataram",
          "Kaleshwaram",
          "Mahadevpur",
          "Maha Mutharam",
          "Malharrao",
          "Mogullapally",
          "Palimela",
          "Regonda",
          "Tekumatla"
        ]
      },
      {
        "name": "Jogulamba Gadwal",
        "talukas": [
          "Alampur",
          "Dharoor",
          "Gadwal",
          "Ghattu",
          "Ieeja",
          "Itikyal",
          "Kaloor Timmanadoddi",
          "Maldakal",
          "Manopad",
          "Rajoli",
          "Undavelly",
          "Waddepally"
        ]
      },
      {
        "name": "Kamareddy",
        "talukas": [
          "Bhiknoor",
          "Birkur",
          "Bibipet",
          "Banswada",
          "Domakonda",
          "Dongli",
          "Gandhari",
          "Jukkal",
          "Kamareddy",
          "Lingampet",
          "Machareddy",
          "Madnoor",
          "Madanpally",
          "Nagarampet",
          "Nasrullabad",
          "Nizamsagar",
          "Pitlam",
          "Rajampet",
          "Sadashivanagar",
          "Tadwai",
          "Yeda Pally",
          "Pedda Kodapgal"
        ]
      },
      {
        "name": "Karimnagar",
        "talukas": [
          "Choppadandi",
          "Chigurumamidi",
          "Ellanthakunta",
          "Ganneruvaram",
          "Gangadhara",
          "Huzurabad",
          "Jammikunta",
          "Karimnagar",
          "Karimnagar Rural",
          "Kothapally",
          "Manakondur",
          "Ramadugu",
          "Saidapur",
          "Shankarapatnam",
          "Thimmapur",
          "Veenavanka"
        ]
      },
      {
        "name": "Khammam",
        "talukas": [
          "Bonakal",
          "Chinthakani",
          "Enkoor",
          "Kallur",
          "Kamepally",
          "Khammam Rural",
          "Khammam Urban",
          "Konijerla",
          "Kusumanchi",
          "Madhira",
          "Mudigonda",
          "Nelakondapally",
          "Penuballi",
          "Raghunadhapalem",
          "Sathupally",
          "Singareni",
          "Thallada",
          "Tirumalayapalem",
          "Vemsoor",
          "Yerrupalem",
          "Yerrupalem"
        ]
      },
      {
        "name": "Kumuram Bheem Asifabad",
        "talukas": [
          "Asifabad",
          "Bejjur",
          "Chintalamanepally",
          "Dahegaon",
          "Gouthampally",
          "Jainoor",
          "Kagaznagar",
          "Kerameri",
          "Kouthala",
          "Lingapur",
          "Penchikalpet",
          "Rebbena",
          "Sirpur (T)",
          "Sirpur (U)",
          "Tiryani",
          "Wankidi"
        ]
      },
      {
        "name": "Mahabubabad",
        "talukas": [
          "Bayyaram",
          "Chinnagudur",
          "Danthalapally",
          "Dornakal",
          "Garla",
          "Gangaram",
          "Gudur",
          "Kesamudram",
          "Kothaguda",
          "Kuravi",
          "Mahabubabad",
          "Maripeda",
          "Nellikudur",
          "Narsimhulapet",
          "Peddavangara",
          "Seerole"
        ]
      },
      {
        "name": "Mahabubnagar",
        "talukas": [
          "Addakal",
          "Balanagar",
          "Bhoothpur",
          "Chinnachintakunta",
          "Devarakadra",
          "Gandeed",
          "Hanwada",
          "Jadcherla",
          "Koilkonda",
          "Kowkuntla",
          "Mahabubnagar Rural",
          "Mahabubnagar Urban",
          "Midjil",
          "Moosapet",
          "Musalpally",
          "Nawabpet",
          "Rajapur"
        ]
      },
      {
        "name": "Mancherial",
        "talukas": [
          "Bellampally",
          "Bheemaram",
          "Bheemini",
          "Chennur",
          "Dandepally",
          "Hajipur",
          "Jaipur",
          "Jannaram",
          "Kannepally",
          "Kasipet",
          "Kotapally",
          "Luxettipet",
          "Mancherial",
          "Mandamarri",
          "Naspur",
          "Nennal",
          "Tandur",
          "Vemanpally"
        ]
      },
      {
        "name": "Medak",
        "talukas": [
          "Alladurg",
          "Chegunta",
          "Chilipched",
          "Havelighanpur",
          "Kankaradurg",
          "Kowdipalle",
          "Kulcharam",
          "Manoharabad",
          "Masaipet",
          "Medak",
          "Narsapur",
          "Nizampet",
          "Papannapet",
          "Ramayampet",
          "Regode",
          "Shankarampet (A)",
          "Shankarampet (R)",
          "Shivampet",
          "Tekmal",
          "Tupran",
          "Yeldurthy"
        ]
      },
      {
        "name": "Medchal-Malkajgiri",
        "talukas": [
          "Alwal",
          "Bachupally",
          "Balanagar",
          "Dundigal Gandimaisamma",
          "Ghatkesar",
          "Kapra",
          "Keesara",
          "Kukatpally",
          "Malkajgiri",
          "Medchal",
          "Medipally",
          "Muduchintalpally",
          "Peerzadiguda",
          "Quthbullapur",
          "Shamirpet"
        ]
      },
      {
        "name": "Mulugu",
        "talukas": [
          "Eturnagaram",
          "Govindaraopet",
          "Kannaigudem",
          "Mangapet",
          "Mulugu",
          "Pasra",
          "Tadvai",
          "Venkatapur",
          "Venkatapuram",
          "Wazeed"
        ]
      },
      {
        "name": "Nagarkurnool",
        "talukas": [
          "Achampet",
          "Amrabad",
          "Balmoor",
          "Bijinapally",
          "Charakonda",
          "Kalwakurthy",
          "Kollapur",
          "Lingal",
          "Nagarkurnool",
          "Padara",
          "Peddakothapally",
          "Pentlavelly",
          "Tadoor",
          "Telkapally",
          "Thimmajipet",
          "Uppununthala",
          "Urkonda",
          "Vangoor",
          "Veldanda"
        ]
      },
      {
        "name": "Nalgonda",
        "talukas": [
          "Adavidevulapally",
          "Anumula (Haliya)",
          "Chandampet",
          "Chandur",
          "Chinthapally",
          "Chityal",
          "Damaracherla",
          "Devarakonda",
          "Ghattuppal",
          "Gundlapally (Dindi)",
          "Gurrampode",
          "Kangal",
          "Kattangur",
          "Kethepally",
          "Kondamallepally",
          "Madugulapally",
          "Marriguda",
          "Miryalaguda",
          "Munugode",
          "Nakrekal",
          "Nalgonda",
          "Narketpally",
          "Neredugommu",
          "Nidamanoor",
          "Peddavoora",
          "Shali Gowraram",
          "Thipparthy",
          "Tirumalagiri Sagar",
          "Tripuraram",
          "Vemulapally",
          "Voligonda"
        ]
      },
      {
        "name": "Narayanpet",
        "talukas": [
          "Damargidda",
          "Dhanwada",
          "Gundumal",
          "Koilkonda",
          "Kosgi",
          "Krishna",
          "Maddur",
          "Maganoor",
          "Makthal",
          "Marikal",
          "Narayanpet",
          "Narva",
          "Utkoor"
        ]
      },
      {
        "name": "Nirmal",
        "talukas": [
          "Basar",
          "Bhainsa",
          "Dasturabad",
          "Dilawarpur",
          "Kaddam (Peddur)",
          "Khanapur",
          "Kubeer",
          "Kuntala",
          "Laxmanchanda",
          "Lokeswaram",
          "Mamda",
          "Mudhole",
          "Narsapur (G)",
          "Nirmal Rural",
          "Nirmal Urban",
          "Pembi",
          "Sarangapur",
          "Soan",
          "Tanur"
        ]
      },
      {
        "name": "Nizamabad",
        "talukas": [
          "Armoor",
          "Balkonda",
          "Bheemgal",
          "Bodhan",
          "Chandur",
          "Dharpally",
          "Dharna",
          "Dicpally",
          "Indalwai",
          "Jakranpally",
          "Kammarpally",
          "Kotgiri",
          "Makloor",
          "Mendon",
          "Mopal",
          "Mosra",
          "Mupkal",
          "Nandipet",
          "Navipet",
          "Nizamabad North",
          "Nizamabad Rural",
          "Nizamabad South",
          "Renjal",
          "Rudraur",
          "Sirikonda",
          "Varni",
          "Velpur",
          "Yedapally",
          "Yergatla"
        ]
      },
      {
        "name": "Peddapalli",
        "talukas": [
          "Anthergaon",
          "Dharmaram",
          "Eligaid",
          "Julapally",
          "Kamanpur",
          "Manthani",
          "Mutharam (Manthani)",
          "Odela",
          "Palakurthy",
          "Peddapalli",
          "Ramagundam",
          "Ramagiri",
          "Sulthanabad",
          "Tenugu"
        ]
      },
      {
        "name": "Rajanna Sircilla",
        "talukas": [
          "Boinpally",
          "Chandurthi",
          "Ellanthakunta",
          "Gambhiraopet",
          "Illanthakunta",
          "Konaraopet",
          "Mustabad",
          "Rudrangi",
          "Sircilla",
          "Thangallapally",
          "Veernapally",
          "Vemulawada",
          "Vemulawada Rural",
          "Yellareddypet"
        ]
      },
      {
        "name": "Ranga Reddy",
        "talukas": [
          "Abdullapurmet",
          "Amangal",
          "Balapur",
          "Chevella",
          "Farooqnagar",
          "Gandipet",
          "Hayathnagar",
          "Ibrahimpatnam",
          "Jillelguda",
          "Kadthal",
          "Kandukur",
          "Keshampet",
          "Kothur",
          "Madgul",
          "Maheshwaram",
          "Manchal",
          "Moinabad",
          "Nandigama",
          "Rajendranagar",
          "Saroornagar",
          "Serilingampally",
          "Shabad",
          "Shamshabad",
          "Shankarpally",
          "Talakondapalle",
          "Yacharam",
          "Chowderguda"
        ]
      },
      {
        "name": "Sangareddy",
        "talukas": [
          "Ameenpur",
          "Andole",
          "Chowtakur",
          "Gummadidala",
          "Hathnoora",
          "Jharasangam",
          "Jinnaram",
          "Kalher",
          "Kandi",
          "Kangti",
          "Kohir",
          "Kondapur",
          "Manoor",
          "Mogudampally",
          "Munipally",
          "Nagalgidda",
          "Narayankhed",
          "Nyalkal",
          "Patancheru",
          "Pulkal",
          "Raikode",
          "Ramachandrapuram",
          "Sadasivpet",
          "Sangareddy",
          "Sirgapoor",
          "Vattpally"
        ]
      },
      {
        "name": "Siddipet",
        "talukas": [
          "Bejjanki",
          "Cheriyal",
          "Chinnakodur",
          "Dhoolmitta",
          "Doultabad",
          "Gajwel",
          "Husnabad",
          "Jagdevpur",
          "Kondapak",
          "Koheda",
          "Komuravelli",
          "Markook",
          "Mirdoddi",
          "Mulug",
          "Nangnoor",
          "Narayanraopet",
          "Raipole",
          "Siddipet Rural",
          "Siddipet Urban",
          "Thoguta",
          "Wargal",
          "Akkannapet",
          "Maddur"
        ]
      },
      {
        "name": "Suryapet",
        "talukas": [
          "Ananthagiri",
          "Athmakur (S)",
          "Chilkur",
          "Chinthapalem",
          "Garidepally",
          "Huzurnagar",
          "Jaggayyapet",
          "Jajireddigudem",
          "Kodad",
          "Maddirala",
          "Mattampally",
          "Mellachervu",
          "Mothey",
          "Munagala",
          "Nadigudem",
          "Nagaram",
          "Neredcherla",
          "Nutankal",
          "Palakeedu",
          "Penpahad",
          "Suryapet",
          "Thirumalagiri",
          "Thungathurthi"
        ]
      },
      {
        "name": "Vikarabad",
        "talukas": [
          "Bantwaram",
          "Basheerabad",
          "Bomraspet",
          "Chowdapur",
          "Dharur",
          "Doma",
          "Doultabad",
          "Kodanagal",
          "Kotepally",
          "Kulkacherla",
          "Marpalle",
          "Mominpet",
          "Nawabpet",
          "Pargi",
          "Pudur",
          "Tandur",
          "Vikarabad",
          "Yalal"
        ]
      },
      {
        "name": "Wanaparthy",
        "talukas": [
          "Amarchinta",
          "Atmakur",
          "Chinnambavi",
          "Ghanpur",
          "Gopalpeta",
          "Kothakota",
          "Madanapur",
          "Pangal",
          "Pebbair",
          "Peddamandadi",
          "Revally",
          "Srirangapur",
          "Veepanagandla",
          "Wanaparthy"
        ]
      },
      {
        "name": "Warangal",
        "talukas": [
          "Chennaraopet",
          "Duggondi",
          "Geesugonda",
          "Khanapur",
          "Nallabelly",
          "Narsampet",
          "Nekkonda",
          "Parvathagiri",
          "Raiparthy",
          "Sangem",
          "Wardhannapet",
          "Warangal",
          "Khila Warangal"
        ]
      },
      {
        "name": "Yadadri Bhuvanagiri",
        "talukas": [
          "Alair",
          "Addagudur",
          "Atmakur (M)",
          "Bhongir",
          "Bibinagar",
          "Bommalaramaram",
          "Choutuppal",
          "Gundala",
          "Mothkur",
          "Narayanpur",
          "Pochampally",
          "Rajapet",
          "Ramannapet",
          "Turkapally",
          "Valigonda",
          "Yadagirigutta"
        ]
      }
    ]
  },
  {
    "state": "Tripura",
    "districts": [
      {
        "name": "Dhalai",
        "talukas": [
          "Ambassa",
          "Chawmanu",
          "Dumburnagar",
          "Durga Chowmuhani",
          "Gandatwisa",
          "Ganganagar",
          "Kamalpur",
          "Longtharai Valley",
          "Manu",
          "Salema"
        ]
      },
      {
        "name": "Gomati",
        "talukas": [
          "Amarpur",
          "Ampinagar",
          "Kakraban",
          "Karbook",
          "Killa",
          "Matabari",
          "Silachari",
          "Tepania",
          "Udaipur"
        ]
      },
      {
        "name": "Khowai",
        "talukas": [
          "Kalyanpur",
          "Khowai",
          "Mungiakami",
          "Padmabil",
          "Teliamura",
          "Tulashikhar"
        ]
      },
      {
        "name": "North Tripura",
        "talukas": [
          "Damcherra",
          "Dasda",
          "Dharmanagar",
          "Jampui Hills",
          "Kadamtala",
          "Kalacherra",
          "Kanchanpur",
          "Laljuri",
          "Panisagar",
          "Yuvarajnagar"
        ]
      },
      {
        "name": "Sepahijala",
        "talukas": [
          "Bishalgarh",
          "Boxanagar",
          "Charilam",
          "Golaghati",
          "Jampuijala",
          "Kathalia",
          "Mohanbhog",
          "Nalchar",
          "Sonamura"
        ]
      },
      {
        "name": "South Tripura",
        "talukas": [
          "Belonia",
          "Bharat Chandra Nagar",
          "Bokafa",
          "Hrishyamukh",
          "Jolaibari",
          "Poangbari",
          "Rajnagar",
          "Rupaichhari",
          "Sabroom",
          "Santirbazar",
          "Satchand"
        ]
      },
      {
        "name": "Unakoti",
        "talukas": [
          "Chandipur",
          "Gournagar",
          "Kailashahar",
          "Kumarghat",
          "Pecharthal"
        ]
      },
      {
        "name": "West Tripura",
        "talukas": [
          "Agartala",
          "Bamutia",
          "Belbari",
          "Dukli",
          "Hezamara",
          "Jirania",
          "Lefunga",
          "Mandwi",
          "Mohanpur",
          "Old Agartala"
        ]
      }
    ]
  },
  {
    "state": "Uttar Pradesh",
    "districts": [
      {
        "name": "Agra",
        "talukas": [
          "Agra",
          "Bah",
          "Etmadpur",
          "Fatehabad",
          "Kheragarh",
          "Kiraoli"
        ]
      },
      {
        "name": "Aligarh",
        "talukas": [
          "Atrauli",
          "Gabhana",
          "Iglas",
          "Khair",
          "Koil"
        ]
      },
      {
        "name": "Ambedkar Nagar",
        "talukas": [
          "Akbarpur",
          "Alapur",
          "Bhiti",
          "Jalalpur",
          "Tanda"
        ]
      },
      {
        "name": "Amethi",
        "talukas": [
          "Amethi",
          "Gauriganj",
          "Musafirkhana",
          "Tiloi"
        ]
      },
      {
        "name": "Amroha",
        "talukas": [
          "Amroha",
          "Dhanaura",
          "Hasanpur",
          "Naugawan Sadat"
        ]
      },
      {
        "name": "Auraiya",
        "talukas": [
          "Ajitmal",
          "Auraiya",
          "Bidhuna"
        ]
      },
      {
        "name": "Ayodhya",
        "talukas": [
          "Bikapur",
          "Milkipur",
          "Rudauli",
          "Sadar",
          "Sohawal"
        ]
      },
      {
        "name": "Azamgarh",
        "talukas": [
          "Azamgarh",
          "Burhanpur",
          "Lalganj",
          "Mehnagar",
          "Nizamabad",
          "Phoolpur",
          "Sagri"
        ]
      },
      {
        "name": "Baghpat",
        "talukas": [
          "Baghpat",
          "Baraut",
          "Khekra"
        ]
      },
      {
        "name": "Bahraich",
        "talukas": [
          "Bahraich",
          "Kaiserganj",
          "Mahasi",
          "Mihipurwa",
          "Nanpara",
          "Payagpur"
        ]
      },
      {
        "name": "Ballia",
        "talukas": [
          "Bairia",
          "Ballia",
          "Bansdih",
          "Belthara Road",
          "Rasra",
          "Sikanderpur"
        ]
      },
      {
        "name": "Balrampur",
        "talukas": [
          "Balrampur",
          "Tulsipur",
          "Utraula"
        ]
      },
      {
        "name": "Banda",
        "talukas": [
          "Atarra",
          "Baberu",
          "Banda",
          "Naraini",
          "Pailani"
        ]
      },
      {
        "name": "Barabanki",
        "talukas": [
          "Fatehpur",
          "Haidergarh",
          "Nawabganj",
          "Ramnagar",
          "Ram Sanehi Ghat",
          "Sirauli Ghauspur"
        ]
      },
      {
        "name": "Bareilly",
        "talukas": [
          "Aonla",
          "Baheri",
          "Bareilly",
          "Faridpur",
          "Meerganj",
          "Nawabganj"
        ]
      },
      {
        "name": "Basti",
        "talukas": [
          "Basti",
          "Bhanpur",
          "Harraiya",
          "Rudhauli"
        ]
      },
      {
        "name": "Bhadohi",
        "talukas": [
          "Aurai",
          "Bhadohi",
          "Gyanpur"
        ]
      },
      {
        "name": "Bijnor",
        "talukas": [
          "Bijnor",
          "Chandpur",
          "Dhampur",
          "Nagina",
          "Najibabad"
        ]
      },
      {
        "name": "Budaun",
        "talukas": [
          "Bilsi",
          "Bisauli",
          "Budaun",
          "Dataganj",
          "Sahaswan"
        ]
      },
      {
        "name": "Bulandshahr",
        "talukas": [
          "Anupshahr",
          "Bulandshahr",
          "Debai",
          "Khurja",
          "Shikarpur",
          "Siana",
          "Sikandrabad"
        ]
      },
      {
        "name": "Chandauli",
        "talukas": [
          "Chakia",
          "Chandauli",
          "Naugarh",
          "Sakaldiha"
        ]
      },
      {
        "name": "Chitrakoot",
        "talukas": [
          "Karwi",
          "Manikpur",
          "Mau",
          "Rajapur"
        ]
      },
      {
        "name": "Deoria",
        "talukas": [
          "Barhaj",
          "Bhatpar Rani",
          "Deoria",
          "Rudrapur",
          "Salempur"
        ]
      },
      {
        "name": "Etah",
        "talukas": [
          "Aliganj",
          "Etah",
          "Jalesar"
        ]
      },
      {
        "name": "Etawah",
        "talukas": [
          "Bharthana",
          "Chakarnagar",
          "Etawah",
          "Jaswantnagar",
          "Saifai"
        ]
      },
      {
        "name": "Farrukhabad",
        "talukas": [
          "Amritpur",
          "Farrukhabad",
          "Kaimganj"
        ]
      },
      {
        "name": "Fatehpur",
        "talukas": [
          "Bindki",
          "Fatehpur",
          "Khaga"
        ]
      },
      {
        "name": "Firozabad",
        "talukas": [
          "Firozabad",
          "Jasrana",
          "Shikohabad",
          "Sirsaganj",
          "Tundla"
        ]
      },
      {
        "name": "Gautam Buddha Nagar",
        "talukas": [
          "Dadri",
          "Jewar",
          "Noida"
        ]
      },
      {
        "name": "Ghaziabad",
        "talukas": [
          "Ghaziabad",
          "Loni",
          "Modinagar"
        ]
      },
      {
        "name": "Ghazipur",
        "talukas": [
          "Ghazipur",
          "Jakhanian",
          "Kasimabad",
          "Mohammadabad",
          "Saidpur",
          "Sevrai",
          "Zamania"
        ]
      },
      {
        "name": "Gonda",
        "talukas": [
          "Colonelganj",
          "Gonda",
          "Mankapur",
          "Tarabganj"
        ]
      },
      {
        "name": "Gorakhpur",
        "talukas": [
          "Bansgaon",
          "Campierganj",
          "Chauri Chaura",
          "Gola",
          "Gorakhpur",
          "Khajni",
          "Sahjanwa"
        ]
      },
      {
        "name": "Hamirpur",
        "talukas": [
          "Hamirpur",
          "Maudaha",
          "Rath",
          "Sarila"
        ]
      },
      {
        "name": "Hapur",
        "talukas": [
          "Dhaulana",
          "Garhmukteshwar",
          "Hapur"
        ]
      },
      {
        "name": "Hardoi",
        "talukas": [
          "Bilgram",
          "Hardoi",
          "Sandila",
          "Sawayazpur",
          "Shahabad"
        ]
      },
      {
        "name": "Hathras",
        "talukas": [
          "Hathras",
          "Sadabad",
          "Sasni",
          "Sikandra Rao"
        ]
      },
      {
        "name": "Jalaun",
        "talukas": [
          "Jalaun",
          "Kalpi",
          "Konch",
          "Madhogarh",
          "Orai"
        ]
      },
      {
        "name": "Jaunpur",
        "talukas": [
          "Badlapur",
          "Jaunpur",
          "Kerakat",
          "Machhlishahr",
          "Madiyahon",
          "Shahganj"
        ]
      },
      {
        "name": "Jhansi",
        "talukas": [
          "Garautha",
          "Jhansi",
          "Mauranipur",
          "Moth",
          "Tahrauli"
        ]
      },
      {
        "name": "Kannauj",
        "talukas": [
          "Chhibramau",
          "Kannauj",
          "Tirwa"
        ]
      },
      {
        "name": "Kanpur Dehat",
        "talukas": [
          "Akbarpur",
          "Bhognipur",
          "Derapur",
          "Maitha",
          "Rasulabad",
          "Sikandra"
        ]
      },
      {
        "name": "Kanpur Nagar",
        "talukas": [
          "Bilhaur",
          "Ghatampur",
          "Kanpur Sadar",
          "Narwal"
        ]
      },
      {
        "name": "Kasganj",
        "talukas": [
          "Kasganj",
          "Patiyali",
          "Sahawar"
        ]
      },
      {
        "name": "Kaushambi",
        "talukas": [
          "Chail",
          "Manjhanpur",
          "Sirathu"
        ]
      },
      {
        "name": "Kheri",
        "talukas": [
          "Dhaurahara",
          "Gola Gokaran Nath",
          "Kheri",
          "Mitauli",
          "Mohammadi",
          "Nighasan",
          "Palia"
        ]
      },
      {
        "name": "Kushinagar",
        "talukas": [
          "Hata",
          "Kasya",
          "Khadda",
          "Padrauna",
          "Tamkuhi Raj"
        ]
      },
      {
        "name": "Lalitpur",
        "talukas": [
          "Lalitpur",
          "Madawara",
          "Mahroni",
          "Pali",
          "Talbehat"
        ]
      },
      {
        "name": "Lucknow",
        "talukas": [
          "Bakshi Ka Talab",
          "Lucknow",
          "Malihabad",
          "Mohanlalganj",
          "Sarojini Nagar"
        ]
      },
      {
        "name": "Maharajganj",
        "talukas": [
          "Farenda",
          "Maharajganj",
          "Nautanwa",
          "Nichlaul"
        ]
      },
      {
        "name": "Mahoba",
        "talukas": [
          "Charkhari",
          "Kulpahar",
          "Mahoba"
        ]
      },
      {
        "name": "Mainpuri",
        "talukas": [
          "Bhongaon",
          "Karhal",
          "Kishni",
          "Kuraoli",
          "Mainpuri"
        ]
      },
      {
        "name": "Mathura",
        "talukas": [
          "Chhata",
          "Goverdhan",
          "Mahavan",
          "Mant",
          "Mathura"
        ]
      },
      {
        "name": "Mau",
        "talukas": [
          "Ghosi",
          "Madhuban",
          "Mau",
          "Muhammadabad Gohna"
        ]
      },
      {
        "name": "Meerut",
        "talukas": [
          "Mawana",
          "Meerut",
          "Sardhana"
        ]
      },
      {
        "name": "Mirzapur",
        "talukas": [
          "Chunar",
          "Lalganj",
          "Madihan",
          "Mirzapur"
        ]
      },
      {
        "name": "Moradabad",
        "talukas": [
          "Bilari",
          "Kanth",
          "Moradabad",
          "Thakurdwara"
        ]
      },
      {
        "name": "Muzaffarnagar",
        "talukas": [
          "Budhana",
          "Jansath",
          "Khatauli",
          "Muzaffarnagar"
        ]
      },
      {
        "name": "Pilibhit",
        "talukas": [
          "Amariya",
          "Bisalpur",
          "Kalinagar",
          "Pilibhit",
          "Puranpur"
        ]
      },
      {
        "name": "Pratapgarh",
        "talukas": [
          "Kunda",
          "Lalganj",
          "Patti",
          "Pratapgarh",
          "Raniganj"
        ]
      },
      {
        "name": "Prayagraj",
        "talukas": [
          "Bara",
          "Handia",
          "Karchhana",
          "Koraon",
          "Meja",
          "Phulpur",
          "Prayagraj Sadar",
          "Soraon"
        ]
      },
      {
        "name": "Raebareli",
        "talukas": [
          "Dalmau",
          "Lalganj",
          "Maharajganj",
          "Raebareli",
          "Salon",
          "Unchahar"
        ]
      },
      {
        "name": "Rampur",
        "talukas": [
          "Bilaspur",
          "Milak",
          "Rampur",
          "Shahabad",
          "Swar",
          "Tanda"
        ]
      },
      {
        "name": "Saharanpur",
        "talukas": [
          "Behat",
          "Deoband",
          "Gangoh",
          "Nakur",
          "Rampur Maniharan",
          "Saharanpur"
        ]
      },
      {
        "name": "Sambhal",
        "talukas": [
          "Chandausi",
          "Gunnaur",
          "Sambhal"
        ]
      },
      {
        "name": "Sant Kabir Nagar",
        "talukas": [
          "Dhanghata",
          "Khalilabad",
          "Mehdawal"
        ]
      },
      {
        "name": "Shahjahanpur",
        "talukas": [
          "Jalalabad",
          "Kalan",
          "Puwayan",
          "Shahjahanpur",
          "Tilhar"
        ]
      },
      {
        "name": "Shamli",
        "talukas": [
          "Kairana",
          "Shamli",
          "Unn"
        ]
      },
      {
        "name": "Shravasti",
        "talukas": [
          "Bhinga",
          "Ikauna",
          "Payagpur"
        ]
      },
      {
        "name": "Siddharthnagar",
        "talukas": [
          "Bansi",
          "Domariyaganj",
          "Itwa",
          "Naugarh",
          "Shohratgarh"
        ]
      },
      {
        "name": "Sitapur",
        "talukas": [
          "Biswan",
          "Laharpur",
          "Mahmudabad",
          "Misrikh",
          "Sidhauli",
          "Sitapur"
        ]
      },
      {
        "name": "Sonbhadra",
        "talukas": [
          "Dudhi",
          "Ghorawal",
          "Obra",
          "Robertsganj"
        ]
      },
      {
        "name": "Sultanpur",
        "talukas": [
          "Baldirai",
          "Jaisinghpur",
          "Kadipur",
          "Lambhua",
          "Sultanpur"
        ]
      },
      {
        "name": "Unnao",
        "talukas": [
          "Bighapur",
          "Hasanganj",
          "Purwa",
          "Safipur",
          "Unnao"
        ]
      },
      {
        "name": "Varanasi",
        "talukas": [
          "Pindra",
          "Rajatalab",
          "Varanasi"
        ]
      }
    ]
  },
  {
    "state": "Uttarakhand",
    "districts": [
      {
        "name": "Almora",
        "talukas": [
          "Almora",
          "Bhanoli",
          "Bhikiyasain",
          "Chaukhutiya",
          "Dwarahat",
          "Jainti",
          "Lamgara",
          "Ranikhet",
          "Someshwar",
          "Sult",
          "Syaldeh"
        ]
      },
      {
        "name": "Bageshwar",
        "talukas": [
          "Bageshwar",
          "Dugnakuri",
          "Garur",
          "Kanda",
          "Kapkot",
          "Shama"
        ]
      },
      {
        "name": "Chamoli",
        "talukas": [
          "Chamoli",
          "Dasholi",
          "Dewal",
          "Gairsain",
          "Ghat",
          "Joshimath",
          "Karnaprayag",
          "Nandaprayag",
          "Pokhari",
          "Tharali"
        ]
      },
      {
        "name": "Champawat",
        "talukas": [
          "Barakot",
          "Champawat",
          "Lohaghat",
          "Pati",
          "Purnagiri"
        ]
      },
      {
        "name": "Dehradun",
        "talukas": [
          "Chakrata",
          "Dehradun",
          "Doiwala",
          "Kalsi",
          "Rishikesh",
          "Tyuni",
          "Vikasnagar"
        ]
      },
      {
        "name": "Haridwar",
        "talukas": [
          "Bhagwanpur",
          "Haridwar",
          "Laksar",
          "Roorkee"
        ]
      },
      {
        "name": "Nainital",
        "talukas": [
          "Betalghat",
          "Dhari",
          "Haldwani",
          "Kaladhungi",
          "Kosyakutoli",
          "Lalkuan",
          "Nainital",
          "Okhalkanda",
          "Ramnagar"
        ]
      },
      {
        "name": "Pauri Garhwal",
        "talukas": [
          "Birokhal",
          "Chakisain",
          "Chaubattakhal",
          "Dhumakot",
          "Kotdwar",
          "Lansdowne",
          "Pauri",
          "Rikhnikhal",
          "Satpuli",
          "Srinagar",
          "Thalisain",
          "Yamkeshwar"
        ]
      },
      {
        "name": "Pithoragarh",
        "talukas": [
          "Bangapani",
          "Berinag",
          "Dewalthal",
          "Dharchula",
          "Didihat",
          "Gangolihat",
          "Kanalichhina",
          "Munsyari",
          "Pithoragarh",
          "Thal"
        ]
      },
      {
        "name": "Rudraprayag",
        "talukas": [
          "Basukedar",
          "Jakholi",
          "Rudraprayag",
          "Ukhimath"
        ]
      },
      {
        "name": "Tehri Garhwal",
        "talukas": [
          "Devprayag",
          "Dhanaulti",
          "Gaja",
          "Ghansali",
          "Jakhnidhar",
          "Kandi Saur",
          "Nainbagh",
          "Narendra Nagar",
          "Pawki Devi",
          "Pratapnagar",
          "Tehri"
        ]
      },
      {
        "name": "Udham Singh Nagar",
        "talukas": [
          "Bajpur",
          "Gadarpur",
          "Jaspur",
          "Kashipur",
          "Khatima",
          "Kichha",
          "Mahuakheraganj",
          "Rudrapur",
          "Sitarganj"
        ]
      },
      {
        "name": "Uttarkashi",
        "talukas": [
          "Barkot",
          "Bhatwari",
          "Chinyalisaur",
          "Dunda",
          "Joshiyara",
          "Mori",
          "Purola"
        ]
      }
    ]
  },
  {
    "state": "West Bengal",
    "districts": [
      {
        "name": "Alipurduar",
        "talukas": [
          "Alipurduar I",
          "Alipurduar II",
          "Falakata",
          "Kalchini",
          "Kumargram",
          "Madarihat-Birpara"
        ]
      },
      {
        "name": "Bankura",
        "talukas": [
          "Bankura I",
          "Bankura II",
          "Barjora",
          "Bishnupur",
          "Chhatna",
          "Gangajalghati",
          "Hirbandh",
          "Indas",
          "Indpur",
          "Jaypur",
          "Khatra",
          "Kotulpur",
          "Mejhia",
          "Onda",
          "Patrasayer",
          "Raipur",
          "Ranibandh",
          "Saltora",
          "Sarenga",
          "Simlapal",
          "Sonamukhi",
          "Taldangra"
        ]
      },
      {
        "name": "Birbhum",
        "talukas": [
          "Bolpur Sriniketan",
          "Dubrajpur",
          "Illambazar",
          "Khoyrasol",
          "Labpur",
          "Mayureswar I",
          "Mayureswar II",
          "Mohammad Bazar",
          "Murarai I",
          "Murarai II",
          "Nalhati I",
          "Nalhati II",
          "Nanoor",
          "Rajnagar",
          "Rampurhat I",
          "Rampurhat II",
          "Sainthia",
          "Suri I",
          "Suri II"
        ]
      },
      {
        "name": "Cooch Behar",
        "talukas": [
          "Cooch Behar I",
          "Cooch Behar II",
          "Dinhata I",
          "Dinhata II",
          "Dinhata III",
          "Haldibari",
          "Mathabhanga I",
          "Mathabhanga II",
          "Mekhliganj",
          "Sitai",
          "Sitalkuchi",
          "Tufanganj I",
          "Tufanganj II"
        ]
      },
      {
        "name": "Dakshin Dinajpur",
        "talukas": [
          "Balurghat",
          "Bansihari",
          "Gangarampur",
          "Harirampur",
          "Hili",
          "Kumarganj",
          "Kushmandi",
          "Tapan"
        ]
      },
      {
        "name": "Darjeeling",
        "talukas": [
          "Darjeeling-Pulbazar",
          "Jorebunglow Sukhiapokhri",
          "Kharibari",
          "Kurseong",
          "Matigara",
          "Mirik",
          "Naxalbari",
          "Phansidewa",
          "Rangli Rangliot"
        ]
      },
      {
        "name": "Hooghly",
        "talukas": [
          "Arambagh",
          "Balagarh",
          "Chanditala I",
          "Chanditala II",
          "Chinsurah-Mogra",
          "Dhaniakhali",
          "Goghat I",
          "Goghat II",
          "Haripal",
          "Jangipara",
          "Khanakul I",
          "Khanakul II",
          "Pandua",
          "Polba Dadpur",
          "Pursurah",
          "Singur",
          "Sreerampur-Uttarpara",
          "Tarakeswar"
        ]
      },
      {
        "name": "Howrah",
        "talukas": [
          "Amta I",
          "Amta II",
          "Bagnan I",
          "Bagnan II",
          "Bally Jagachha",
          "Domjur",
          "Jagatballavpur",
          "Panchla",
          "Sankrail",
          "Shyampur I",
          "Shyampur II",
          "Udaynarayanpur",
          "Uluberia I",
          "Uluberia II"
        ]
      },
      {
        "name": "Jalpaiguri",
        "talukas": [
          "Banarhat",
          "Dhupguri",
          "Jalpaiguri",
          "Kranti",
          "Mal",
          "Matiali",
          "Maynaguri",
          "Nagrakata",
          "Rajganj"
        ]
      },
      {
        "name": "Jhargram",
        "talukas": [
          "Binpur I",
          "Binpur II",
          "Gopiballavpur I",
          "Gopiballavpur II",
          "Jamboni",
          "Jhargram",
          "Nayagram",
          "Sankrail"
        ]
      },
      {
        "name": "Kalimpong",
        "talukas": [
          "Gorubathan",
          "Kalimpong I",
          "Kalimpong II",
          "Lava",
          "Pedong"
        ]
      },
      {
        "name": "Kolkata",
        "talukas": [
          "Kolkata Municipal Corporation"
        ]
      },
      {
        "name": "Malda",
        "talukas": [
          "Bamangola",
          "Chanchal I",
          "Chanchal II",
          "English Bazar",
          "Gazole",
          "Habibpur",
          "Harischandrapur I",
          "Harischandrapur II",
          "Kaliachak I",
          "Kaliachak II",
          "Kaliachak III",
          "Manikchak",
          "Old Malda",
          "Ratua I",
          "Ratua II"
        ]
      },
      {
        "name": "Murshidabad",
        "talukas": [
          "Beldanga I",
          "Beldanga II",
          "Berhampore",
          "Bhagawangola I",
          "Bhagawangola II",
          "Bharatpur I",
          "Bharatpur II",
          "Burwan",
          "Domkal",
          "Farakka",
          "Hariharpara",
          "Jalangi",
          "Kandi",
          "Khargram",
          "Lalgola",
          "Murshidabad-Jiaganj",
          "Nabagram",
          "Naoda",
          "Raghunathganj I",
          "Raghunathganj II",
          "Raninagar I",
          "Raninagar II",
          "Sagardighi",
          "Samserganj",
          "Suti I",
          "Suti II"
        ]
      },
      {
        "name": "Nadia",
        "talukas": [
          "Chakdaha",
          "Chapra",
          "Hanskhali",
          "Haringhata",
          "Kaliganj",
          "Kalyani",
          "Karimpur I",
          "Karimpur II",
          "Krishnaganj",
          "Krishnanagar I",
          "Krishnanagar II",
          "Nabadwip",
          "Nakashipara",
          "Ranaghat I",
          "Ranaghat II",
          "Santipur",
          "Tehatta I",
          "Tehatta II"
        ]
      },
      {
        "name": "North 24 Parganas",
        "talukas": [
          "Amdanga",
          "Baduria",
          "Bagdah",
          "Barasat I",
          "Barasat II",
          "Barrackpore I",
          "Barrackpore II",
          "Basirhat I",
          "Basirhat II",
          "Bongaon",
          "Deganga",
          "Gaighata",
          "Habra I",
          "Habra II",
          "Haroa",
          "Hasnabad",
          "Hingalganj",
          "Minakhan",
          "Rajarhat",
          "Sandeshkhali I",
          "Sandeshkhali II",
          "Swarupnagar"
        ]
      },
      {
        "name": "Paschim Bardhaman",
        "talukas": [
          "Andal",
          "Barabani",
          "Durgapur-Faridpur",
          "Jamuria",
          "Kanksa",
          "Pandabeswar",
          "Raniganj",
          "Salanpur"
        ]
      },
      {
        "name": "Paschim Medinipur",
        "talukas": [
          "Chandrakona I",
          "Chandrakona II",
          "Dantan I",
          "Dantan II",
          "Daspur I",
          "Daspur II",
          "Debra",
          "Garhbeta I",
          "Garhbeta II",
          "Garhbeta III",
          "Ghatal",
          "Keshiary",
          "Keshpur",
          "Kharagpur I",
          "Kharagpur II",
          "Midnapore Sadar",
          "Mohanpur",
          "Narayangarh",
          "Pingla",
          "Sabang",
          "Salboni"
        ]
      },
      {
        "name": "Purba Bardhaman",
        "talukas": [
          "Ausgram I",
          "Ausgram II",
          "Bardhaman I",
          "Bardhaman II",
          "Bhatar",
          "Galsi I",
          "Galsi II",
          "Jamalpur",
          "Kalna I",
          "Kalna II",
          "Katwa I",
          "Katwa II",
          "Ketugram I",
          "Ketugram II",
          "Khandaghosh",
          "Manteswar",
          "Memari I",
          "Memari II",
          "Mongalkote",
          "Purbasthali I",
          "Purbasthali II",
          "Raina I",
          "Raina II"
        ]
      },
      {
        "name": "Purba Medinipur",
        "talukas": [
          "Bhagabanpur I",
          "Bhagabanpur II",
          "Chandipur",
          "Contai I",
          "Contai III",
          "Deshapran",
          "Egra I",
          "Egra II",
          "Haldia",
          "Khejuri I",
          "Khejuri II",
          "Kolaghat",
          "Mahisadal",
          "Moyna",
          "Nandakumar",
          "Nandigram I",
          "Nandigram II",
          "Panskura",
          "Patashpur I",
          "Patashpur II",
          "Ramnagar I",
          "Ramnagar II",
          "Sahid Matangini",
          "Sutahata",
          "Tamluk"
        ]
      },
      {
        "name": "Purulia",
        "talukas": [
          "Arsha",
          "Baghmundi",
          "Balarampur",
          "Barabazar",
          "Bundwan",
          "Hura",
          "Jaipur",
          "Jhalda I",
          "Jhalda II",
          "Kashipur",
          "Manbazar I",
          "Manbazar II",
          "Neturia",
          "Para",
          "Puncha",
          "Purulia I",
          "Purulia II",
          "Raghunathpur I",
          "Raghunathpur II",
          "Santuri"
        ]
      },
      {
        "name": "South 24 Parganas",
        "talukas": [
          "Baruipur",
          "Basanti",
          "Bhangar I",
          "Bhangar II",
          "Bishnupur I",
          "Bishnupur II",
          "Budge Budge I",
          "Budge Budge II",
          "Canning I",
          "Canning II",
          "Diamond Harbour I",
          "Diamond Harbour II",
          "Falta",
          "Gosaba",
          "Jaynagar I",
          "Jaynagar II",
          "Kakdwip",
          "Kulpi",
          "Kultali",
          "Magrahat I",
          "Magrahat II",
          "Mandirbazar",
          "Mathurapur I",
          "Mathurapur II",
          "Namkhana",
          "Patharpratima",
          "Sagar",
          "Sonarpur",
          "Thakurpukur Maheshtala"
        ]
      },
      {
        "name": "Uttar Dinajpur",
        "talukas": [
          "Chopra",
          "Goalpokhar I",
          "Goalpokhar II",
          "Hemtabad",
          "Islampur",
          "Itahar",
          "Kaliaganj",
          "Karandighi",
          "Raiganj"
        ]
      }
    ]
  },
  {
    "state": "Andaman and Nicobar Islands",
    "districts": [
      {
        "name": "Nicobar",
        "talukas": [
          "Car Nicobar",
          "Great Nicobar",
          "Nancowry"
        ]
      },
      {
        "name": "North and Middle Andaman",
        "talukas": [
          "Diglipur",
          "Mayabunder",
          "Rangat"
        ]
      },
      {
        "name": "South Andaman",
        "talukas": [
          "Ferrargunj",
          "Little Andaman",
          "Port Blair"
        ]
      }
    ]
  },
  {
    "state": "Chandigarh",
    "districts": [
      {
        "name": "Chandigarh",
        "talukas": [
          "Chandigarh Central",
          "Chandigarh East",
          "Chandigarh South"
        ]
      }
    ]
  },
  {
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "districts": [
      {
        "name": "Dadra and Nagar Haveli",
        "talukas": [
          "Dadra and Nagar Haveli"
        ]
      },
      {
        "name": "Daman",
        "talukas": [
          "Daman"
        ]
      },
      {
        "name": "Diu",
        "talukas": [
          "Diu"
        ]
      }
    ]
  },
  {
    "state": "Delhi (NCT)",
    "districts": [
      {
        "name": "Central Delhi",
        "talukas": [
          "Civil Lines",
          "Karol Bagh",
          "Kotwali"
        ]
      },
      {
        "name": "East Delhi",
        "talukas": [
          "Gandhi Nagar",
          "Mayur Vihar",
          "Preet Vihar"
        ]
      },
      {
        "name": "New Delhi",
        "talukas": [
          "Chanakyapuri",
          "Delhi Cantonment",
          "Vasant Vihar"
        ]
      },
      {
        "name": "North Delhi",
        "talukas": [
          "Alipur",
          "Model Town",
          "Narela"
        ]
      },
      {
        "name": "North East Delhi",
        "talukas": [
          "Karawal Nagar",
          "Seelampur",
          "Yamuna Vihar"
        ]
      },
      {
        "name": "North West Delhi",
        "talukas": [
          "Kanjhawala",
          "Rohini",
          "Saraswati Vihar"
        ]
      },
      {
        "name": "Shahdara",
        "talukas": [
          "Seemapuri",
          "Shahdara",
          "Vivek Vihar"
        ]
      },
      {
        "name": "South Delhi",
        "talukas": [
          "Hauz Khas",
          "Mehrauli",
          "Saket"
        ]
      },
      {
        "name": "South East Delhi",
        "talukas": [
          "Defence Colony",
          "Kalkaji",
          "Sarita Vihar"
        ]
      },
      {
        "name": "South West Delhi",
        "talukas": [
          "Dwarka",
          "Kapashera",
          "Najafgarh"
        ]
      },
      {
        "name": "West Delhi",
        "talukas": [
          "Patel Nagar",
          "Punjabi Bagh",
          "Rajouri Garden"
        ]
      }
    ]
  },
  {
    "state": "Jammu and Kashmir",
    "districts": [
      {
        "name": "Anantnag",
        "talukas": [
          "Anantnag",
          "Anantnag East",
          "Bijbehara",
          "Dooru",
          "Kokernag",
          "Larnoo",
          "Pahalgam",
          "Qazigund",
          "Shahabad",
          "Shangus",
          "Srigufwara"
        ]
      },
      {
        "name": "Bandipora",
        "talukas": [
          "Ajas",
          "Aloosa",
          "Bandipora",
          "Gurez",
          "Hajin",
          "Sumbal",
          "Tulail"
        ]
      },
      {
        "name": "Baramulla",
        "talukas": [
          "Baramulla",
          "Boniyar",
          "Dangerpora",
          "Kawarhama",
          "Khoie",
          "Kreeri",
          "Kunzer",
          "Narvaw",
          "Pattan",
          "Rafiabad",
          "Singhpora",
          "Sopore",
          "Tangmarg",
          "Uri",
          "Wagoora"
        ]
      },
      {
        "name": "Budgam",
        "talukas": [
          "B.K. Pora",
          "Beerwah",
          "Budgam",
          "Chadoora",
          "Charar-i-Sharief",
          "Khansahib",
          "Magam",
          "Narbal"
        ]
      },
      {
        "name": "Doda",
        "talukas": [
          "Assar",
          "Bhaderwah",
          "Bhalla",
          "Bhalessa (Gandoh)",
          "Chilli Pingal",
          "Chiralla",
          "Doda",
          "Gundna",
          "Kahara",
          "Kashtigarh",
          "Marmat",
          "Mohalla",
          "Phagsoo",
          "Thathri"
        ]
      },
      {
        "name": "Ganderbal",
        "talukas": [
          "Ganderbal",
          "Gund",
          "Kangan",
          "Lar",
          "Tullamulla",
          "Wakura"
        ]
      },
      {
        "name": "Jammu",
        "talukas": [
          "Akhnoor",
          "Bhalwal",
          "Bishnah",
          "Chowki Choura",
          "Dansal",
          "Jammu",
          "Jammu South",
          "Jammu West",
          "Jourian",
          "Khour",
          "Maira Mandrian",
          "Mandal",
          "Marh",
          "Nagrota",
          "Pargwal",
          "R.S. Pura",
          "Suchetgarh"
        ]
      },
      {
        "name": "Kathua",
        "talukas": [
          "Bani",
          "Basohli",
          "Billawar",
          "Dinga Amb",
          "Hiranagar",
          "Kathua",
          "Mahanpur",
          "Marheen",
          "Nagri Parole",
          "Ramkot"
        ]
      },
      {
        "name": "Kishtwar",
        "talukas": [
          "Bounjwah",
          "Chatroo",
          "Dachhan",
          "Drabshalla",
          "Kishtwar",
          "Marwah",
          "Mughal Maidan",
          "Nagseni",
          "Paddar",
          "Warwan"
        ]
      },
      {
        "name": "Kulgam",
        "talukas": [
          "Damhal Hanji Pora",
          "Devsar",
          "Frisal",
          "Kulgam",
          "Pahloo",
          "Qaimoh",
          "Yaripora"
        ]
      },
      {
        "name": "Kupwara",
        "talukas": [
          "Drugmulla",
          "Handwara",
          "Karnah",
          "Keran",
          "Kralpora",
          "Kupwara",
          "Lalpora",
          "Langate",
          "Machil",
          "Qalamabad",
          "Ramhal",
          "Sogam",
          "Trehgam",
          "Zachaldara"
        ]
      },
      {
        "name": "Poonch",
        "talukas": [
          "Balakote",
          "Haveli",
          "Mandi",
          "Mankote",
          "Mendhar",
          "Surankote"
        ]
      },
      {
        "name": "Pulwama",
        "talukas": [
          "Aripal",
          "Awantipora",
          "Kakapora",
          "Pampore",
          "Pulwama",
          "Rajpora",
          "Shahoora",
          "Tral"
        ]
      },
      {
        "name": "Rajouri",
        "talukas": [
          "Beri Pattan",
          "Darhal",
          "Kalakote",
          "Khawas",
          "Kotranka",
          "Manjakote",
          "Nowshera",
          "Qila Darhal",
          "Rajouri",
          "Siot",
          "Sunderbani",
          "Teryath",
          "Thanamandi"
        ]
      },
      {
        "name": "Ramban",
        "talukas": [
          "Banihal",
          "Batote",
          "Gool",
          "Pogal Paristan",
          "Rajgarh",
          "Ramban",
          "Ramsoo"
        ]
      },
      {
        "name": "Reasi",
        "talukas": [
          "Arnas",
          "Bhomag",
          "Chassana",
          "Jij Bagli",
          "Katra",
          "Mahore",
          "Pouni",
          "Reasi",
          "Thakrakote"
        ]
      },
      {
        "name": "Samba",
        "talukas": [
          "Bari Brahmana",
          "Ghagwal",
          "Rajpura",
          "Ramgarh",
          "Samba",
          "Vijaypur"
        ]
      },
      {
        "name": "Shopian",
        "talukas": [
          "Barbugh",
          "Chitragam",
          "Hermain",
          "Keller",
          "Shopian",
          "Zainapora"
        ]
      },
      {
        "name": "Srinagar",
        "talukas": [
          "Central Shalteng",
          "Chanapora",
          "Eidgah",
          "Khanyar",
          "Pantha Chowk",
          "Srinagar North",
          "Srinagar South"
        ]
      },
      {
        "name": "Udhampur",
        "talukas": [
          "Basantgarh",
          "Chenani",
          "Dudu",
          "Latti",
          "Majalta",
          "Moungri",
          "Panchari",
          "Ramnagar",
          "Udhampur"
        ]
      }
    ]
  },
  {
    "state": "Ladakh",
    "districts": [
      {
        "name": "Kargil",
        "talukas": [
          "Drass",
          "Kargil",
          "Sankoo",
          "Shakar Chiktan",
          "Shargole",
          "Taisuru",
          "Zanskar"
        ]
      },
      {
        "name": "Leh",
        "talukas": [
          "Diskit",
          "Durbuk",
          "Khaltsi",
          "Kharu",
          "Leh",
          "Nyoma",
          "Saspol",
          "Sumoor"
        ]
      }
    ]
  },
  {
    "state": "Lakshadweep",
    "districts": [
      {
        "name": "Lakshadweep",
        "talukas": [
          "Agatti",
          "Amini",
          "Andrott",
          "Bitra",
          "Chetlat",
          "Kadmat",
          "Kalpeni",
          "Kavaratti",
          "Kiltan",
          "Minicoy"
        ]
      }
    ]
  },
  {
    "state": "Puducherry",
    "districts": [
      {
        "name": "Karaikal",
        "talukas": [
          "Karaikal",
          "Thirunallar"
        ]
      },
      {
        "name": "Mahe",
        "talukas": [
          "Mahe"
        ]
      },
      {
        "name": "Puducherry",
        "talukas": [
          "Bahour",
          "Ozhukarai",
          "Puducherry",
          "Villianur"
        ]
      },
      {
        "name": "Yanam",
        "talukas": [
          "Yanam"
        ]
      }
    ]
  }
];
