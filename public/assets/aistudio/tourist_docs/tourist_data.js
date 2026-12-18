window.TOURIST_DOCS_DATA = (function () {
  var IMG = "./tourist_docs/clean/";

  var UI = {
    id: {
      barTitle: "Tentang Kondisi Satwa Indonesia (2026)",
      btn0: "4 Satwa Kunci & Karhutla (2026)",
      btn1: "Satwa Terdampak Karhutla (Kalimantan)",
      btn2: "Satwa Langka & Endemik Indonesia",
      btn3: "Peringkat 1 Dunia & Daftar Satwa (Papua)",
      tab0: "4 Satwa Kunci & Karhutla (2026)",
      tab1: "Satwa Terdampak Karhutla",
      tab2: "Satwa Langka & Endemik Indonesia",
      tab3: "Peringkat 1 Dunia, Karhutla & Papua",
      closeLabel: "Tutup informasi kondisi satwa",
      fullscreenLabel: "Layar Penuh",
      exitFullscreenLabel: "Keluar Layar Penuh",
      featuredLabel: "Sorotan Bacaan",
      zoomHint: "Klik foto untuk memperbesar",
      fields: {
        sci: "Nama ilmiah",
        status: "Status konservasi",
        dist: "Sebaran",
        hab: "Habitat",
        areas: "Wilayah terdampak / perhatian",
        threats: "Ancaman utama",
        fireRisk: "Risiko kebakaran",
        incident: "Insiden terdokumentasi 2026"
      }
    },
    en: {
      barTitle: "About Indonesia's Wildlife Conditions (2026)",
      btn0: "4 Key Species & 2026 Fires",
      btn1: "Wildlife Affected by Fires",
      btn2: "Endangered & Endemic Wildlife",
      btn3: "World #1 Ranking, Fires & Papua",
      tab0: "4 Key Species & 2026 Fires",
      tab1: "Wildlife Affected by Fires",
      tab2: "Endangered & Endemic Wildlife",
      tab3: "World #1 Ranking, Fires & Papua",
      closeLabel: "Close wildlife conditions guide",
      fullscreenLabel: "Full Screen",
      exitFullscreenLabel: "Exit Full Screen",
      featuredLabel: "Featured Read",
      zoomHint: "Click photo to enlarge",
      fields: {
        sci: "Scientific name",
        status: "Conservation status",
        dist: "Distribution",
        hab: "Habitat",
        areas: "Affected areas / Areas of concern",
        threats: "Main threats",
        fireRisk: "Fire risk",
        incident: "Documented 2026 incident"
      }
    },
    nl: {
      barTitle: "Over de Toestand van Indonesische Dieren (2026)",
      btn0: "4 Sleutelsoorten & Bosbranden (2026)",
      btn1: "Dieren Getroffen door Bosbranden",
      btn2: "Bedreigde & Endemische Dieren",
      btn3: "Wereld #1, Bosbranden & Papoea",
      tab0: "4 Sleutelsoorten & Bosbranden (2026)",
      tab1: "Dieren Getroffen door Bosbranden",
      tab2: "Bedreigde & Endemische Dieren",
      tab3: "Wereld #1, Bosbranden & Papoea",
      closeLabel: "Sluit natuurgids",
      fullscreenLabel: "Volledig Scherm",
      exitFullscreenLabel: "Verlaat Volledig Scherm",
      featuredLabel: "Uitgelicht",
      zoomHint: "Klik op een foto om te vergroten",
      fields: {
        sci: "Wetenschappelijke naam",
        status: "Beschermingsstatus",
        dist: "Verspreiding",
        hab: "Leefgebied",
        areas: "Getroffen gebieden / Aandachtsgebieden",
        threats: "Belangrijkste bedreigingen",
        fireRisk: "Brandrisico",
        incident: "Gedocumenteerd incident 2026"
      }
    },
    de: {
      barTitle: "Über den Zustand der Tierwelt Indonesiens (2026)",
      btn0: "4 Schlüsselarten & Brände (2026)",
      btn1: "Durch Waldbrände Betroffene Tiere",
      btn2: "Bedrohte & Endemische Wildtiere",
      btn3: "Weltplatz 1, Brände & Papua",
      tab0: "4 Schlüsselarten & Brände (2026)",
      tab1: "Durch Waldbrände Betroffene Tiere",
      tab2: "Bedrohte & Endemische Wildtiere",
      tab3: "Weltplatz 1, Brände & Papua",
      closeLabel: "Naturschutz-Leitfaden schließen",
      fullscreenLabel: "Vollbild",
      exitFullscreenLabel: "Vollbild beenden",
      featuredLabel: "Lesetipp",
      zoomHint: "Zum Vergrößern Foto anklicken",
      fields: {
        sci: "Wissenschaftlicher Name",
        status: "Schutzstatus",
        dist: "Verbreitung",
        hab: "Lebensraum",
        areas: "Betroffene Gebiete / Fokusregionen",
        threats: "Hauptbedrohungen",
        fireRisk: "Brandrisiko",
        incident: "Dokumentierter Vorfall 2026"
      }
    },
    fr: {
      barTitle: "À propos de la Situation de la Faune Indonésienne (2026)",
      btn0: "4 Espèces Clés & Feux (2026)",
      btn1: "Faune Touchée par les Incendies",
      btn2: "Faune Menacée et Endémique",
      btn3: "1er Mondial, Incendies & Papouasie",
      tab0: "4 Espèces Clés & Feux (2026)",
      tab1: "Faune Touchée par les Incendies",
      tab2: "Faune Menacée et Endémique",
      tab3: "1er Mondial, Incendies & Papouasie",
      closeLabel: "Fermer le guide de conservation",
      fullscreenLabel: "Plein Écran",
      exitFullscreenLabel: "Quitter le Plein Écran",
      featuredLabel: "À la une",
      zoomHint: "Cliquez sur une photo pour l'agrandir",
      fields: {
        sci: "Nom scientifique",
        status: "Statut de conservation",
        dist: "Répartition",
        hab: "Habitat",
        areas: "Zones touchées / Zones préoccupantes",
        threats: "Principales menaces",
        fireRisk: "Risque d'incendie",
        incident: "Incident documenté en 2026"
      }
    }
  };

  var DOC1_COMMON = {
    top10Rows: [
      { rank: "1", country: { id: "Indonesia", en: "Indonesia", nl: "Indonesië", de: "Indonesien", fr: "Indonésie" }, count: "1,370", highlight: true },
      { rank: "2", country: { id: "Amerika Serikat", en: "United States", nl: "Verenigde Staten", de: "Vereinigte Staaten", fr: "États-Unis" }, count: "1,233" },
      { rank: "3", country: { id: "Australia", en: "Australia", nl: "Australië", de: "Australien", fr: "Australie" }, count: "1,141" },
      { rank: "4", country: { id: "Brasil", en: "Brazil", nl: "Brazilië", de: "Brasilien", fr: "Brésil" }, count: "1,107" },
      { rank: "5", country: { id: "India", en: "India", nl: "India", de: "Indien", fr: "Inde" }, count: "1,021" },
      { rank: "6", country: { id: "Meksiko", en: "Mexico", nl: "Mexico", de: "Mexiko", fr: "Mexique" }, count: "1,007" },
      { rank: "7", country: { id: "Madagaskar", en: "Madagascar", nl: "Madagaskar", de: "Madagaskar", fr: "Madagascar" }, count: "975" },
      { rank: "8", country: { id: "Tiongkok", en: "China", nl: "China", de: "China", fr: "Chine" }, count: "925" },
      { rank: "9", country: { id: "Yunani", en: "Greece", nl: "Griekenland", de: "Griechenland", fr: "Grèce" }, count: "842" },
      { rank: "10", country: { id: "Malaysia", en: "Malaysia", nl: "Maleisië", de: "Malaysia", fr: "Malaisie" }, count: "836" }
    ],
    breakdownRows: [
      { group: { id: "Invertebrata lainnya", en: "Other invertebrates", nl: "Overige ongewervelden", de: "Sonstige Wirbellose", fr: "Autres invertébrés" }, count: "400" },
      { group: { id: "Ikan", en: "Fish", nl: "Vissen", de: "Fische", fr: "Poissons" }, count: "380" },
      { group: { id: "Mamalia", en: "Mammals", nl: "Zoogdieren", de: "Säugetiere", fr: "Mammifères" }, count: "227" },
      { group: { id: "Burung", en: "Birds", nl: "Vogels", de: "Vögel", fr: "Oiseaux" }, count: "146" },
      { group: { id: "Moluska", en: "Mollusks", nl: "Weekdieren", de: "Weichtiere", fr: "Mollusques" }, count: "112" },
      { group: { id: "Reptil", en: "Reptiles", nl: "Reptielen", de: "Reptilien", fr: "Reptiles" }, count: "76" },
      { group: { id: "Amfibi", en: "Amphibians", nl: "Amfibieën", de: "Amphibien", fr: "Amphibiens" }, count: "29" },
      { group: { id: "Total", en: "Total", nl: "Totaal", de: "Gesamt", fr: "Total" }, count: "1,370", highlight: true }
    ],
    rhinoPopRows: [
      { no: "1", sp: { id: "Badak Putih (White Rhinoceros)", en: "White Rhinoceros", nl: "Witte Neushoorn", de: "Breitmaulnashorn", fr: "Rhinocéros blanc" }, pop: "15,752" },
      { no: "2", sp: { id: "Badak Hitam (Black Rhinoceros)", en: "Black Rhinoceros", nl: "Zwarte Neushoorn", de: "Spitzmaulnashorn", fr: "Rhinocéros noir" }, pop: "6,788" },
      { no: "3", sp: { id: "Badak India (Indian Rhinoceros)", en: "Indian Rhinoceros", nl: "Indische Neushoorn", de: "Panzernashorn", fr: "Rhinocéros indien" }, pop: "4,075" },
      { no: "4", sp: { id: "Badak Jawa (Javan Rhinoceros)", en: "Javan Rhinoceros", nl: "Javaanse Neushoorn", de: "Javanashorn", fr: "Rhinocéros de Java" }, pop: "50", highlight: true },
      { no: "5", sp: { id: "Badak Sumatera (Sumatran Rhinoceros)", en: "Sumatran Rhinoceros", nl: "Sumatraanse Neushoorn", de: "Sumatra-Nashorn", fr: "Rhinocéros de Sumatra" }, pop: "34–47", highlight: true }
    ],
    rhinoPhotos: [
      { src: IMG + "rhino_white.jpg", title: { id: "Badak Putih", en: "White Rhinoceros", nl: "Witte Neushoorn", de: "Breitmaulnashorn", fr: "Rhinocéros blanc" }, sub: "Ceratotherium simum · Africa" },
      { src: IMG + "rhino_black.jpg", title: { id: "Badak Hitam", en: "Black Rhinoceros", nl: "Zwarte Neushoorn", de: "Spitzmaulnashorn", fr: "Rhinocéros noir" }, sub: "Diceros bicornis · Africa" },
      { src: IMG + "rhino_indian.jpg", title: { id: "Badak India", en: "Indian Rhinoceros", nl: "Indische Neushoorn", de: "Panzernashorn", fr: "Rhinocéros indien" }, sub: "Rhinoceros unicornis · Asia" },
      { src: IMG + "doc4_jav_rhino_3.jpg", title: { id: "Badak Jawa", en: "Javan Rhinoceros", nl: "Javaanse Neushoorn", de: "Javanashorn", fr: "Rhinocéros de Java" }, sub: "Rhinoceros sondaicus · Indonesia, Asia" },
      { src: IMG + "doc4_sum_rhino_4.jpg", title: { id: "Badak Sumatera", en: "Sumatran Rhinoceros", nl: "Sumatraanse Neushoorn", de: "Sumatra-Nashorn", fr: "Rhinocéros de Sumatra" }, sub: "Dicerorhinus sumatrensis · Indonesia, Asia" }
    ],
    orangutanPhotos: [
      { src: IMG + "doc4_sum_orang_1.jpg", title: { id: "Orangutan Sumatera", en: "Sumatran Orangutan", nl: "Sumatraanse Orang-oetan", de: "Sumatra-Orang-Utan", fr: "Orang-outan de Sumatra" }, sub: "Pongo abelii · Northern Sumatra, Indonesia" },
      { src: IMG + "bor_orang_doc3_compare.jpg", title: { id: "Orangutan Kalimantan", en: "Bornean Orangutan", nl: "Borneose Orang-oetan", de: "Borneo-Orang-Utan", fr: "Orang-outan de Bornéo" }, sub: "Pongo pygmaeus · Borneo, Indonesia & Malaysia" },
      { src: IMG + "doc4_tap_orang_1.jpg", title: { id: "Orangutan Tapanuli", en: "Tapanuli Orangutan", nl: "Tapanuli-orang-oetan", de: "Tapanuli-Orang-Utan", fr: "Orang-outan de Tapanuli" }, sub: "Pongo tapanuliensis · Batang Toru, North Sumatra" }
    ],
    fireAnimals: [
      {
        num: 1,
        name: { id: "1. Harimau Sumatera", en: "1. Sumatran Tiger", nl: "1. Sumatraanse Tijger", de: "1. Sumatra-Tiger", fr: "1. Tigre de Sumatra" },
        sci: "Panthera tigris sumatrae",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Sumatera, Indonesia.", en: "Sumatra, Indonesia.", nl: "Sumatra, Indonesië.", de: "Sumatra, Indonesien.", fr: "Sumatra, Indonésie." },
        hab: { id: "Hutan tropis, hutan rawa, dan lahan gambut.", en: "Tropical forests, swamp forests, and peatlands.", nl: "Tropische bossen, moerasbossen en veengebieden.", de: "Tropische Wälder, Sumpfwälder und Torfmoore.", fr: "Forêts tropicales, forêts marécageuses et tourbières." },
        areas: { id: "Way Kambas (Lampung), Berbak Sembilang (Sumatera Selatan), dan Giam Siak Kecil (Riau).", en: "Way Kambas (Lampung), Berbak Sembilang (South Sumatra), and Giam Siak Kecil (Riau).", nl: "Way Kambas (Lampung), Berbak Sembilang (Zuid-Sumatra) en Giam Siak Kecil (Riau).", de: "Way Kambas (Lampung), Berbak Sembilang (Süd-Sumatra) und Giam Siak Kecil (Riau).", fr: "Way Kambas (Lampung), Berbak Sembilang (Sumatra du Sud) et Giam Siak Kecil (Riau)." },
        threats: { id: "Hilangnya habitat, kebakaran hutan, menurunnya populasi mangsa, dan konflik manusia–satwa liar.", en: "Habitat loss, forest fires, declining prey populations, and human–wildlife conflict.", nl: "Habitatverlies, bosbranden, afname van prooidieren en conflicten tussen mens en dier.", de: "Lebensraumverlust, Waldbrände, schwindende Beutepopulationen und Mensch-Wildtier-Konflikte.", fr: "Perte d'habitat, feux de forêt, déclin des proies et conflits humains–faune." },
        photos: [IMG + "doc4_wwf_tiger.jpg", IMG + "doc4_ex_tiger.jpg"]
      },
      {
        num: 2,
        name: { id: "2. Gajah Sumatera", en: "2. Sumatran Elephant", nl: "2. Sumatraanse Olifant", de: "2. Sumatra-Elefant", fr: "2. Éléphant de Sumatra" },
        sci: "Elephas maximus sumatranus",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Pulau Sumatera.", en: "Sumatra Island.", nl: "Eiland Sumatra.", de: "Insel Sumatra.", fr: "Île de Sumatra." },
        hab: { id: "Hutan dataran rendah, hutan rawa, dan hutan hujan tropis.", en: "Lowland forests, swamp forests, and tropical rainforests.", nl: "Laaglandbossen, moerasbossen en tropische regenwouden.", de: "Tieflandwälder, Sumpfwälder und tropische Regenwälder.", fr: "Forêts de basse altitude, marécages et forêts tropicales humides." },
        areas: { id: "Habitat gajah Sumatera di berbagai lanskap Pulau Sumatera, termasuk kawasan dekat area kebakaran.", en: "Sumatran elephant habitats across Sumatra, including landscapes near fire-affected areas.", nl: "Leefgebieden op Sumatra, inclusief landschappen nabij door brand getroffen zones.", de: "Elefantenhabitate auf Sumatra, einschließlich Regionen nahe brandbetroffener Gebiete.", fr: "Habitats à travers Sumatra, y compris à proximité des zones touchées par les incendies." },
        threats: { id: "Kerusakan hutan, kekurangan pakan, fragmentasi habitat, dan konflik manusia–gajah.", en: "Forest destruction, food shortages, habitat fragmentation, and human–elephant conflict.", nl: "Bosvernietiging, voedseltekorten, habitatversnippering en mens-olifantconflicten.", de: "Waldzerstörung, Nahrungsmangel, Lebensraumfragmentierung und Mensch-Elefant-Konflikte.", fr: "Destruction forestière, pénurie alimentaire, fragmentation et conflits humains–éléphants." },
        photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"]
      },
      {
        num: 3,
        name: { id: "3. Badak Sumatera", en: "3. Sumatran Rhinoceros", nl: "3. Sumatraanse Neushoorn", de: "3. Sumatra-Nashorn", fr: "3. Rhinocéros de Sumatra" },
        sci: "Dicerorhinus sumatrensis",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Sumatera dan sebagian Kalimantan.", en: "Sumatra and parts of Borneo.", nl: "Sumatra en delen van Borneo.", de: "Sumatra und Teile Borneos.", fr: "Sumatra et certaines parties de Bornéo." },
        hab: { id: "Hutan tropis lembap dan hutan pegunungan.", en: "Humid tropical forests and mountain forests.", nl: "Vochtige tropische bossen en bergbossen.", de: "Feuchte Tropenwälder und Bergwälder.", fr: "Forêts tropicales humides et forêts de montagne." },
        areas: { id: "Habitat badak di Sumatera yang terpapar tekanan kebakaran hutan.", en: "Sumatran rhino habitat in Sumatra exposed to fire pressure.", nl: "Leefgebied op Sumatra dat wordt blootgesteld aan branddruk.", de: "Nashorn-Habitate auf Sumatra unter Branddruck.", fr: "Habitats du rhinocéros à Sumatra exposés à la pression des incendies." },
        threats: { id: "Kerusakan habitat, ukuran populasi sangat kecil, fragmentasi hutan, dan laju reproduksi rendah.", en: "Habitat destruction, extremely small population size, forest fragmentation, and low reproductive rates.", nl: "Habitatvernietiging, extreem kleine populatie, bosversnippering en lage voortplantingssnelheid.", de: "Lebensraumzerstörung, extrem kleine Population, Waldfragmentierung und geringe Fortpflanzungsrate.", fr: "Destruction de l'habitat, population infime, fragmentation et faible taux de reproduction." },
        photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"]
      },
      {
        num: 4,
        name: { id: "4. Orangutan Kalimantan", en: "4. Bornean Orangutan", nl: "4. Borneose Orang-oetan", de: "4. Borneo-Orang-Utan", fr: "4. Orang-outan de Bornéo" },
        sci: "Pongo pygmaeus",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Kalimantan (Indonesia), Malaysia, dan Brunei.", en: "Borneo, Indonesia, Malaysia, and Brunei.", nl: "Borneo (Indonesië, Maleisië en Brunei).", de: "Borneo (Indonesien, Malaysia und Brunei).", fr: "Bornéo (Indonésie, Malaisie et Brunéi)." },
        hab: { id: "Hutan hujan tropis dan hutan rawa gambut.", en: "Tropical rainforests and peat swamp forests.", nl: "Tropische regenwouden en veenmoerasbossen.", de: "Tropische Regenwälder und Torfmoorwälder.", fr: "Forêts tropicales humides et forêts marécageuses tourbeuses." },
        areas: { id: "Ketapang, Kayong Utara, Gunung Palung–Sungai Putri, dan habitat orangutan lainnya di Kalimantan Barat.", en: "Ketapang, Kayong Utara, Gunung Palung–Sungai Putri, and other orangutan habitats in West Kalimantan.", nl: "Ketapang, Kayong Utara, Gunung Palung–Sungai Putri en andere habitats in West-Kalimantan.", de: "Ketapang, Kayong Utara, Gunung Palung–Sungai Putri und weitere Gebiete in West-Kalimantan.", fr: "Ketapang, Kayong Utara, Gunung Palung–Sungai Putri et autres habitats du Kalimantan occidental." },
        threats: { id: "Kebakaran hutan, deforestasi, perburuan ilegal, dan hilangnya sumber pakan.", en: "Forest fires, deforestation, illegal hunting, and loss of food.", nl: "Bosbranden, ontbossing, illegale jacht en verlies van voedsel.", de: "Waldbrände, Abholzung, illegale Jagd und Nahrungsverlust.", fr: "Feux de forêt, déforestation, chasse illégale et perte de ressources alimentaires." },
        incident: { id: "Kementerian Kehutanan melaporkan 15 orangutan diselamatkan di Kalimantan Barat antara 1 Agustus dan 10 September 2026. Seekor orangutan bernama Sempurna mati setelah ditemukan lemah dengan gangguan pernapasan yang diduga terkait paparan asap kebakaran hutan.", en: "The Ministry of Forestry reported that 15 orangutans were rescued in West Kalimantan between August 1 and September 10, 2026. One orangutan, named Sempurna, died after being found weak and suffering from respiratory problems suspected to be associated with exposure to forest-fire smoke.", nl: "Het Ministerie van Bosbouw meldde dat tussen 1 augustus en 10 september 2026 15 orang-oetans in West-Kalimantan werden gered. Eén orang-oetan, Sempurna, overleed verzwakt aan ademhalingsproblemen vermoedelijk door rook van bosbranden.", de: "Das Forstministerium meldete zwischen 1. August und 10. September 2026 die Rettung von 15 Orang-Utans in West-Kalimantan. Ein Orang-Utan namens Sempurna starb geschwächt an Atemwegsproblemen durch mutmaßlichen Waldbrandrauch.", fr: "Le ministère des Forêts a signalé le sauvetage de 15 orangs-outans au Kalimantan occidental entre le 1er août et le 10 septembre 2026. L'un d'eux, nommé Sempurna, est décédé après avoir souffert de troubles respiratoires liés à la fumée des feux de forêt." },
        photos: [IMG + "bor_orang_tp_1.jpg", IMG + "bor_orang_tp_2.jpg"]
      },
      {
        num: 5,
        name: { id: "5. Bekantan", en: "5. Proboscis Monkey", nl: "5. Neusaap", de: "5. Nasenaffe", fr: "5. Nasique" },
        sci: "Nasalis larvatus",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Pulau Kalimantan (Borneo).", en: "Borneo Island.", nl: "Eiland Borneo.", de: "Insel Borneo.", fr: "Île de Bornéo." },
        hab: { id: "Hutan mangrove, hutan rawa, dan hutan tepi sungai.", en: "Mangrove forests, swamp forests, and riverside forests.", nl: "Mangrovebossen, moerasbossen en oeverbossen.", de: "Mangrovenwälder, Sumpfwälder und Flussuferwälder.", fr: "Forêts de mangroves, marécages et ripisylves." },
        areas: { id: "Kalimantan Barat, termasuk kawasan penyelamatan satwa yang terdampak kebakaran hutan.", en: "West Kalimantan, including wildlife rescue areas affected by forest fires.", nl: "West-Kalimantan, inclusief opvangzones getroffen door bosbranden.", de: "West-Kalimantan, einschließlich von Waldbränden betroffener Rettungsgebiete.", fr: "Kalimantan occidental, y compris les zones de sauvetage touchées par les incendies." },
        threats: { id: "Kebakaran hutan, perusakan mangrove, dan alih fungsi lahan.", en: "Forest fires, mangrove destruction, and land conversion.", nl: "Bosbranden, vernietiging van mangroves en landomzetting.", de: "Waldbrände, Mangrovenzerstörung und Landumwandlung.", fr: "Feux de forêt, destruction des mangroves et conversion des terres." },
        incident: { id: "Seekor bekantan termasuk di antara 24 satwa liar yang diselamatkan oleh BKSDA Kalimantan Barat bersama mitra konservasi.", en: "One proboscis monkey was among 24 wild animals rescued by the West Kalimantan Natural Resources Conservation Agency (BKSDA) and conservation partners.", nl: "Eén neusaap behoorde tot 24 wilde dieren die werden gered door BKSDA West-Kalimantan en natuurbeschermingspartners.", de: "Ein Nasenaffe gehörte zu 24 Wildtieren, die von BKSDA West-Kalimantan und Naturschutzpartnern gerettet wurden.", fr: "Un nasique figurait parmi les 24 animaux sauvages secourus par l'agence BKSDA du Kalimantan occidental et ses partenaires." },
        photos: [IMG + "proboscis_1.jpg", IMG + "proboscis_2.jpg"]
      },
      {
        num: 6,
        name: { id: "6. Owa Janggut Putih Kalimantan", en: "6. Bornean White-bearded Gibbon", nl: "6. Borneose Witbaardgibbon", de: "6. Borneo-Weißbartgibbon", fr: "6. Gibbon à barbe blanche de Bornéo" },
        sci: "Hylobates albibarbis",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Kalimantan bagian barat daya.", en: "Southwestern Borneo.", nl: "Zuidwest-Borneo.", de: "Südwest-Borneo.", fr: "Sud-ouest de Bornéo." },
        hab: { id: "Hutan hujan tropis dan hutan rawa gambut.", en: "Tropical rainforests and peat swamp forests.", nl: "Tropische regenwouden en veenmoerasbossen.", de: "Tropische Regenwälder und Torfmoorwälder.", fr: "Forêts tropicales humides et forêts tourbeuses." },
        areas: { id: "Taman Nasional Tanjung Puting, Sebangau, dan Gunung Palung.", en: "Tanjung Puting National Park, Sebangau, and Gunung Palung.", nl: "Nationaal Park Tanjung Puting, Sebangau en Gunung Palung.", de: "Nationalpark Tanjung Puting, Sebangau und Gunung Palung.", fr: "Parcs nationaux de Tanjung Puting, Sebangau et Gunung Palung." },
        threats: { id: "Kebakaran lahan gambut, hilangnya pohon pelindung, paparan asap, dan fragmentasi habitat.", en: "Peatland fires, loss of shelter trees, smoke exposure, and habitat fragmentation.", nl: "Veenbranden, verlies van schuilbomen, rookblootstelling en habitatversnippering.", de: "Torfbrände, Verlust von Schutzbäumen, Rauchbelastung und Lebensraumfragmentierung.", fr: "Feux de tourbières, perte d'arbres-abris, fumée et fragmentation." },
        photos: [IMG + "white_bearded_gibbon_1.jpg", IMG + "white_bearded_gibbon_2.jpg"]
      },
      {
        num: 7,
        name: { id: "7. Owa Kalimantan (Müller's Gibbon)", en: "7. Müller's Gibbon", nl: "7. Müllers Gibbon", de: "7. Müller-Gibbon", fr: "7. Gibbon de Müller" },
        sci: "Hylobates muelleri",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Kalimantan (Borneo).", en: "Borneo.", nl: "Borneo.", de: "Borneo.", fr: "Bornéo." },
        hab: { id: "Hutan hujan tropis.", en: "Tropical rainforests.", nl: "Tropische regenwouden.", de: "Tropische Regenwälder.", fr: "Forêts tropicales humides." },
        areas: { id: "Kalimantan Tengah dan Kalimantan Barat.", en: "Central and West Kalimantan.", nl: "Midden- en West-Kalimantan.", de: "Zentral- und West-Kalimantan.", fr: "Kalimantan central et occidental." },
        threats: { id: "Kebakaran hutan, fragmentasi habitat, dan berkurangnya ketersediaan pakan.", en: "Forest fires, habitat fragmentation, and reduced food availability.", nl: "Bosbranden, habitatversnippering en verminderde beschikbaarheid van voedsel.", de: "Waldbrände, Lebensraumfragmentierung und geringere Nahrungsverfügbarkeit.", fr: "Feux de forêt, fragmentation et baisse des ressources alimentaires." },
        photos: [IMG + "mullers_gibbon_1.jpg", IMG + "mullers_gibbon_2.jpg"]
      },
      {
        num: 8,
        name: { id: "8. Owa Kelabu Abbott", en: "8. Abbott's Grey Gibbon", nl: "8. Abbotts Grijze Gibbon", de: "8. Abbotts Graugibbon", fr: "8. Gibbon gris d'Abbott" },
        sci: "Hylobates abbotti",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Kalimantan bagian barat.", en: "Western Borneo.", nl: "West-Borneo.", de: "West-Borneo.", fr: "Ouest de Bornéo." },
        hab: { id: "Hutan tropis dan hutan hujan dataran rendah.", en: "Tropical forests and lowland rainforests.", nl: "Tropische bossen en laaglandregenwouden.", de: "Tropische Wälder und Tieflandregenwälder.", fr: "Forêts tropicales et forêts humides de plaine." },
        areas: { id: "Lanskap hutan di Kalimantan Barat yang terpapar kebakaran hutan.", en: "Forest landscapes in West Kalimantan exposed to forest fires.", nl: "Boslandschappen in West-Kalimantan blootgesteld aan bosbranden.", de: "Waldlandschaften in West-Kalimantan unter Waldbrandgefahr.", fr: "Paysages forestiers du Kalimantan occidental exposés aux incendies." },
        threats: { id: "Hilangnya habitat, kebakaran, dan isolasi populasi.", en: "Habitat loss, fires, and population isolation.", nl: "Habitatverlies, branden en isolatie van populaties.", de: "Lebensraumverlust, Brände und Populationsisolation.", fr: "Perte d'habitat, incendies et isolement des populations." },
        photos: [IMG + "abbotts_gibbon_1.jpg", IMG + "abbotts_gibbon_2.jpg"]
      },
      {
        num: 9,
        name: { id: "9. Siamang", en: "9. Siamang", nl: "9. Siamang", de: "9. Siamang", fr: "9. Siamang" },
        sci: "Symphalangus syndactylus",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Sumatera dan Semenanjung Malaya.", en: "Sumatra and the Malay Peninsula.", nl: "Sumatra en het Maleisisch Schiereiland.", de: "Sumatra und Malaiische Halbinsel.", fr: "Sumatra et péninsule Malaise." },
        hab: { id: "Hutan hujan tropis dan hutan dataran rendah.", en: "Tropical rainforests and lowland forests.", nl: "Tropische regenwouden en laaglandbossen.", de: "Tropische Regenwälder und Tieflandwälder.", fr: "Forêts tropicales humides et forêts de plaine." },
        areas: { id: "Jambi dan Sumatera Selatan, termasuk hutan di sekitar Berbak.", en: "Jambi and South Sumatra, including forests around Berbak.", nl: "Jambi en Zuid-Sumatra, inclusief bossen rond Berbak.", de: "Jambi und Süd-Sumatra, einschließlich der Wälder um Berbak.", fr: "Jambi et Sumatra du Sud, y compris les forêts autour de Berbak." },
        threats: { id: "Kebakaran hutan, paparan asap, dan fragmentasi habitat.", en: "Forest fires, smoke exposure, and habitat fragmentation.", nl: "Bosbranden, rookblootstelling en habitatversnippering.", de: "Waldbrände, Rauchbelastung und Lebensraumfragmentierung.", fr: "Feux de forêt, exposition à la fumée et fragmentation de l'habitat." },
        photos: [IMG + "siamang_1.jpg", IMG + "siamang_2.jpg"]
      },
      {
        num: 10,
        name: { id: "10. Ungko / Owa Lincah", en: "10. Agile Gibbon", nl: "10. Lenige Gibbon", de: "10. Schwarzhandgibbon", fr: "10. Gibbon agile" },
        sci: "Hylobates agilis",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Sumatera dan sebagian Kalimantan.", en: "Sumatra and parts of Borneo.", nl: "Sumatra en delen van Borneo.", de: "Sumatra und Teile Borneos.", fr: "Sumatra et parties de Bornéo." },
        hab: { id: "Hutan tropis dan hutan rawa.", en: "Tropical forests and swamp forests.", nl: "Tropische bossen en moerasbossen.", de: "Tropische Wälder und Sumpfwälder.", fr: "Forêts tropicales et forêts marécageuses." },
        areas: { id: "Taman Nasional Berbak serta hutan dataran rendah di Jambi dan Sumatera Selatan.", en: "Berbak National Park and lowland forests in Jambi and South Sumatra.", nl: "Nationaal Park Berbak en laaglandbossen in Jambi en Zuid-Sumatra.", de: "Nationalpark Berbak und Tieflandwälder in Jambi und Süd-Sumatra.", fr: "Parc national de Berbak et forêts de plaine de Jambi et du sud de Sumatra." },
        threats: { id: "Kebakaran gambut, hilangnya pepohonan, dan isolasi populasi satwa liar.", en: "Peatland fires, loss of trees, and isolation of wildlife populations.", nl: "Veenbranden, verlies van bomen en isolatie van populaties.", de: "Torfbrände, Baumverlust und Isolation von Wildtierpopulationen.", fr: "Feux de tourbières, perte d'arbres et isolement des populations." },
        photos: [IMG + "agile_gibbon_1.jpg", IMG + "agile_gibbon_2.jpg"]
      }
    ],
    papuaLandscapePhotos: [
      { src: IMG + "papua_forest.jpg", title: { id: "Hutan Pegunungan & Lembah Papua", en: "Papua Rainforest & Mountain Valley", nl: "Regenwoud en Bergvallei van Papoea", de: "Regenwald und Bergtal in Papua", fr: "Forêt tropicale et vallée de Papouasie" } },
      { src: IMG + "papua_river.jpg", title: { id: "Aliran Sungai & Ekosistem Lahan Basah Papua", en: "Papua River Basin & Wetland Ecosystem", nl: "Rivierbekken en Moerasgebied van Papoea", de: "Flusssystem und Feuchtgebiet in Papua", fr: "Bassin fluvial et zones humides de Papouasie" } }
    ],
    papuaSpecies: [
      {
        cat: "mammals",
        name: { id: "1. Kanguru Pohon Mantel Emas", en: "1. Golden-mantled Tree Kangaroo", nl: "1. Goudmantelboomkangoeroe", de: "1. Goldmantel-Baumkänguru", fr: "1. Dendrolague à manteau d'or" },
        sci: "Dendrolagus pulcherrimus",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Papua bagian utara, meliputi Indonesia dan Papua Nugini.", en: "Northern New Guinea, including Indonesia and Papua New Guinea.", nl: "Noord-Nieuw-Guinea, inclusief Indonesië en Papoea-Nieuw-Guinea.", de: "Nördliches Neuguinea, einschließlich Indonesien und Papua-Neuguinea.", fr: "Nouvelle-Guinée du Nord (Indonésie et Papouasie-Nouvelle-Guinée)." },
        hab: { id: "Hutan hujan pegunungan.", en: "Mountain rainforests.", nl: "Bergregenwouden.", de: "Bergregenwälder.", fr: "Forêts tropicales de montagne." },
        threats: { id: "Perburuan, kerusakan habitat, dan perubahan tata guna lahan.", en: "Hunting, habitat destruction, and land-use changes.", nl: "Jacht, habitatvernietiging en veranderingen in landgebruik.", de: "Jagd, Lebensraumzerstörung und Landnutzungsänderungen.", fr: "Chasse, destruction d'habitat et changement d'usage des terres." },
        fireRisk: { id: "Kebakaran hutan dapat menghancurkan habitat arboreal (pepohonan) dan sumber pakannya.", en: "Forest fires can destroy its tree-dwelling habitat and food sources.", nl: "Bosbranden kunnen het boombewonende leefgebied en de voedselbronnen vernietigen.", de: "Waldbrände können den Lebensraum in den Baumkronen und Nahrungsquellen zerstören.", fr: "Les incendies peuvent détruire son habitat arboricole et ses sources de nourriture." },
        photos: [IMG + "tree_kangaroo_gold_1.jpg", IMG + "tree_kangaroo_gold_2.jpg"]
      },
      {
        cat: "mammals",
        name: { id: "2. Dingiso (Kanguru Pohon Hitam)", en: "2. Dingiso (Black Tree Kangaroo)", nl: "2. Dingiso (Zwarte Boomkangoeroe)", de: "2. Dingiso (Schwarzes Baumkänguru)", fr: "2. Dingiso (Dendrolague noir)" },
        sci: "Dendrolagus mbaiso",
        status: { id: "Terancam Punah (Endangered / EN)", en: "Endangered (EN)", nl: "Bedreigd (EN)", de: "Stark gefährdet (EN)", fr: "En danger (EN)" },
        dist: { id: "Papua bagian tengah, terutama Pegunungan Sudirman.", en: "Central Papua, particularly the Sudirman Mountains.", nl: "Centraal-Papoea, met name het Sudirmangebergte.", de: "Zentral-Papua, insbesondere im Sudirman-Gebirge.", fr: "Papouasie centrale, notamment les monts Sudirman." },
        hab: { id: "Hutan pegunungan dataran tinggi.", en: "High-altitude mountain forests.", nl: "Hooggelegen bergbossen.", de: "Hochgelegene Bergwälder.", fr: "Forêts de montagne de haute altitude." },
        threats: { id: "Perburuan, gangguan habitat, dan perubahan iklim.", en: "Hunting, habitat disturbance, and climate change.", nl: "Jacht, verstoring van leefgebied en klimaatverandering.", de: "Jagd, Lebensraumstörung und Klimawandel.", fr: "Chasse, perturbation de l'habitat et changement climatique." },
        fireRisk: { id: "Kebakaran hutan dapat merusak habitat hutan pegunungannya yang terbatas.", en: "Forest fires can damage its limited mountain-forest habitat.", nl: "Bosbranden kunnen het beperkte bergbosleefgebied beschadigen.", de: "Waldbrände können den begrenzten Bergwald-Lebensraum schädigen.", fr: "Les feux de forêt peuvent endommager son habitat montagnard limité." },
        photos: [IMG + "dingiso_1.jpg", IMG + "dingiso_2.jpg"]
      },
      {
        cat: "mammals",
        name: { id: "3. Ekidna Moncong Panjang Barat", en: "3. Western Long-beaked Echidna", nl: "3. Westelijke Langsnavelmierenegel", de: "3. Westlicher Langschnabeligel", fr: "3. Échidné à long bec occidental" },
        sci: "Zaglossus bruijnii",
        status: { id: "Kritis (Critically Endangered / CR)", en: "Critically Endangered (CR)", nl: "Ernstig bedreigd (CR)", de: "Vom Aussterben bedroht (CR)", fr: "En danger critique d'extinction (CR)" },
        dist: { id: "Papua bagian barat (New Guinea Barat), termasuk Papua Indonesia.", en: "Western New Guinea, including Indonesian Papua.", nl: "West-Nieuw-Guinea, inclusief Indonesisch Papoea.", de: "West-Neuguinea, einschließlich Indonesisch-Papua.", fr: "Nouvelle-Guinée occidentale, y compris la Papouasie indonésienne." },
        hab: { id: "Hutan pegunungan dan lantai hutan.", en: "Mountain forests and forest floors.", nl: "Bergbossen en bosbodems.", de: "Bergwälder und Waldböden.", fr: "Forêts de montagne et sols forestiers." },
        threats: { id: "Perburuan, degradasi habitat, dan gangguan manusia.", en: "Hunting, habitat degradation, and human disturbance.", nl: "Jacht, aantasting van leefgebied en menselijke verstoring.", de: "Jagd, Lebensraumdegradation und menschliche Störungen.", fr: "Chasse, dégradation de l'habitat et perturbations humaines." },
        fireRisk: { id: "Kebakaran dapat memusnahkan vegetasi dasar serta mengurangi ketersediaan serangga dan pakan lain.", en: "Fires can destroy ground vegetation and reduce the availability of insects and other food.", nl: "Branden kunnen bodemvegetatie vernietigen en insecten en ander voedsel verminderen.", de: "Brände können Bodenvegetation zerstören und das Angebot an Insekten und Nahrung verringern.", fr: "Les incendies détruisent la végétation au sol et réduisent les insectes." },
        photos: [IMG + "echidna_1.jpg", IMG + "echidna_2.jpg"]
      },
      {
        cat: "mammals",
        name: { id: "4. Gumbem Papua (New Guinea Quoll)", en: "4. New Guinea Quoll", nl: "4. Nieuw-Guinese Buidelmarter", de: "4. Neuguinea-Beutelmarder", fr: "4. Quoll de Nouvelle-Guinée" },
        sci: "Dasyurus albopunctatus",
        status: { id: "Hampir Terancam (Near Threatened / NT)", en: "Near Threatened (NT)", nl: "Gevoelig (NT)", de: "Potenziell gefährdet (NT)", fr: "Quasi menacé (NT)" },
        dist: { id: "Pulau Papua (New Guinea), termasuk Papua Indonesia.", en: "New Guinea, including Indonesian Papua.", nl: "Nieuw-Guinea, inclusief Indonesisch Papoea.", de: "Neuguinea, einschließlich Indonesisch-Papua.", fr: "Nouvelle-Guinée, y compris la Papouasie indonésienne." },
        hab: { id: "Hutan tropis dan hutan pegunungan.", en: "Tropical forests and mountainous woodlands.", nl: "Tropische bossen en bergachtige bosgebieden.", de: "Tropische Wälder und Bergwälder.", fr: "Forêts tropicales et boisements montagneux." },
        threats: { id: "Degradasi habitat, perburuan, dan predator pendatang.", en: "Habitat degradation, hunting, and introduced predators.", nl: "Habitatdegradatie, jacht en geïntroduceerde roofdieren.", de: "Lebensraumverlust, Jagd und eingeschleppte Raubtiere.", fr: "Dégradation de l'habitat, chasse et prédateurs introduits." },
        fireRisk: { id: "Kebakaran hutan dapat menghancurkan tempat berlindung dan mengurangi ketersediaan mangsa.", en: "Forest fires may destroy shelter and reduce prey availability.", nl: "Bosbranden kunnen schuilplaatsen vernielen en het aanbod van prooien verminderen.", de: "Waldbrände können Unterschlüpfe zerstören und Beutetiere dezimieren.", fr: "Les incendies peuvent détruire ses abris et réduire ses proies." },
        photos: [IMG + "quoll_1.jpg", IMG + "quoll_2.jpg"]
      },
      {
        cat: "birds",
        name: { id: "5. Nuri Kabare / Kasturi Raja", en: "5. Pesquet's Parrot (Vulturine Parrot)", nl: "5. Borstelkoppapegaai", de: "5. Borstenkopf", fr: "5. Psittrichas de Pesquet" },
        sci: "Psittrichas fulgidus",
        status: { id: "Rentan (Vulnerable / VU)", en: "Vulnerable (VU)", nl: "Kwetsbaar (VU)", de: "Gefährdet (VU)", fr: "Vulnérable (VU)" },
        dist: { id: "Papua (Indonesia) dan Papua Nugini.", en: "New Guinea, including Indonesian Papua and Papua New Guinea.", nl: "Nieuw-Guinea, inclusief Indonesisch Papoea en Papoea-Nieuw-Guinea.", de: "Neuguinea (Indonesisch-Papua und Papua-Neuguinea).", fr: "Nouvelle-Guinée (Papouasie indonésienne et Papouasie-Nouvelle-Guinée)." },
        hab: { id: "Hutan tropis dataran rendah dan pegunungan.", en: "Lowland and montane tropical forests.", nl: "Tropische laagland- en bergbossen.", de: "Tropische Tiefland- und Bergwälder.", fr: "Forêts tropicales de plaine et de montagne." },
        threats: { id: "Perburuan bulu, perdagangan satwa liar, dan degradasi habitat.", en: "Hunting for feathers, wildlife trade, and habitat degradation.", nl: "Jacht op veren, handel in wilde dieren en habitatverlies.", de: "Federjagd, Wildtierhandel und Lebensraumzerstörung.", fr: "Chasse pour les plumes, trafic d'animaux et dégradation de l'habitat." },
        fireRisk: { id: "Kebakaran hutan dapat merusak area bersarang dan mengurangi pohon buah.", en: "Forest fires can destroy nesting areas and reduce the availability of fruiting trees.", nl: "Bosbranden vernielen nestplaatsen en verminderen vruchtdragende bomen.", de: "Waldbrände zerstören Brutgebiete und Fruchtbäume.", fr: "Les incendies détruisent les zones de nidification et les arbres fruitiers." },
        photos: [IMG + "pesquets_parrot_1.jpg", IMG + "pesquets_parrot_2.jpg"]
      },
      {
        cat: "birds",
        name: { id: "6. Mambruk Victoria", en: "6. Victoria Crowned Pigeon", nl: "6. Waaierduif", de: "6. Fächertaube", fr: "6. Goura de Victoria" },
        sci: "Goura victoria",
        status: { id: "Hampir Terancam (Near Threatened / NT)", en: "Near Threatened (NT), according to cited BirdLife assessment", nl: "Gevoelig (NT), volgens de aangehaalde BirdLife-beoordeling", de: "Potenziell gefährdet (NT) laut zitierter BirdLife-Bewertung", fr: "Quasi menacé (NT), selon l'évaluation BirdLife citée" },
        dist: { id: "Papua bagian utara, termasuk Pulau Biak dan Yapen, serta sebagian New Guinea.", en: "Northern Papua, including Biak and Yapen islands, and parts of New Guinea.", nl: "Noord-Papoea, inclusief de eilanden Biak en Yapen, en delen van Nieuw-Guinea.", de: "Nord-Papua, einschließlich Biak und Yapen, sowie Teile Neuguineas.", fr: "Papouasie du Nord, dont Biak et Yapen, et parties de Nouvelle-Guinée." },
        hab: { id: "Hutan tropis dataran rendah dan hutan rawa.", en: "Lowland tropical forests and swamp forests.", nl: "Tropische laaglandbossen en moerasbossen.", de: "Tropische Tiefland- und Sumpfwälder.", fr: "Forêts tropicales de plaine et forêts marécageuses." },
        threats: { id: "Perburuan, pembalakan, dan perusakan habitat.", en: "Hunting, logging, and habitat destruction.", nl: "Jacht, houtkap en habitatvernietiging.", de: "Jagd, Holzeinschlag und Lebensraumzerstörung.", fr: "Chasse, exploitation forestière et destruction de l'habitat." },
        fireRisk: { id: "Kebakaran dapat merusak area mencari makan di permukaan tanah serta tempat berlindung hutan.", en: "Fires can destroy ground-feeding areas and forest shelter.", nl: "Branden kunnen voedselgronden op de bodem en beschutting in het bos vernielen.", de: "Brände können Nahrungsgründe am Boden und Schutz im Wald zerstören.", fr: "Les incendies peuvent détruire ses zones d'alimentation au sol et ses abris." },
        photos: [IMG + "victoria_pigeon_1.jpg", IMG + "victoria_pigeon_2.jpg"]
      },
      {
        cat: "birds",
        name: { id: "7. Rajawali Papua (New Guinea Harpy Eagle)", en: "7. New Guinea Harpy Eagle", nl: "7. Nieuw-Guinese Harpij-arend", de: "7. Papuaadler", fr: "7. Harpie de Nouvelle-Guinée" },
        sci: "Harpyopsis novaeguineae",
        status: { id: "Rentan (Vulnerable / VU)", en: "Vulnerable (VU)", nl: "Kwetsbaar (VU)", de: "Gefährdet (VU)", fr: "Vulnérable (VU)" },
        dist: { id: "New Guinea, termasuk Papua Indonesia.", en: "New Guinea, including Indonesian Papua.", nl: "Nieuw-Guinea, inclusief Indonesisch Papoea.", de: "Neuguinea, einschließlich Indonesisch-Papua.", fr: "Nouvelle-Guinée, y compris la Papouasie indonésienne." },
        hab: { id: "Hutan tropis dataran rendah dan pegunungan.", en: "Tropical lowland and mountain forests.", nl: "Tropische laagland- en bergbossen.", de: "Tropische Tiefland- und Bergwälder.", fr: "Forêts tropicales de plaine et de montagne." },
        threats: { id: "Hilangnya habitat, perburuan, dan gangguan hutan.", en: "Habitat loss, hunting, and forest disturbance.", nl: "Habitatverlies, jacht en verstoring van bossen.", de: "Lebensraumverlust, Jagd und Waldstörung.", fr: "Perte d'habitat, chasse et perturbation des forêts." },
        fireRisk: { id: "Kebakaran dapat mengurangi wilayah berburu di hutan dan populasi mangsanya.", en: "Fires can reduce its forest hunting grounds and prey populations.", nl: "Branden verkleinen zijn jachtgebied in het bos en de prooidierstand.", de: "Brände reduzieren seine Jagdreviere im Wald und Beutebestände.", fr: "Les feux réduisent ses terrains de chasse forestiers et ses proies." },
        photos: [IMG + "harpy_eagle_1.jpg", IMG + "harpy_eagle_2.jpg"]
      },
      {
        cat: "birds",
        name: { id: "8. Cenderawasih Kuning Besar", en: "8. Greater Bird-of-Paradise", nl: "8. Grote Paradijsvogel", de: "8. Großer Paradiesvogel", fr: "8. Paradisier grand-émeraude" },
        sci: "Paradisaea apoda",
        status: { id: "Risiko Rendah (Least Concern / LC)", en: "Least Concern (LC)", nl: "Minst zorgwekkend (LC)", de: "Nicht gefährdet (LC)", fr: "Préoccupation mineure (LC)" },
        dist: { id: "Papua bagian selatan dan barat daya serta pulau sekitarnya, termasuk Papua Indonesia.", en: "Southern and southwestern New Guinea and nearby islands, including Indonesian Papua.", nl: "Zuid- en zuidwest-Nieuw-Guinea en nabijgelegen eilanden, inclusief Indonesisch Papoea.", de: "Süd- und Südwest-Neuguinea samt Inseln, einschließlich Indonesisch-Papua.", fr: "Sud et sud-ouest de la Nouvelle-Guinée et îles voisines, dont la Papouasie indonésienne." },
        hab: { id: "Hutan tropis dataran rendah.", en: "Lowland tropical forests.", nl: "Tropische laaglandbossen.", de: "Tropische Tieflandwälder.", fr: "Forêts tropicales de basse altitude." },
        threats: { id: "Konversi hutan, pembalakan, dan perburuan.", en: "Forest conversion, logging, and hunting.", nl: "Bosomzetting, houtkap en jacht.", de: "Waldumwandlung, Holzeinschlag und Jagd.", fr: "Conversion forestière, abattage et chasse." },
        fireRisk: { id: "Kebakaran hutan dapat menghancurkan arena tarian (display), area bersarang, dan habitat makan.", en: "Forest fires can destroy display sites, nesting areas, and feeding habitats.", nl: "Bosbranden kunnen baltsplaatsen, nestgebieden en voedselhabitats vernietigen.", de: "Waldbrände können Balzplätze, Brutgebiete und Nahrungshabitate zerstören.", fr: "Les incendies peuvent détruire les sites de parade, de nidification et d'alimentation." },
        photos: [IMG + "bird_of_paradise_1.jpg", IMG + "bird_of_paradise_2.jpg"]
      },
      {
        cat: "other",
        name: { id: "9. Kasuari Gelambir Ganda", en: "9. Southern Cassowary", nl: "9. Helmkasuaris", de: "9. Helmkasuar", fr: "9. Casoar à casque" },
        sci: "Casuarius casuarius",
        status: { id: "Risiko Rendah (Least Concern / LC)", en: "Least Concern (LC)", nl: "Minst zorgwekkend (LC)", de: "Nicht gefährdet (LC)", fr: "Préoccupation mineure (LC)" },
        dist: { id: "Papua (New Guinea) dan Australia timur laut.", en: "New Guinea and northeastern Australia.", nl: "Nieuw-Guinea en Noordoost-Australië.", de: "Neuguinea und Nordostaustralien.", fr: "Nouvelle-Guinée et nord-est de l'Australie." },
        hab: { id: "Hutan hujan tropis dan vegetasi rapat.", en: "Tropical rainforests and dense vegetation.", nl: "Tropische regenwouden en dichte vegetatie.", de: "Tropische Regenwälder und dichte Vegetation.", fr: "Forêts tropicales humides et végétation dense." },
        threats: { id: "Hilangnya habitat, kecelakaan lalu lintas, perburuan, dan konflik dengan manusia.", en: "Habitat loss, road accidents, hunting, and human conflict.", nl: "Habitatverlies, verkeersongevallen, jacht en conflicten met mensen.", de: "Lebensraumverlust, Verkehrsunfälle, Jagd und Mensch-Tier-Konflikte.", fr: "Perte d'habitat, collisions routières, chasse et conflits humains." },
        fireRisk: { id: "Kebakaran dapat memusnahkan pohon penghasil buah serta area mencari makan di lantai hutan.", en: "Fires can destroy fruit-bearing trees and forest-floor feeding areas.", nl: "Branden vernietigen vruchtdragende bomen en foerageerplekken op de bosbodem.", de: "Brände zerstören fruchttragende Bäume und Nahrungsflächen am Waldboden.", fr: "Les feux peuvent détruire les arbres fruitiers et les zones de nourrissage au sol." },
        photos: [IMG + "cassowary_1.jpg", IMG + "cassowary_2.jpg"]
      },
      {
        cat: "other",
        name: { id: "10. Nuri Kepala Hitam", en: "10. Black-capped Lory", nl: "10. Zwartkaplori", de: "10. Frauenlori", fr: "10. Lori à calotte noire" },
        sci: "Lorius lory",
        status: { id: "Risiko Rendah (Least Concern / LC)", en: "Least Concern (LC)", nl: "Minst zorgwekkend (LC)", de: "Nicht gefährdet (LC)", fr: "Préoccupation mineure (LC)" },
        dist: { id: "New Guinea, termasuk Papua Indonesia.", en: "New Guinea, including Indonesian Papua.", nl: "Nieuw-Guinea, inclusief Indonesisch Papoea.", de: "Neuguinea, einschließlich Indonesisch-Papua.", fr: "Nouvelle-Guinée, y compris la Papouasie indonésienne." },
        hab: { id: "Hutan tropis.", en: "Tropical forests.", nl: "Tropische bossen.", de: "Tropische Wälder.", fr: "Forêts tropicales." },
        threats: { id: "Degradasi habitat dan penangkapan satwa liar.", en: "Habitat degradation and wildlife capture.", nl: "Habitatdegradatie en vangst van wilde dieren.", de: "Lebensraumverlust und Wildtierfang.", fr: "Dégradation de l'habitat et capture d'animaux sauvages." },
        fireRisk: { id: "Kebakaran dapat mengurangi pohon berbunga dan berbuah yang menjadi sumber pakannya.", en: "Fires can reduce flowering and fruiting trees that provide food.", nl: "Branden verminderen bloeiende en vruchtdragende bomen als voedselbron.", de: "Brände reduzieren blühende und fruchttragende Nahrungsbäume.", fr: "Les feux réduisent les arbres à fleurs et à fruits qui le nourrissent." },
        photos: [IMG + "black_capped_lory_1.jpg", IMG + "black_capped_lory_2.jpg"]
      }
    ]
  };

  var DOC1_TEXT = {
    id: {
      kicker: "Laporan Konservasi Global & Nasional · 2026",
      title: "Indonesia Peringkat 1 Dunia untuk Jumlah Spesies Satwa Terancam Punah Terbanyak pada 2026",
      lead: "Menurut IUCN Red List 2026, Indonesia menempati peringkat ke-1 di dunia di antara negara-negara dengan jumlah spesies satwa terancam punah tertinggi, yakni total 1.370 spesies.",
      top10Title: "10 Negara Teratas dengan Spesies Satwa Terancam Terbanyak (2026)",
      top10Sub: "Indonesia menempati peringkat ke-1 di dunia.",
      top10Cols: ["Peringkat", "Negara", "Jumlah Spesies"],
      top10Source: "Sumber: IUCN Red List 2026, dilaporkan oleh GoodStats pada 7 Agustus 2026.",
      breakdownTitle: "Rincian Spesies Satwa Terancam Punah di Indonesia",
      breakdownCols: ["Kelompok Satwa", "Jumlah Spesies"],
      rhinoSectionTitle: "Perbandingan Lima Spesies Badak di Dunia",
      rhinoCompareCols: ["Karakteristik", "Badak Putih", "Badak Hitam", "Badak India", "Badak Jawa", "Badak Sumatera"],
      rhinoCompareRows: [
        ["Benua", "Afrika", "Afrika", "Asia", "Asia", "Asia"],
        ["Jumlah cula", "2", "2", "1", "1", "2"],
        ["Ukuran tubuh", "Terbesar", "Sedang", "Sangat besar", "Sedang", "Terkecil"],
        ["Kulit", "Tebal, abu-abu", "Abu-abu", "Tebal, berlipat", "Tebal, berlipat", "Berambut, cokelat kemerahan"],
        ["Habitat utama", "Padang rumput", "Sabana", "Padang rumput dan lahan basah", "Hutan tropis", "Hutan tropis"],
        ["Status konservasi", "Hampir Terancam", "Kritis (CR)", "Rentan (VU)", "Kritis (CR)", "Kritis (CR)"]
      ],
      rhinoPopTitle: "Perkiraan Populasi Badak Global (2025)",
      rhinoPopCols: ["No.", "Spesies Badak", "Perkiraan Populasi"],
      rhinoDiffTitle: "Perbedaan Kelima Spesies Badak yang Masih Hidup",
      rhinoDiffLead: "Terdapat 5 spesies badak yang masih hidup di dunia, terbagi menjadi dua kelompok berdasarkan sebaran geografisnya: badak Afrika dan badak Asia.",
      orangSectionTitle: "Perbandingan Tiga Spesies Orangutan",
      orangCompareCols: ["Karakteristik", "Sumatera", "Kalimantan", "Tapanuli"],
      orangCompareRows: [
        ["Nama ilmiah", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Lokasi", "Sumatera", "Kalimantan (Borneo)", "Batang Toru, Sumatera"],
        ["Warna rambut", "Oranye-kemerahan", "Cokelat kemerahan tua", "Oranye kayu manis"],
        ["Bentuk tubuh", "Lebih ramping", "Lebih kekar", "Mirip Sumatera"],
        ["Ciri wajah", "Wajah lebih tirus", "Wajah lebih lebar", "Bantalan pipi menonjol pada jantan dewasa"],
        ["Habitat", "Hutan hujan tropis", "Hutan hujan tropis", "Hutan hujan pegunungan"],
        ["Status konservasi", "Kritis (CR)", "Kritis (CR)", "Kritis (CR)"]
      ],
      orangThreatsTitle: "Mengapa Orangutan Terancam Punah?",
      orangThreats: [
        "Deforestasi: Hutan dibuka untuk pertanian, perkebunan, dan infrastruktur.",
        "Perkebunan kelapa sawit: Habitat hutan alami dialihfungsikan menjadi perkebunan.",
        "Perburuan ilegal: Orangutan kerap diburu atau dibunuh saat berkonflik.",
        "Perdagangan satwa ilegal: Bayi orangutan ditangkap dan dijual sebagai hewan peliharaan.",
        "Kebakaran hutan: Kebakaran menghancurkan habitat alami dan sumber pakannya.",
        "Fragmentasi habitat: Hutan terpecah menjadi petak kecil sehingga menyulitkan mencari makan dan pasangan."
      ],
      rescueCarryTitle: "Upaya Penyelamatan Satwa Terdampak Kebakaran Hutan",
      rescueCarrySub: "Tim penyelamat gabungan bersama petugas medis melakukan evakuasi satwa liar dari kawasan hutan yang terbakar.",
      papuaTitle: "Satwa Endemik dan Terancam Punah di Indonesia: Wilayah Papua (2026)",
      papuaLead1: "Papua adalah salah satu kawasan dengan keanekaragaman hayati terkaya di Indonesia. Selain Sumatera dan Kalimantan, Papua menjadi rumah bagi satwa unik seperti kanguru pohon, ekidna, kasuari, burung cenderawasih, nuri raja, dan mambruk.",
      papuaLead2: "Pada 2026, kebakaran hutan dan lahan (Karhutla) menjadi ancaman serius bagi satwa Papua, terutama di Papua Selatan, Merauke, Taman Nasional Wasur, dan Taman Nasional Lorentz.",
      papuaEndemicNote: "Satwa-satwa berikut merupakan spesies asli Pulau Papua (New Guinea), termasuk Papua Indonesia. Sebagian di antaranya endemik bagi kawasan Papua secara keseluruhan.",
      papuaCats: { mammals: "A. Mamalia", birds: "B. Burung", other: "C. Satwa Penting Papua Lainnya" },
      papuaImpactTitle: "Dampak Terdokumentasi Kebakaran Hutan 2026 di Papua",
      papuaImpactDesc: "Dokumentasi fotografi lapangan memperlihatkan kobaran kebakaran hutan serta kabut asap pekat yang menyelimuti kawasan sekitar permukiman dan ekosistem satwa.",
      papuaImpactPhotos: [
        { src: IMG + "papua_fire_flames.jpg", title: "Kebakaran Hutan di Kawasan Papua", sub: "Kobaran api melanda tegakan hutan yang menjadi habitat satwa endemik." },
        { src: IMG + "papua_fire_map.jpg", title: "Kabut Asap Pekat Kebakaran Hutan & Lahan", sub: "Dokumentasi foto kabut asap tebal akibat kebakaran hutan dan lahan di Indonesia." }
      ]
    },
    en: {
      kicker: "Global & National Conservation Report · 2026",
      title: "Indonesia Ranks 1st in the World for the Highest Number of Threatened Animal Species in 2026",
      lead: "According to the IUCN Red List 2026, Indonesia ranks 1st worldwide among countries with the highest number of threatened animal species, with a total of 1,370 species.",
      top10Title: "Top 10 Countries with the Most Threatened Animal Species in 2026",
      top10Sub: "Indonesia ranks 1st worldwide.",
      top10Cols: ["Rank", "Country", "Number of Species"],
      top10Source: "Source: IUCN Red List 2026, reported by GoodStats on August 7, 2026.",
      breakdownTitle: "Breakdown of Threatened Animal Species in Indonesia",
      breakdownCols: ["Animal Group", "Number of Species"],
      rhinoSectionTitle: "Comparison of the Five Rhino Species",
      rhinoCompareCols: ["Characteristics", "White Rhino", "Black Rhino", "Indian Rhino", "Javan Rhino", "Sumatran Rhino"],
      rhinoCompareRows: [
        ["Continent", "Africa", "Africa", "Asia", "Asia", "Asia"],
        ["Number of horns", "2", "2", "1", "1", "2"],
        ["Body size", "Largest", "Medium", "Very large", "Medium", "Smallest"],
        ["Skin", "Thick, grey", "Grey", "Thick, folded", "Thick, folded", "Hairy, reddish-brown"],
        ["Main habitat", "Grasslands", "Savannas", "Grasslands and wetlands", "Tropical forests", "Tropical forests"],
        ["Conservation status", "Near Threatened", "Critically Endangered", "Vulnerable", "Critically Endangered", "Critically Endangered"]
      ],
      rhinoPopTitle: "Estimated Global Rhino Population (2025)",
      rhinoPopCols: ["No.", "Rhino Species", "Estimated Population"],
      rhinoDiffTitle: "Differences Between All Rhinoceros Species in the World",
      rhinoDiffLead: "There are 5 living rhinoceros species in the world, divided into two groups based on their geographical distribution: African rhinos and Asian rhinos.",
      orangSectionTitle: "Comparison of the Three Orangutan Species",
      orangCompareCols: ["Characteristics", "Sumatran", "Bornean", "Tapanuli"],
      orangCompareRows: [
        ["Scientific name", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Location", "Sumatra", "Borneo", "Batang Toru, Sumatra"],
        ["Fur colour", "Orange-red", "Dark reddish-brown", "Cinnamon-orange"],
        ["Body shape", "Slender", "Stockier", "Similar to Sumatran"],
        ["Facial features", "Narrow face", "Broad face", "Prominent cheek pads in adult males"],
        ["Habitat", "Tropical rainforest", "Tropical rainforest", "Mountain rainforest"],
        ["Conservation status", "Critically Endangered", "Critically Endangered", "Critically Endangered"]
      ],
      orangThreatsTitle: "Why Are Orangutans Endangered?",
      orangThreats: [
        "Deforestation: Forests are cleared for agriculture, plantations, and infrastructure.",
        "Palm oil plantations: Natural forest habitats are converted into plantations.",
        "Illegal hunting: Orangutans are sometimes hunted or killed.",
        "Illegal wildlife trade: Baby orangutans are captured and sold as pets.",
        "Forest fires: Fires destroy their natural habitats and food sources.",
        "Habitat fragmentation: Forests become separated into smaller areas, making it harder to find food and mates."
      ],
      rescueCarryTitle: "Wildlife Rescue Response During Forest Fires",
      rescueCarrySub: "Field veterinarians and forestry rangers evacuating injured wildlife from fire-affected forest areas.",
      papuaTitle: "Endemic and Endangered Wildlife in Indonesia: Papua Region (2026)",
      papuaLead1: "Papua is one of Indonesia's richest biodiversity regions. Besides Sumatra and Kalimantan, Papua is home to many unique animals, including tree kangaroos, echidnas, cassowaries, birds of paradise, parrots, and crowned pigeons.",
      papuaLead2: "In 2026, forest and land fires (Karhutla) have become a serious concern for Papua's wildlife, particularly in South Papua, Merauke, Wasur National Park, and Lorentz National Park.",
      papuaEndemicNote: "The following species are native to New Guinea, including Indonesian Papua. Some are endemic to New Guinea as a whole rather than exclusively to Indonesia.",
      papuaCats: { mammals: "A. Mammals", birds: "B. Birds", other: "C. Other Important Papua Wildlife" },
      papuaImpactTitle: "Documented Impact of the 2026 Fires in Papua",
      papuaImpactDesc: "Field photography documents active wildfire fronts alongside thick smoke haze enveloping surrounding forests, communities, and wildlife habitats.",
      papuaImpactPhotos: [
        { src: IMG + "papua_fire_flames.jpg", title: "Forest Fires in Papua Region", sub: "Active wildfire burning across forested wildlife habitats in Papua." },
        { src: IMG + "papua_fire_map.jpg", title: "Dense Wildfire Smoke & Haze Pollution", sub: "Photograph documenting heavy smoke haze from forest and land fires in Indonesia." }
      ]
    },
    nl: {
      kicker: "Wereldwijd & Nationaal Natuurrapport · 2026",
      title: "Indonesië Staat Wereldwijd op Nr. 1 voor Bedreigde Diersoorten in 2026",
      lead: "Volgens de IUCN Red List 2026 staat Indonesië wereldwijd op de 1e plaats wat betreft het hoogste aantal bedreigde diersoorten, met in totaal 1.370 soorten.",
      top10Title: "Top 10 Landen met de Meeste Bedreigde Diersoorten (2026)",
      top10Sub: "Indonesië staat wereldwijd op plaats 1.",
      top10Cols: ["Rang", "Land", "Aantal Soorten"],
      top10Source: "Bron: IUCN Red List 2026, gemeld door GoodStats op 7 augustus 2026.",
      breakdownTitle: "Verdeling van Bedreigde Diersoorten in Indonesië",
      breakdownCols: ["Diergroep", "Aantal Soorten"],
      rhinoSectionTitle: "Vergelijking van de Vijf Neushoornsoorten",
      rhinoCompareCols: ["Kenmerken", "Witte Neushoorn", "Zwarte Neushoorn", "Indische Neushoorn", "Javaanse Neushoorn", "Sumatraanse Neushoorn"],
      rhinoCompareRows: [
        ["Continent", "Afrika", "Afrika", "Azië", "Azië", "Azië"],
        ["Aantal hoorns", "2", "2", "1", "1", "2"],
        ["Lichaamsgrootte", "Grootste", "Middelgroot", "Zeer groot", "Middelgroot", "Kleinste"],
        ["Huid", "Dik, grijs", "Grijs", "Dik, geplooid", "Dik, geplooid", "Behaard, roodbruin"],
        ["Belangrijkste habitat", "Graslanden", "Savannes", "Graslanden en moerassen", "Tropische bossen", "Tropische bossen"],
        ["Beschermingsstatus", "Gevoelig (NT)", "Ernstig bedreigd (CR)", "Kwetsbaar (VU)", "Ernstig bedreigd (CR)", "Ernstig bedreigd (CR)"]
      ],
      rhinoPopTitle: "Geschatte Wereldwijde Neushoornpopulatie (2025)",
      rhinoPopCols: ["Nr.", "Neushoornsoort", "Geschatte Populatie"],
      rhinoDiffTitle: "Verschillen Tussen Alle Neushoornsoorten ter Wereld",
      rhinoDiffLead: "Er leven 5 neushoornsoorten in de wereld, verdeeld in twee groepen op basis van geografie: Afrikaanse en Aziatische neushoorns.",
      orangSectionTitle: "Vergelijking van de Drie Orang-oetansoorten",
      orangCompareCols: ["Kenmerken", "Sumatraans", "Borneos", "Tapanuli"],
      orangCompareRows: [
        ["Wetenschappelijke naam", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Locatie", "Sumatra", "Borneo", "Batang Toru, Sumatra"],
        ["Vachtkleur", "Oranje-rood", "Donker roodbruin", "Kaneeloranje"],
        ["Lichaamsbouw", "Slanker", "Steviger", "Vergelijkbaar met Sumatraans"],
        ["Gezichtskenmerken", "Smaller gezicht", "Breder gezicht", "Opvallende wangflappen bij volwassen mannetjes"],
        ["Habitat", "Tropisch regenwoud", "Tropisch regenwoud", "Bergregenwoud"],
        ["Beschermingsstatus", "Ernstig bedreigd (CR)", "Ernstig bedreigd (CR)", "Ernstig bedreigd (CR)"]
      ],
      orangThreatsTitle: "Waarom Zijn Orang-oetans Bedreigd?",
      orangThreats: [
        "Ontbossing: Bossen worden gekapt voor landbouw, plantages en infrastructuur.",
        "Palmolieplantages: Natuurlijke oerwouden maken plaats voor monocultuurplantages.",
        "Illegale jacht: Orang-oetans worden soms gedood bij conflicten.",
        "Illegale dierenhandel: Jonge orang-oetans worden gevangen voor de handel.",
        "Bosbranden: Vuur vernietigt hun natuurlijke leefgebied en voedselbronnen.",
        "Habitatversnippering: Bossen raken opgedeeld, wat voedselzoeken en voortplanting bemoeilijkt."
      ],
      rescueCarryTitle: "Reddingsactie bij Bosbranden",
      rescueCarrySub: "Dierenartsen en boswachters evacueren wilde dieren uit door brand getroffen bosgebieden.",
      papuaTitle: "Endemische en Bedreigde Fauna in Indonesië: Regio Papoea (2026)",
      papuaLead1: "Papoea behoort tot de meest biodiverse regio's van Indonesië en herbergt unieke diersoorten zoals boomkangoeroes, mierenegels, kasuarissen, paradijsvogels, papegaaien en kroonduiven.",
      papuaLead2: "In 2026 vormen bos- en landbranden (Karhutla) een ernstige bedreiging voor de fauna in Papoea, met name in Zuid-Papoea, Merauke en de nationale parken Wasur en Lorentz.",
      papuaEndemicNote: "De onderstaande soorten zijn inheems op Nieuw-Guinea, waaronder Indonesisch Papoea. Sommige zijn endemisch voor het gehele eiland Nieuw-Guinea.",
      papuaCats: { mammals: "A. Zoogdieren", birds: "B. Vogels", other: "C. Overige Belangrijke Fauna van Papoea" },
      papuaImpactTitle: "Gedocumenteerde Impact van de Branden in Papoea (2026)",
      papuaImpactDesc: "Veldfotografie toont actieve bosbranden en dichte rooknevel boven omliggende bossen, nederzettingen en leefgebieden.",
      papuaImpactPhotos: [
        { src: IMG + "papua_fire_flames.jpg", title: "Bosbrand in Papoea", sub: "Brandende bossen in leefgebieden van endemische fauna." },
        { src: IMG + "papua_fire_map.jpg", title: "Dichte Rook en Nevel door Bosbranden", sub: "Foto van zware rooknevel veroorzaakt door bos- en landbranden in Indonesië." }
      ]
    },
    de: {
      kicker: "Globaler & Nationaler Naturschutzbericht · 2026",
      title: "Indonesien Belegt 2026 Weltweit Platz 1 bei Bedrohten Tierarten",
      lead: "Laut der Roten Liste der IUCN 2026 steht Indonesien weltweit an 1. Stelle bei der Zahl bedrohter Tierarten, mit insgesamt 1.370 Arten.",
      top10Title: "Top 10 Länder mit den Meisten Bedrohten Tierarten (2026)",
      top10Sub: "Indonesien liegt weltweit auf Platz 1.",
      top10Cols: ["Rang", "Land", "Artenzahl"],
      top10Source: "Quelle: IUCN Red List 2026, berichtet von GoodStats am 7. August 2026.",
      breakdownTitle: "Aufschlüsselung der Bedrohten Tierarten in Indonesien",
      breakdownCols: ["Tiergruppe", "Artenzahl"],
      rhinoSectionTitle: "Vergleich der Fünf Nashornarten",
      rhinoCompareCols: ["Merkmale", "Breitmaulnashorn", "Spitzmaulnashorn", "Panzernashorn", "Javanashorn", "Sumatra-Nashorn"],
      rhinoCompareRows: [
        ["Kontinent", "Afrika", "Afrika", "Asien", "Asien", "Asien"],
        ["Anzahl Hörner", "2", "2", "1", "1", "2"],
        ["Körpergröße", "Größtes", "Mittel", "Sehr groß", "Mittel", "Kleinstes"],
        ["Haut", "Dick, grau", "Grau", "Dick, gefaltet", "Dick, gefaltet", "Behaart, rotbraun"],
        ["Hauptlebensraum", "Grasland", "Savannen", "Grasland & Feuchtgebiete", "Tropische Wälder", "Tropische Wälder"],
        ["Schutzstatus", "Potenziell gefährdet", "Vom Aussterben bedroht", "Gefährdet", "Vom Aussterben bedroht", "Vom Aussterben bedroht"]
      ],
      rhinoPopTitle: "Geschätzte Weltweite Nashornpopulation (2025)",
      rhinoPopCols: ["Nr.", "Nashornart", "Geschätzter Bestand"],
      rhinoDiffTitle: "Unterschiede Zwischen Allen Nashornarten der Welt",
      rhinoDiffLead: "Weltweit gibt es noch 5 lebende Nashornarten, unterteilt nach geografischer Verbreitung in afrikanische und asiatische Nashörner.",
      orangSectionTitle: "Vergleich der Drei Orang-Utan-Arten",
      orangCompareCols: ["Merkmale", "Sumatra", "Borneo", "Tapanuli"],
      orangCompareRows: [
        ["Wissenschaftlicher Name", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Verbreitung", "Sumatra", "Borneo", "Batang Toru, Sumatra"],
        ["Fellfarbe", "Orangerot", "Dunkel rotbraun", "Zimtorange"],
        ["Körperbau", "Schlanker", "Kräftiger", "Ähnlich Sumatra"],
        ["Gesichtsmerkmale", "Schmales Gesicht", "Breites Gesicht", "Ausgeprägte Backenwülste bei Männchen"],
        ["Lebensraum", "Tropischer Regenwald", "Tropischer Regenwald", "Bergregenwald"],
        ["Schutzstatus", "Vom Aussterben bedroht", "Vom Aussterben bedroht", "Vom Aussterben bedroht"]
      ],
      orangThreatsTitle: "Warum Sind Orang-Utans Bedroht?",
      orangThreats: [
        "Abholzung: Wälder weichen Landwirtschaft, Plantagen und Infrastruktur.",
        "Palmölplantagen: Natürliche Regenwälder werden in Monokulturen umgewandelt.",
        "Illegale Jagd: Orang-Utans werden bei Landnutzungskonflikten getötet.",
        "Illegaler Wildtierhandel: Jungtiere werden als Haustiere gefangen.",
        "Waldbrände: Feuer vernichten Lebensräume und Nahrungsbäume.",
        "Lebensraumfragmentierung: Isolierte Waldstücke erschweren Nahrungssuche und Paarung."
      ],
      rescueCarryTitle: "Rettungseinsatz bei Waldbränden",
      rescueCarrySub: "Tierärzte und Naturschutzteams bergen Wildtiere aus brandgeschädigten Waldgebieten.",
      papuaTitle: "Endemische und Bedrohte Tierwelt in Indonesien: Region Papua (2026)",
      papuaLead1: "Papua zählt zu den artenreichsten Regionen Indonesiens und beherbergt einzigartige Tiere wie Baumkängurus, Langschnabeligel, Kasuare, Paradiesvögel, Papageien und Krontauben.",
      papuaLead2: "Im Jahr 2026 stellen Wald- und Landbrände (Karhutla) eine ernste Gefahr für Papuas Tierwelt dar, insbesondere in Süd-Papua, Merauke sowie den Nationalparks Wasur und Lorentz.",
      papuaEndemicNote: "Die folgenden Arten sind auf Neuguinea heimisch, einschließlich Indonesisch-Papua. Einige kommen endemisch auf ganz Neuguinea vor.",
      papuaCats: { mammals: "A. Säugetiere", birds: "B. Vögel", other: "C. Weitere Wichtige Tierarten Papuas" },
      papuaImpactTitle: "Dokumentierte Auswirkungen der Brände 2026 in Papua",
      papuaImpactDesc: "Feldfotografien dokumentieren aktive Waldbrände sowie dichten Rauchdunst über umliegenden Wäldern und Lebensräumen.",
      papuaImpactPhotos: [
        { src: IMG + "papua_fire_flames.jpg", title: "Waldbrand in Papua", sub: "Brände bedrohen wertvolle Waldhabitate endemischer Tierarten." },
        { src: IMG + "papua_fire_map.jpg", title: "Dichter Rauch und Dunst durch Waldbrände", sub: "Fotografie dichten Rauchdunstes durch Wald- und Landbrände in Indonesien." }
      ]
    },
    fr: {
      kicker: "Rapport Mondial & National sur la Conservation · 2026",
      title: "L'Indonésie 1re au Monde pour le Nombre d'Espèces Animales Menacées en 2026",
      lead: "Selon la Liste rouge de l'UICN 2026, l'Indonésie se classe 1re au monde parmi les pays comptant le plus grand nombre d'espèces animales menacées, avec un total de 1 370 espèces.",
      top10Title: "Top 10 des Pays avec le Plus d'Espèces Animales Menacées (2026)",
      top10Sub: "L'Indonésie occupe le 1er rang mondial.",
      top10Cols: ["Rang", "Pays", "Nombre d'espèces"],
      top10Source: "Source : Liste rouge UICN 2026, rapportée par GoodStats le 7 août 2026.",
      breakdownTitle: "Répartition des Espèces Animales Menacées en Indonésie",
      breakdownCols: ["Groupe animal", "Nombre d'espèces"],
      rhinoSectionTitle: "Comparaison des Cinq Espèces de Rhinocéros",
      rhinoCompareCols: ["Caractéristiques", "Rhinocéros blanc", "Rhinocéros noir", "Rhinocéros indien", "Rhinocéros de Java", "Rhinocéros de Sumatra"],
      rhinoCompareRows: [
        ["Continent", "Afrique", "Afrique", "Asie", "Asie", "Asie"],
        ["Nombre de cornes", "2", "2", "1", "1", "2"],
        ["Taille", "Le plus grand", "Moyen", "Très grand", "Moyen", "Le plus petit"],
        ["Peau", "Épaisse, grise", "Grise", "Épaisse, plissée", "Épaisse, plissée", "Poilue, brun rougeâtre"],
        ["Habitat principal", "Prairies", "Savanes", "Prairies et zones humides", "Forêts tropicales", "Forêts tropicales"],
        ["Statut", "Quasi menacé", "En danger critique", "Vulnérable", "En danger critique", "En danger critique"]
      ],
      rhinoPopTitle: "Population Mondiale Estimée de Rhinocéros (2025)",
      rhinoPopCols: ["N°", "Espèce de rhinocéros", "Population estimée"],
      rhinoDiffTitle: "Différences Entre Toutes les Espèces de Rhinocéros",
      rhinoDiffLead: "Il existe 5 espèces de rhinocéros vivantes dans le monde, réparties en deux groupes géographiques : les rhinocéros d'Afrique et ceux d'Asie.",
      orangSectionTitle: "Comparaison des Trois Espèces d'Orangs-outans",
      orangCompareCols: ["Caractéristiques", "Sumatra", "Bornéo", "Tapanuli"],
      orangCompareRows: [
        ["Nom scientifique", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Localisation", "Sumatra", "Bornéo", "Batang Toru, Sumatra"],
        ["Couleur du pelage", "Orange-roux", "Brun rougeâtre foncé", "Orange cannelle"],
        ["Morphologie", "Plus élancé", "Plus trapu", "Similaire à Sumatra"],
        ["Traits faciaux", "Visage étroit", "Visage large", "Disques jugaux proéminents chez le mâle"],
        ["Habitat", "Forêt tropicale humide", "Forêt tropicale humide", "Forêt tropicale de montagne"],
        ["Statut", "En danger critique", "En danger critique", "En danger critique"]
      ],
      orangThreatsTitle: "Pourquoi les Orangs-outans Sont-ils Menacés ?",
      orangThreats: [
        "Déforestation : Forêts défrichées pour l'agriculture, les plantations et les infrastructures.",
        "Plantations de palmiers à huile : Conversion des forêts naturelles en plantations.",
        "Braconnage : Des orangs-outans sont tués lors de conflits humains–faune.",
        "Trafic illégal : Les bébés sont capturés et vendus comme animaux de compagnie.",
        "Feux de forêt : Les incendies détruisent leurs abris et ressources alimentaires.",
        "Fragmentation : Les forêts morcelées limitent l'alimentation et la reproduction."
      ],
      rescueCarryTitle: "Intervention de Sauvetage lors des Incendies",
      rescueCarrySub: "Équipes vétérinaires et agents forestiers évacuant la faune des forêts incendiées.",
      papuaTitle: "Faune Endémique et Menacée en Indonésie : Région Papouasie (2026)",
      papuaLead1: "La Papouasie figure parmi les régions les plus riches en biodiversité d'Indonésie, abritant kangourous arboricoles, échidnés, casoars, paradisiers, perroquets et gouras.",
      papuaLead2: "En 2026, les feux de forêt (Karhutla) menacent gravement la faune papoue, notamment en Papouasie du Sud, à Merauke et dans les parcs nationaux de Wasur et Lorentz.",
      papuaEndemicNote: "Les espèces suivantes sont originaires de Nouvelle-Guinée, y compris la Papouasie indonésienne. Certaines sont endémiques à l'ensemble de l'île.",
      papuaCats: { mammals: "A. Mammifères", birds: "B. Oiseaux", other: "C. Autre Faune Importante de Papouasie" },
      papuaImpactTitle: "Impact Documenté des Incendies de 2026 en Papouasie",
      papuaImpactDesc: "Les photographies de terrain documentent les feux de forêt actifs ainsi que l'épais brouillard de fumée recouvrant les zones forestières.",
      papuaImpactPhotos: [
        { src: IMG + "papua_fire_flames.jpg", title: "Feux de Forêt en Papouasie", sub: "Incendie actif détruisant les habitats forestiers de la faune endémique." },
        { src: IMG + "papua_fire_map.jpg", title: "Épaisse Fumée et Brume des Incendies", sub: "Photographie documentant la brume toxique des feux de forêt en Indonésie." }
      ]
    }
  };

  var DOC2_TEXT = {
    id: {
      kicker: "Ringkasan Dampak Kebakaran Hutan & Lahan · Januari–Agustus 2026",
      title: "4 Spesies Kunci Satwa Indonesia yang Terancam Kebakaran Hutan dan Lahan 2026",
      lead: "Kebakaran hutan dan lahan (Karhutla) bukan sekadar membakar tutupan hutan, melainkan memusnahkan ruang hidup satwa liar. Saat habitatnya terbakar, satwa kehilangan tempat berlindung, mencari makan, dan bertahan hidup.",
      summaryTitle: "Ringkasan Dampak (Januari–Agustus 2026)",
      summaryBody: "Data yang dihimpun Auriga Nusantara melalui MapBiomas Fire Indonesia menunjukkan kebakaran hutan dan lahan telah membakar 20.363 hektare habitat pada empat spesies ikonik sejak Januari hingga Agustus 2026. Harimau mencatat persentase terluas terdampak, disusul Orangutan, Badak, dan Gajah Sumatera.",
      tableCols: ["Spesies Kunci", "Habitat Terbakar (Ha)", "Persentase Terdampak", "Sebaran Habitat Utama"],
      tableRows: [
        ["Harimau Sumatera", "7,454 ha", "36.61%", "Sebagian besar di Pulau Sumatera"],
        ["Orangutan", "5,567 ha", "27.28%", "Mayoritas di Kalimantan, sebagian Sumatera (TNGL, TNBT)"],
        ["Badak", "4,028 ha", "19.78%", "Sumatera (TNGL, TNBBS, TNWK) & Kalimantan Timur (SM Kelian)"],
        ["Gajah Sumatera", "3,224 ha", "15.83%", "Sebagian besar di Pulau Sumatera"]
      ],
      chartTitle: "Grafik Dampak Habitat Terbakar",
      chartCaption: "Luas habitat terbakar per spesies kunci Januari–Agustus 2026.",
      chartData: {
        heading: "Dampak Habitat Terbakar per Spesies Satwa",
        sub: "Kehilangan Habitat Spesies Kunci Indonesia · Jan hingga Agu 2026",
        totalLabel: "Total Habitat Terbakar",
        totalValue: "20.363 ha",
        mostLabel: "Paling Terdampak",
        mostValue: "Harimau (36,6%)",
        scaleMax: 9000,
        ticks: ["0 ha", "1k ha", "2k ha", "3k ha", "4k ha", "5k ha", "6k ha", "7k ha", "8k ha", "9k ha"],
        bars: [
          { label: "Harimau", ha: 7454, valueText: "7.454 ha (36,61%)", color: "#2563eb" },
          { label: "Orangutan", ha: 5567, valueText: "5.567 ha (27,28%)", color: "#64748b" },
          { label: "Badak", ha: 4028, valueText: "4.028 ha (19,78%)", color: "#15803d" },
          { label: "Gajah Sumatera", ha: 3224, valueText: "3.224 ha (15,83%)", color: "#5b8e14" }
        ]
      },
      species: [
        {
          title: "1. Harimau (36,61% dari Habitat Terdampak)",
          captionTitle: "Harimau Sumatera",
          body: "Harimau mencatat luasan habitat terbakar terbesar di antara empat spesies ikonik: 7.454 hektare terbakar sepanjang Januari–Agustus 2026 (36,61%). Sebagian besar habitat harimau Indonesia berada di Pulau Sumatera.",
          photos: [IMG + "doc2_tiger.jpg", IMG + "doc4_wwf_tiger.jpg"],
          caption: "Harimau Sumatera di habitat hutan tropis. Sumber: World Wildlife Fund"
        },
        {
          title: "2. Orangutan (27,28% dari Habitat Terdampak)",
          captionTitle: "Orangutan Indonesia",
          body: "Kebakaran menghancurkan 5.567 hektare habitat orangutan (27,28%). Sebagian besar berada di Pulau Kalimantan, serta di Sumatera yaitu Taman Nasional Gunung Leuser (TNGL) dan Taman Nasional Bukit Tigapuluh (TNBT).",
          photos: [IMG + "doc2_orangutan.jpg", IMG + "doc4_sum_orang_1.jpg"],
          caption: "Orangutan di habitat hutan hujan. Sumber: Borneo Orangutan Survival Foundation"
        },
        {
          title: "3. Badak (19,78% dari Habitat Terdampak)",
          captionTitle: "Badak Sumatera",
          body: "Total 4.028 hektare habitat badak terbakar (19,78%), meliputi Taman Nasional Gunung Leuser (TNGL), Bukit Barisan Selatan (TNBBS), Way Kambas (TNWK) di Sumatera, serta Suaka Margasatwa Kelian di Kalimantan Timur.",
          photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
          caption: "Badak Sumatera di kawasan konservasi. Sumber: Kementerian Kehutanan"
        },
        {
          title: "4. Gajah Sumatera (15,83% dari Habitat Terdampak)",
          captionTitle: "Gajah Sumatera",
          body: "Kebakaran melanda 3.224 hektare habitat gajah Sumatera (15,83%). Pemetaan sebaran menunjukkan sebagian besar populasi gajah Sumatera bertahan di Pulau Sumatera.",
          photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"],
          caption: "Gajah Sumatera di habitat hutan. Sumber: haka.or.id"
        }
      ]
    },
    en: {
      kicker: "Wildfire Impact Report · January–August 2026",
      title: "4 Key Indonesian Wildlife Species Threatened by the 2026 Forest and Land Fires",
      lead: "Forest and land fires (Karhutla) do more than burn forest cover; they destroy wildlife living space. When their habitats burn, wild animals lose places to shelter, forage, and survive. Protecting habitats is vital to safeguarding Indonesia's iconic wildlife.",
      summaryTitle: "Impact Summary (January–August 2026)",
      summaryBody: "Data compiled by Auriga Nusantara via MapBiomas Fire Indonesia shows that forest and land fires burned 20,363 hectares of habitat across four iconic species from January to August 2026. Tigers recorded the largest burned share, followed by Orangutans, Rhinos, and Sumatran Elephants.",
      tableCols: ["Key Species", "Burned Habitat (Ha)", "Share of Total", "Primary Habitat Distribution"],
      tableRows: [
        ["Tiger", "7,454 ha", "36.61%", "Mostly on Sumatra Island"],
        ["Orangutan", "5,567 ha", "27.28%", "Mostly on Kalimantan, also Sumatra (TNGL, TNBT)"],
        ["Rhinoceros", "4,028 ha", "19.78%", "Sumatra (TNGL, TNBBS, TNWK) & East Kalimantan (SM Kelian)"],
        ["Sumatran Elephant", "3,224 ha", "15.83%", "Mostly on Sumatra Island"]
      ],
      chartTitle: "Burned Habitat Impact Chart",
      chartCaption: "Burned habitat area by key wildlife species (Jan–Aug 2026).",
      chartData: {
        heading: "Burned Habitat Impact by Wildlife Species",
        sub: "Indonesian Key Species Habitat Loss · Jan to Aug 2026",
        totalLabel: "Total Habitat Burned",
        totalValue: "20,363 ha",
        mostLabel: "Most Impacted",
        mostValue: "Tiger (36.6%)",
        scaleMax: 9000,
        ticks: ["0 ha", "1k ha", "2k ha", "3k ha", "4k ha", "5k ha", "6k ha", "7k ha", "8k ha", "9k ha"],
        bars: [
          { label: "Tiger", ha: 7454, valueText: "7,454 ha (36.61%)", color: "#2563eb" },
          { label: "Orangutan", ha: 5567, valueText: "5,567 ha (27.28%)", color: "#64748b" },
          { label: "Rhinoceros", ha: 4028, valueText: "4,028 ha (19.78%)", color: "#15803d" },
          { label: "Sumatran Elephant", ha: 3224, valueText: "3,224 ha (15.83%)", color: "#5b8e14" }
        ]
      },
      species: [
        {
          title: "1. Tiger (36.61% of Affected Habitat)",
          captionTitle: "Sumatran Tiger",
          body: "Tigers recorded the largest share of burned habitat among the four mapped iconic species: 7,454 hectares burned from January to August 2026 (36.61%). Most of Indonesia's tiger habitat lies on Sumatra Island.",
          photos: [IMG + "doc2_tiger.jpg", IMG + "doc4_wwf_tiger.jpg"],
          caption: "Tiger in tropical forest habitat. Source: World Wildlife Fund"
        },
        {
          title: "2. Orangutan (27.28% of Affected Habitat)",
          captionTitle: "Indonesian Orangutan",
          body: "Fires destroyed 5,567 hectares of orangutan habitat (27.28%). Most live on Kalimantan Island, while Sumatra habitats include Gunung Leuser National Park (TNGL) and Bukit Tigapuluh National Park (TNBT).",
          photos: [IMG + "doc2_orangutan.jpg", IMG + "doc4_sum_orang_1.jpg"],
          caption: "Orangutan in rainforest habitat. Source: Borneo Orangutan Survival Foundation"
        },
        {
          title: "3. Rhinoceros (19.78% of Affected Habitat)",
          captionTitle: "Sumatran Rhinoceros",
          body: "Burned rhinoceros habitat reached 4,028 hectares (19.78%), spanning Gunung Leuser (TNGL), Bukit Barisan Selatan (TNBBS), Way Kambas (TNWK) in Sumatra, and Kelian Wildlife Sanctuary in East Kalimantan.",
          photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
          caption: "Sumatran rhino in a conservation area. Source: Ministry of Forestry"
        },
        {
          title: "4. Sumatran Elephant (15.83% of Affected Habitat)",
          captionTitle: "Sumatran Elephant",
          body: "Fires affected 3,224 hectares of Sumatran elephant habitat (15.83%). Distribution mapping indicates most Sumatran elephant populations remain on Sumatra Island.",
          photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"],
          caption: "Sumatran elephant in forest habitat. Source: haka.or.id"
        }
      ]
    },
    nl: {
      kicker: "Rapport Bosbranden · Januari–Augustus 2026",
      title: "4 Belangrijke Indonesische Diersoorten Bedreigd door Bosbranden 2026",
      lead: "Bos- en landbranden (Karhutla) verbranden niet alleen bomen; ze vernietigen de leefruimte waar wilde dieren schuilen en voedsel zoeken.",
      summaryTitle: "Overzicht van de Impact (Januari–Augustus 2026)",
      summaryBody: "Uit gegevens van Auriga Nusantara via MapBiomas Fire Indonesia blijkt dat van januari tot augustus 2026 in totaal 20.363 hectare leefgebied van deze vier diersoorten is verbrand. Tijgers werden het zwaarst getroffen, gevolgd door orang-oetans, neushoorns en Sumatraanse olifanten.",
      tableCols: ["Sleutelsoort", "Verbrand Habitat (Ha)", "Aandeel Totaal", "Belangrijkste Verspreiding"],
      tableRows: [
        ["Tijger", "7,454 ha", "36.61%", "Voornamelijk op Sumatra"],
        ["Orang-oetan", "5,567 ha", "27.28%", "Voornamelijk op Kalimantan en Sumatra (TNGL, TNBT)"],
        ["Neushoorn", "4,028 ha", "19.78%", "Sumatra (TNGL, TNBBS, TNWK) & Oost-Kalimantan (SM Kelian)"],
        ["Sumatraanse Olifant", "3,224 ha", "15.83%", "Voornamelijk op Sumatra"]
      ],
      chartTitle: "Grafiek Verbrand Leefgebied",
      chartCaption: "Verbrand leefgebied per diersoort (jan–aug 2026).",
      chartData: {
        heading: "Impact Verbrand Leefgebied per Diersoort",
        sub: "Verlies Leefgebied Indonesische Sleutelsoorten · jan t/m aug 2026",
        totalLabel: "Totaal Verbrand Leefgebied",
        totalValue: "20.363 ha",
        mostLabel: "Zwaarst Getroffen",
        mostValue: "Tijger (36,6%)",
        scaleMax: 9000,
        ticks: ["0 ha", "1k ha", "2k ha", "3k ha", "4k ha", "5k ha", "6k ha", "7k ha", "8k ha", "9k ha"],
        bars: [
          { label: "Tijger", ha: 7454, valueText: "7.454 ha (36,61%)", color: "#2563eb" },
          { label: "Orang-oetan", ha: 5567, valueText: "5.567 ha (27,28%)", color: "#64748b" },
          { label: "Neushoorn", ha: 4028, valueText: "4.028 ha (19,78%)", color: "#15803d" },
          { label: "Sumatraanse Olifant", ha: 3224, valueText: "3.224 ha (15,83%)", color: "#5b8e14" }
        ]
      },
      species: [
        {
          title: "1. Tijger (36,61% van Getroffen Leefgebied)",
          captionTitle: "Sumatraanse Tijger",
          body: "Tijgers registreerden het grootste aandeel verbrand leefgebied: 7.454 hectare ging verloren tussen januari en augustus 2026, hoofdzakelijk op Sumatra.",
          photos: [IMG + "doc2_tiger.jpg", IMG + "doc4_wwf_tiger.jpg"],
          caption: "Tijger in tropisch bos. Bron: World Wildlife Fund"
        },
        {
          title: "2. Orang-oetan (27,28% van Getroffen Leefgebied)",
          captionTitle: "Indonesische Orang-oetan",
          body: "Branden verwoestten 5.567 hectare orang-oetanhabitat op Kalimantan en Sumatra (Gunung Leuser en Bukit Tigapuluh).",
          photos: [IMG + "doc2_orangutan.jpg", IMG + "doc4_sum_orang_1.jpg"],
          caption: "Orang-oetan in regenwoud. Bron: Borneo Orangutan Survival Foundation"
        },
        {
          title: "3. Neushoorn (19,78% van Getroffen Leefgebied)",
          captionTitle: "Sumatraanse Neushoorn",
          body: "In totaal verbrandde 4.028 hectare neushoornhabitat, verdeeld over Gunung Leuser (TNGL), Bukit Barisan Selatan (TNBBS), Way Kambas (TNWK) en SM Kelian.",
          photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
          caption: "Sumatraanse neushoorn in natuurreservaat. Bron: Ministerie van Bosbouw"
        },
        {
          title: "4. Sumatraanse Olifant (15,83% van Getroffen Leefgebied)",
          captionTitle: "Sumatraanse Olifant",
          body: "Bosbranden troffen 3.224 hectare leefgebied van de Sumatraanse olifant, die grotendeels op het eiland Sumatra leeft.",
          photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"],
          caption: "Sumatraanse olifant in het bos. Bron: haka.or.id"
        }
      ]
    },
    de: {
      kicker: "Schadensbilanz der Brände · Januar–August 2026",
      title: "4 Schlüsselarten Indonesiens durch Wald- und Landbrände 2026 Bedroht",
      lead: "Wald- und Landbrände (Karhutla) zerstören nicht nur die Walddecke, sondern auch die Lebensräume, in denen Wildtiere Schutz und Nahrung finden.",
      summaryTitle: "Auswirkungsbericht (Januar–August 2026)",
      summaryBody: "Daten von Auriga Nusantara über MapBiomas Fire Indonesia zeigen, dass von Januar bis August 2026 rund 20.363 Hektar Lebensraum dieser vier Tierarten verbrannten. Am stärksten betroffen waren Tiger, gefolgt von Orang-Utans, Nashörnern und Sumatra-Elefanten.",
      tableCols: ["Schlüsselart", "Verbranntes Habitat (Ha)", "Anteil Gesamtfläche", "Hauptverbreitung"],
      tableRows: [
        ["Tiger", "7,454 ha", "36.61%", "Überwiegend auf Sumatra"],
        ["Orang-Utan", "5,567 ha", "27.28%", "Meist auf Kalimantan sowie Sumatra (TNGL, TNBT)"],
        ["Nashorn", "4,028 ha", "19.78%", "Sumatra (TNGL, TNBBS, TNWK) & Ost-Kalimantan (SM Kelian)"],
        ["Sumatra-Elefant", "3,224 ha", "15.83%", "Überwiegend auf Sumatra"]
      ],
      chartTitle: "Diagramm Verbrannter Lebensräume",
      chartCaption: "Verbrannter Lebensraum nach Wildtierart (Jan–Aug 2026).",
      chartData: {
        heading: "Verbrannter Lebensraum nach Wildtierart",
        sub: "Lebensraumverlust Indonesischer Schlüsselarten · Jan bis Aug 2026",
        totalLabel: "Verbrannter Lebensraum Gesamt",
        totalValue: "20.363 ha",
        mostLabel: "Am Stärksten Betroffen",
        mostValue: "Tiger (36,6 %)",
        scaleMax: 9000,
        ticks: ["0 ha", "1k ha", "2k ha", "3k ha", "4k ha", "5k ha", "6k ha", "7k ha", "8k ha", "9k ha"],
        bars: [
          { label: "Tiger", ha: 7454, valueText: "7.454 ha (36,61%)", color: "#2563eb" },
          { label: "Orang-Utan", ha: 5567, valueText: "5.567 ha (27,28%)", color: "#64748b" },
          { label: "Nashorn", ha: 4028, valueText: "4.028 ha (19,78%)", color: "#15803d" },
          { label: "Sumatra-Elefant", ha: 3224, valueText: "3.224 ha (15,83%)", color: "#5b8e14" }
        ]
      },
      species: [
        {
          title: "1. Tiger (36,61% des Betroffenen Lebensraums)",
          captionTitle: "Sumatra-Tiger",
          body: "Von Januar bis August 2026 verbrannten 7.454 Hektar Tigerhabitat, der größte Anteil aller vier erfassten Arten, vor allem auf der Insel Sumatra.",
          photos: [IMG + "doc2_tiger.jpg", IMG + "doc4_wwf_tiger.jpg"],
          caption: "Tiger im Tropenwald. Quelle: World Wildlife Fund"
        },
        {
          title: "2. Orang-Utan (27,28% des Betroffenen Lebensraums)",
          captionTitle: "Indonesischer Orang-Utan",
          body: "Brände zerstörten 5.567 Hektar Orang-Utan-Lebensraum, vorwiegend auf Kalimantan sowie auf Sumatra in den Nationalparks Gunung Leuser (TNGL) und Bukit Tigapuluh (TNBT).",
          photos: [IMG + "doc2_orangutan.jpg", IMG + "doc4_sum_orang_1.jpg"],
          caption: "Orang-Utan im Regenwald. Quelle: Borneo Orangutan Survival Foundation"
        },
        {
          title: "3. Nashorn (19,78% des Betroffenen Lebensraums)",
          captionTitle: "Sumatra-Nashorn",
          body: "Insgesamt 4.028 Hektar Nashorn-Lebensraum wurden beschädigt, u. a. in TNGL, TNBBS, TNWK auf Sumatra und SM Kelian in Ost-Kalimantan.",
          photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
          caption: "Sumatra-Nashorn im Schutzgebiet. Quelle: Forstministerium"
        },
        {
          title: "4. Sumatra-Elefant (15,83% des Betroffenen Lebensraums)",
          captionTitle: "Sumatra-Elefant",
          body: "Brände betrafen 3.224 Hektar Lebensraum des Sumatra-Elefanten, dessen Population überwiegend auf der Insel Sumatra lebt.",
          photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"],
          caption: "Sumatra-Elefant im Waldhabitat. Quelle: haka.or.id"
        }
      ]
    },
    fr: {
      kicker: "Bilan des Incendies · Janvier–Août 2026",
      title: "4 Espèces Clés Indonésiennes Menacées par les Feux de Forêt en 2026",
      lead: "Les feux de forêt et de terre (Karhutla) ne détruisent pas seulement la couverture forestière : ils anéantissent l'espace vital où la faune s'abrite et se nourrit.",
      summaryTitle: "Synthèse de l'Impact (Janvier–Août 2026)",
      summaryBody: "Selon les données d'Auriga Nusantara via MapBiomas Fire Indonesia, les incendies ont brûlé 20 363 hectares d'habitat pour ces quatre espèces entre janvier et août 2026. Les tigres ont subi la plus grande part, suivis des orangs-outans, des rhinocéros et des éléphants de Sumatra.",
      tableCols: ["Espèce clé", "Habitat brûlé (Ha)", "Part du total", "Répartition principale"],
      tableRows: [
        ["Tigre", "7,454 ha", "36.61%", "Principalement sur l'île de Sumatra"],
        ["Orang-outan", "5,567 ha", "27.28%", "Principalement à Kalimantan et à Sumatra (TNGL, TNBT)"],
        ["Rhinocéros", "4,028 ha", "19.78%", "Sumatra (TNGL, TNBBS, TNWK) et Kalimantan Est (SM Kelian)"],
        ["Éléphant de Sumatra", "3,224 ha", "15.83%", "Principalement sur l'île de Sumatra"]
      ],
      chartTitle: "Graphique des Habitats Brûlés",
      chartCaption: "Superficie d'habitat brûlée par espèce clé (jan–août 2026).",
      chartData: {
        heading: "Impact des Habitats Brûlés par Espèce",
        sub: "Perte d'Habitat des Espèces Clés Indonésiennes · Jan à Août 2026",
        totalLabel: "Surface Totale Brûlée",
        totalValue: "20 363 ha",
        mostLabel: "Espèce la Plus Touchée",
        mostValue: "Tigre (36,6 %)",
        scaleMax: 9000,
        ticks: ["0 ha", "1k ha", "2k ha", "3k ha", "4k ha", "5k ha", "6k ha", "7k ha", "8k ha", "9k ha"],
        bars: [
          { label: "Tigre", ha: 7454, valueText: "7 454 ha (36,61 %)", color: "#2563eb" },
          { label: "Orang-outan", ha: 5567, valueText: "5 567 ha (27,28 %)", color: "#64748b" },
          { label: "Rhinocéros", ha: 4028, valueText: "4 028 ha (19,78 %)", color: "#15803d" },
          { label: "Éléphant de Sumatra", ha: 3224, valueText: "3 224 ha (15,83 %)", color: "#5b8e14" }
        ]
      },
      species: [
        {
          title: "1. Tigre (36,61 % de l'Habitat Touché)",
          captionTitle: "Tigre de Sumatra",
          body: "Entre janvier et août 2026, 7 454 hectares d'habitat du tigre ont brûlé, soit la plus forte proportion parmi les quatre espèces étudiées, majoritairement à Sumatra.",
          photos: [IMG + "doc2_tiger.jpg", IMG + "doc4_wwf_tiger.jpg"],
          caption: "Tigre dans son habitat forestier. Source : World Wildlife Fund"
        },
        {
          title: "2. Orang-outan (27,28 % de l'Habitat Touché)",
          captionTitle: "Orang-outan d'Indonésie",
          body: "Les incendies ont détruit 5 567 hectares d'habitat de l'orang-outan, principalement à Kalimantan et à Sumatra (parcs nationaux de Gunung Leuser et Bukit Tigapuluh).",
          photos: [IMG + "doc2_orangutan.jpg", IMG + "doc4_sum_orang_1.jpg"],
          caption: "Orang-outan en forêt tropicale. Source : Borneo Orangutan Survival Foundation"
        },
        {
          title: "3. Rhinocéros (19,78 % de l'Habitat Touché)",
          captionTitle: "Rhinocéros de Sumatra",
          body: "Au total, 4 028 hectares d'habitat du rhinocéros ont été touchés à Sumatra (TNGL, TNBBS, TNWK) et dans le sanctuaire de Kelian à Kalimantan Est.",
          photos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
          caption: "Rhinocéros de Sumatra en aire protégée. Source : Ministère des Forêts"
        },
        {
          title: "4. Éléphant de Sumatra (15,83 % de l'Habitat Touché)",
          captionTitle: "Éléphant de Sumatra",
          body: "Les feux ont affecté 3 224 hectares d'habitat de l'éléphant de Sumatra, dont la population est principalement concentrée sur l'île de Sumatra.",
          photos: [IMG + "doc2_elephant.jpg", IMG + "doc4_wwf_elephant.jpg"],
          caption: "Éléphant de Sumatra dans son habitat. Source : haka.or.id"
        }
      ]
    }
  };

  var FIRE_STORIES_COMMON = {
    sampurnaPhotos: [IMG + "fire_sampurna.jpg", IMG + "fire_kalimantan_rescue.jpg"],
    kalimantanPhotos: [IMG + "fire_kalimantan_smoke.jpg", IMG + "fire_kalimantan_haze.jpg"],
    motherBabyPhotos: [IMG + "fire_mother_baby_1.jpg", IMG + "fire_mother_baby_2.jpg"],
    novitaPhotos: [IMG + "fire_novita_care.jpg", IMG + "fire_novita_rescue.jpg"],
    ispaRescuePhotos: [IMG + "orangutan_rescue_vet.jpg", IMG + "orangutan_mother_baby.jpg"]
  };

  var FIRE_STORIES_TEXT = {
    id: {
      kicker: "Dampak Langsung Karhutla di Kalimantan · Kisah Penyelamatan",
      title: "Satwa Liar yang Terdampak Kebakaran Hutan dan Lahan",
      lead: "Kebakaran hutan dan lahan (Karhutla) tidak hanya menghanguskan pepohonan dan mengancam kesehatan manusia. Satwa liar di dalamnya turut menghadapi ancaman fatal mulai dari hilangnya habitat dan sumber pakan, luka bakar, hingga gangguan pernapasan akut akibat kabut asap.",
      sampurnaTitle: "1. Orangutan Sampurna & Upaya Evakuasi Medis di Kalimantan",
      sampurnaBody: [
        "Orangutan bernama Sampurna ditemukan dalam kondisi lemas dan mengalami sesak napas berat akibat paparan asap pekat kebakaran hutan, dan nyawanya tidak berhasil diselamatkan meski tim medis berupaya memberi bantuan oksigen (REUTERS/Willy Kurniawan).",
        "Titik api yang tersebar di berbagai wilayah Pulau Kalimantan bersama kabut asap pekat telah mengganggu kesehatan satwa dan warga, aktivitas masyarakat, serta keseimbangan ekosistem hutan (Reuters/Victor Fidelis Sentosa)."
      ],
      broaderTitle: "2. Dampak Luas Kebakaran Lahan di Kalimantan",
      broaderLead: "Titik api yang menyala dan kepulan asap di sekitar kawasan hutan serta pemukiman menunjukkan bagaimana karhutla menyebar melintasi bentang hutan hingga mengancam masyarakat dan ekosistem:",
      broaderBullets: [
        "Kesehatan masyarakat & satwa: Kabut asap membawa partikulat halus dan gas iritan yang memicu infeksi saluran pernapasan akut (ISPA), iritasi mata dan tenggorokan, serta memperburuk asma dan gangguan paru-paru.",
        "Aktivitas sosial & ekonomi: Penurunan jarak pandang mengganggu transportasi darat, sungai, dan udara, menunda jadwal sekolah, serta menurunkan produktivitas pekerja luar ruang.",
        "Lingkungan & ekosistem: Kebakaran merusak tutupan hutan dan lahan gambut, melepaskan emisi karbon dalam jumlah besar, serta menurunkan kualitas udara, air, dan tanah."
      ],
      motherTitle: "3. Momen Mengharukan: Bayi Orangutan Memeluk Erat Induknya",
      motherBody: "Rekaman penyelamatan di tengah kebakaran hutan memperlihatkan momen menyentuh saat seekor bayi orangutan memeluk erat induknya sambil menggenggam sehelai ranting berdaun hijau, sembari mendapatkan bantuan oksigen dari petugas medis.",
      novitaTitle: "4. Kisah Pilu Novita: Kehilangan 4 Jari Kaki Setelah Bertahan dari Karhutla",
      novitaBody: [
        "Jakarta, CNN Indonesia: Seekor orangutan bernama Novita mengalami luka bakar serius setelah terjebak kebakaran hutan dan lahan (karhutla) di kawasan Katune, Kelurahan Banturung, Kecamatan Bukit Batu, Palangka Raya, Kalimantan Tengah pada Sabtu (26/9). Meski berhasil dievakuasi tim gabungan Kemenhut (BKSDA Kalteng), BOSF Nyaru Menteng, dan TNI setelah dilaporkan warga pada 25 September, empat ruas jari kakinya tidak dapat diselamatkan akibat kerusakan jaringan.",
        "Saat ditemukan sendirian di atas pohon (berusia sekitar 4 tahun dengan berat 17 kg), Novita tetap berusaha bertahan di tengah kepungan api dan asap bahkan sempat membuat sarang perlindungan dalam kondisi terluka. Kini Novita menjalani perawatan intensif di Pusat Rehabilitasi Orangutan BOS Nyaru Menteng, dan kondisinya perlahan mulai membaik meski luka bakar parah pada tangan dan kakinya menjadi saksi perjuangannya bertahan hidup."
      ],
      ispaTitle: "5. 47 Orangutan di BOS Nyaru Menteng Mengalami ISPA Akibat Asap Karhutla",
      ispaBody: [
        "Jakarta, CNN Indonesia: Sebanyak 47 individu orangutan di pusat rehabilitasi Yayasan BOS Nyaru Menteng, Palangka Raya, Kalimantan Tengah dilaporkan mengalami infeksi saluran pernapasan akut (ISPA) akibat paparan asap karhutla. Koordinator Tim Dokter Hewan BOS Nyaru Menteng, drh Agus Fahroni, menyampaikan kondisi seluruh satwa relatif ringan dan terkendali dalam pemantauan intensif tim medis.",
        "Untuk mengantisipasi penurunan kondisi satwa yang tengah direhabilitasi sebelum dilepasliarkan, tim medis dan perawat satwa meningkatkan pengawasan serta pemeriksaan kesehatan berkala. Penanganan dilakukan dengan pemberian ramuan herbal alami, vitamin, serta kecukupan cairan guna mendukung pemulihan dan menjaga daya tahan tubuh orangutan selama terpapar kabut asap."
      ]
    },
    en: {
      kicker: "Kalimantan Fire Impact & Rescue Field Reports · 2026",
      title: "Wildlife Affected by Forest and Land Fires",
      lead: "Forest and land fires do not only scorch trees and threaten human health. Wildlife living within burning forests also face severe dangers, ranging from habitat and food source loss to burns and acute respiratory problems caused by dense smoke.",
      sampurnaTitle: "1. Orangutan Sampurna & Emergency Field Treatment in Kalimantan",
      sampurnaBody: [
        "The unfortunate orangutan Sampurna was found weak and suffering severe shortness of breath from dense wildfire smoke and could not be saved despite emergency oxygen support (Photo: REUTERS/Willy Kurniawan).",
        "Widespread fire hotspots across Kalimantan Island and persistent haze simultaneously disrupt wildlife survival, public health, community activities, and forest ecosystems (Reuters/Victor Fidelis Sentosa)."
      ],
      broaderTitle: "2. Broader Impacts of Land Fires in Kalimantan",
      broaderLead: "Glowing fire hotspots and rising smoke plumes near forests and built-up areas demonstrate how land fires spread across landscapes to reach nearby communities and wildlife habitats:",
      broaderBullets: [
        "Public health: Haze carries fine particulate matter and irritant gases that trigger acute respiratory infections (ISPA), eye and throat irritation, and worsen asthma and lung conditions.",
        "Social and economic activity: Reduced visibility disrupts land, river, and air transport, delays school schedules, and lowers outdoor worker productivity.",
        "Environment and ecosystems: Fires damage forest cover and peatlands, release large carbon emissions, and degrade air, water, and soil quality."
      ],
      motherTitle: "3. Poignant Rescue: Baby Orangutan Tightly Clinging to Its Mother",
      motherBody: "Field rescue documentation captures a poignant moment of a baby orangutan hugging its mother tightly while clutching a small leafy branch amid forest fires, receiving respiratory care alongside wildlife paramedics.",
      novitaTitle: "4. Heartbreaking: Novita the Orangutan Loses 4 Toe Segments After Surviving Karhutla",
      novitaBody: [
        "Jakarta, CNN Indonesia: A young orangutan named Novita (~4 years old, ~17 kg) suffered serious burns after being trapped by forest and land fires in Katune, Banturung Urban Village, Bukit Batu District, Palangka Raya, Central Kalimantan. First spotted by a witness on September 25 and evacuated on September 26 by BKSDA Central Kalimantan, BOSF Nyaru Menteng, and a TNI team, four toe segments could not be saved due to severe tissue necrosis and suspected stress self-mutilation.",
        "Holding out alone in a tree surrounded by fire and haze, the injured young orangutan even tried to survive by building a shelter nest. Novita is now receiving intensive veterinary care at the BOS Nyaru Menteng Orangutan Rehabilitation Center, where her condition is slowly showing recovery progress."
      ],
      ispaTitle: "5. 47 Orangutans at BOS Nyaru Menteng Suffer Respiratory Infections (ISPA) from Fire Smoke",
      ispaBody: [
        "Jakarta, CNN Indonesia: A total of 47 orangutans at the BOS Nyaru Menteng Foundation rehabilitation center in Palangka Raya developed acute respiratory tract infections (ISPA) due to karhutla smoke exposure. Chief Veterinarian drh Agus Fahroni confirmed that all cases remain mild and carefully managed by the veterinary team.",
        "To prevent health deterioration among orangutans undergoing rehabilitation prior to wild release, caretakers and veterinarians conduct periodic health monitoring and treat affected animals with herbal remedies, vitamins, and sufficient hydration to sustain immune resilience."
      ]
    },
    nl: {
      kicker: "Bosbranden op Kalimantan & Reddingsverslagen · 2026",
      title: "Wilde Dieren Getroffen door Bos- en Landbranden",
      lead: "Bos- en landbranden verschroeien niet alleen bomen en bedreigen niet alleen de volksgezondheid. Ook wilde dieren worden geconfronteerd met verlies van voedsel en leefgebied, brandwonden en ernstige ademhalingsproblemen door dichte rook.",
      sampurnaTitle: "1. Orang-oetan Sampurna & Noodhulp op Kalimantan",
      sampurnaBody: [
        "De orang-oetan Sampurna werd gevonden met ernstige ademnood door dichte brandrook en kon ondanks toegediende zuurstof niet worden gered (Foto: REUTERS/Willy Kurniawan).",
        "Brandhaarden verspreid over Kalimantan en dikke nevel verstoren zowel het voortbestaan van wilde dieren als gezondheid, dagelijkse activiteiten en ecosystemen (Reuters/Victor Fidelis Sentosa)."
      ],
      broaderTitle: "2. Bredere Gevolgen van Landbranden op Kalimantan",
      broaderLead: "Gloeiende brandhaarden en opstijgende rookpluimen nabij nederzettingen laten zien hoe landbranden zich over boslandschappen verspreiden:",
      broaderBullets: [
        "Volksgezondheid: Rook bevat fijnstof en irriterende gassen die acute luchtweginfecties (ISPA), oog- en keelklachten en verergering van astma en longziekten veroorzaken.",
        "Sociale en economische activiteit: Beperkt zicht verstoort transport over land, rivieren en in de lucht, vertraagt schoolroosters en verlaagt buitenproductiviteit.",
        "Milieu en ecosystemen: Branden vernietigen bosbedekking en veengronden, stoten grote hoeveelheden koolstof uit en tasten lucht-, water- en bodemkwaliteit aan."
      ],
      motherTitle: "3. Ontroerend Moment: Baby Orang-oetan Klemt Zich Vast aan Moeder",
      motherBody: "Opnamen tijdens een reddingsactie tonen een baby orang-oetan die zich stevig vastklampt aan haar moeder terwijl zij een klein bladtakje vasthoudt te midden van de rook, waarna medische zuurstofzorg wordt verleend.",
      novitaTitle: "4. Hartverscheurend: Orang-oetan Novita Verliest 4 Tenen na Bosbranden",
      novitaBody: [
        "Jakarta, CNN Indonesia: De jonge orang-oetan Novita (~4 jaar oud, ~17 kg) liep ernstige brandwonden op in het gebied Katune bij Palangka Raya, Midden-Kalimantan. Na melding op 25 september werd zij op 26 september geëvacueerd door BKSDA Midden-Kalimantan, BOSF Nyaru Menteng en een TNI-team; vier teenkootjes gingen helaas verloren door ernstige brandwonden en weefselsterfte.",
        "Ondanks haar verwondingen bouwde Novita een schuilnest hoog in een boom te midden van vuur en rook. Zij krijgt nu intensieve zorg in revalidatiecentrum BOS Nyaru Menteng, waar haar herstel langzaam vooruitgang toont."
      ],
      ispaTitle: "5. 47 Orang-oetans bij BOS Nyaru Menteng Krijgen Luchtweginfectie (ISPA) door Rook",
      ispaBody: [
        "Jakarta, CNN Indonesia: In totaal 47 orang-oetans in het revalidatiecentrum van Stichting BOS Nyaru Menteng in Palangka Raya liepen milde acute luchtweginfecties (ISPA) op door karhutla-rook. Hoofddierenarts drh Agus Fahroni gaf aan dat alle dieren onder intensief toezicht blijven.",
        "Dierenartsen en verzorgers voeren periodieke gezondheidscontroles uit en behandelen de dieren met kruidenmiddelen, vitaminen en extra vocht om hun weerstand op peil te houden voordat zij terugkeren naar het wild."
      ]
    },
    de: {
      kicker: "Waldbrände auf Kalimantan & Rettungsberichte · 2026",
      title: "Durch Wald- und Landbrände Betroffene Wildtiere",
      lead: "Wald- und Landbrände versengen nicht nur Bäume und gefährden Menschen. Auch Wildtiere erleiden neben dem Verlust von Nahrung und Lebensraum schwere Verbrennungen und akute Atemwegserkrankungen durch Rauch.",
      sampurnaTitle: "1. Orang-Utan Sampurna & Notfallrettung auf Kalimantan",
      sampurnaBody: [
        "Der Orang-Utan Sampurna wurde geschwächt mit schwerer Atemnot durch dichten Waldbrandrauch gefunden und konnte trotz Sauerstoffversorgung nicht gerettet werden (Foto: REUTERS/Willy Kurniawan).",
        "Verbreitete Feuerherde auf Kalimantan und dichter Rauch beeinträchtigen Wildtiere, Gesundheit, Alltag und empfindliche Waldökosysteme gleichermaßen (Reuters/Victor Fidelis Sentosa)."
      ],
      broaderTitle: "2. Weitreichende Folgen der Landbrände auf Kalimantan",
      broaderLead: "Glühende Brandherde und aufsteigende Rauchwolken nahe Siedlungen zeigen, wie sich Landbrände über Waldlandschaften ausbreiten:",
      broaderBullets: [
        "Öffentliche Gesundheit: Rauch enthält Feinstaub und Reizgase, die akute Atemwegsinfektionen (ISPA), Augen- und Halsreizungen sowie Asthma und Lungenschäden verschlimmern.",
        "Soziale und wirtschaftliche Aktivität: Geringe Sicht stört Land-, Fluss- und Luftverkehr, verzögert Schulabläufe und mindert die Arbeitsleistung im Freien.",
        "Umwelt und Ökosysteme: Brände zerstören Wälder und Torfmoore, setzen hohe Kohlenstoffemissionen frei und verschlechtern Luft-, Wasser- und Bodenqualität."
      ],
      motherTitle: "3. Bewegender Moment: Orang-Utan-Baby Klammert Sich an Seine Mutter",
      motherBody: "Rettungsaufnahmen dokumentieren ein Orang-Utan-Jungtier, das sich eng an seine Mutter klammert und einen kleinen belaubten Zweig festhält, während Einsatzkräfte es medizinisch mit Sauerstoff versorgen.",
      novitaTitle: "4. Erschütternd: Orang-Utan Novita Verliert 4 Zehenglieder nach Waldbrand",
      novitaBody: [
        "Jakarta, CNN Indonesia: Die rund vier Jahre alte Orang-Utan-Dame Novita (ca. 17 kg) erlitt schwere Verbrennungen in Katune bei Palangka Raya, Zentral-Kalimantan. Am 25. September gesichtet und am 26. September von BKSDA, BOSF Nyaru Menteng und dem TNI-Team evakuiert, verlor sie vier geschädigte Zehenglieder durch Gewebenekrose.",
        "Umgeben von Feuer und Rauch baute das verletzte Tier noch allein ein Schutznest im Baum. Novita wird im Rehabilitationszentrum BOS Nyaru Menteng intensivmedizinisch betreut und zeigt erste Fortschritte bei der Genesung."
      ],
      ispaTitle: "5. 47 Orang-Utans bei BOS Nyaru Menteng Erkranken durch Rauch an ISPA",
      ispaBody: [
        "Jakarta, CNN Indonesia: Insgesamt 47 Orang-Utans im Rehabilitationszentrum BOS Nyaru Menteng in Palangka Raya entwickelten leichte akute Atemwegsinfektionen (ISPA) durch Karhutla-Rauch. Cheftierarzt drh Agus Fahroni bestätigte, dass alle Tiere unter ärztlicher Kontrolle stabil sind.",
        "Das Team verstärkte regelmäßige Gesundheitskontrollen und verabreicht pflanzliche Heilmittel, Vitamine sowie ausreichend Flüssigkeit, um das Immunsystem während der Rauchbelastung vor der Auswilderung zu stärken."
      ]
    },
    fr: {
      kicker: "Incendies à Kalimantan & Rapports de Sauvetage · 2026",
      title: "Faune Sauvage Touchée par les Feux de Forêt et de Terre",
      lead: "Les feux de forêt ne ravagent pas seulement les arbres et la santé humaine. Les animaux sauvages subissent la perte d'habitat et de nourriture, des brûlures graves et des troubles respiratoires aigus causés par la fumée.",
      sampurnaTitle: "1. L'Orang-outan Sampurna & Intervention Médicale à Kalimantan",
      sampurnaBody: [
        "L'orang-outan Sampurna a été retrouvé affaibli en détresse respiratoire à cause d'une épaisse fumée et n'a malheureusement pas survécu malgré les soins d'urgence (Photo : REUTERS/Willy Kurniawan).",
        "Les foyers d'incendie et la brume toxique à Kalimantan affectent la faune, la santé publique, les activités humaines et les écosystèmes forestiers (Reuters/Victor Fidelis Sentosa)."
      ],
      broaderTitle: "2. Impacts Généraux des Incendies à Kalimantan",
      broaderLead: "Les foyers actifs et les panaches de fumée près des zones habitées illustrent la propagation rapide des incendies :",
      broaderBullets: [
        "Santé publique : La brume transporte particules fines et gaz irritants provoquant des infections respiratoires aiguës (ISPA), irritations oculaires et aggravation de l'asthme.",
        "Activités sociales et économiques : La visibilité réduite perturbe les transports terrestres, fluviaux et aériens, les écoles et le travail en extérieur.",
        "Environnement et écosystèmes : Les feux détruisent la forêt et les tourbières, libèrent d'importantes émissions de carbone et dégradent air, eau et sols."
      ],
      motherTitle: "3. Moment Bouleversant : Un Bébé Orang-outan S'accroche à Sa Mère",
      motherBody: "Les équipes de secours ont documenté un bébé orang-outan enlaçant étroitement sa mère tout en serrant un rameau feuillu au milieu de l'incendie, avant de recevoir de l'oxygène.",
      novitaTitle: "4. Bouleversant : Novita Perd 4 Phalanges d'Orteils Après Avoir Survécu aux Feux",
      novitaBody: [
        "Jakarta, CNN Indonésie : Jeune orang-outan d'environ 4 ans (17 kg), Novita a subi de graves brûlures dans la zone de Katune à Palangka Raya, Kalimantan central. Repérée le 25 septembre et évacuée le 26 septembre par la BKSDA, BOSF Nyaru Menteng et une équipe de l'armée (TNI), quatre phalanges d'orteils n'ont pu être sauvées en raison des brûlures.",
        "Encerclée par les flammes et la fumée, elle s'est réfugiée dans un nid construit dans un arbre malgré ses blessures. Elle reçoit aujourd'hui des soins intensifs au centre de réhabilitation BOS Nyaru Menteng et progresse lentement."
      ],
      ispaTitle: "5. 47 Orangs-outans à BOS Nyaru Menteng Souffrent d'Infections Respiratoires (ISPA)",
      ispaBody: [
        "Jakarta, CNN Indonésie : Au centre BOS Nyaru Menteng de Palangka Raya, 47 orangs-outans ont contracté des infections respiratoires aiguës légères (ISPA) liées à la fumée des feux de forêt. Le vétérinaire en chef drh Agus Fahroni a indiqué que leur état reste maîtrisé.",
        "L'équipe médicale a renforcé les contrôles réguliers et administre remèdes à base de plantes, vitamines et hydratation pour soutenir l'immunité des animaux avant leur retour à la vie sauvage."
      ]
    }
  };

  var DOC4_COMMON = {
    coverImg: IMG + "doc4_cover_wildlife.jpg",
    sumatranRhinoPhotos: [IMG + "doc4_sum_rhino_4.jpg", IMG + "doc4_sum_rhino_1.jpg"],
    javanRhinoPhotos: [IMG + "doc4_jav_rhino_3.jpg", IMG + "doc4_jav_rhino_4.jpg"],
    sumOrangPhotos: [IMG + "doc4_sum_orang_1.jpg", IMG + "doc4_sum_orang_2.jpg"],
    borOrangPhotos: [IMG + "doc4_bor_orang_1.jpg", IMG + "doc4_bor_orang_2.jpg"],
    tapOrangPhotos: [IMG + "doc4_tap_orang_1.jpg", IMG + "doc4_tap_orang_2.jpg"],
    komodoPhotos: [
      IMG + "komodo_real_1.jpg",
      IMG + "komodo_real_2.jpg"
    ],
    ecoOrangPhotos: [IMG + "doc4_eco_orangutan.jpg", IMG + "doc4_sum_orang_2.jpg"],
    ecoRhinoPhotos: [IMG + "doc4_eco_rhino.jpg", IMG + "doc4_jav_rhino_3.jpg"],
    ecoKomodoPhotos: [
      IMG + "komodo_real_3.jpg",
      IMG + "komodo_real_4.jpg"
    ],
    wwfTerrestrialPairs: [
      {
        name: { id: "1. Harimau Sumatera (CR)", en: "1. Sumatran Tiger (CR)", nl: "1. Sumatraanse Tijger (CR)", de: "1. Sumatra-Tiger (CR)", fr: "1. Tigre de Sumatra (CR)" },
        photos: [IMG + "doc4_wwf_tiger.jpg", IMG + "doc4_ex_tiger.jpg"]
      },
      {
        name: { id: "2. Orangutan Sumatera & Kalimantan (CR)", en: "2. Sumatran & Bornean Orangutan (CR)", nl: "2. Sumatraanse & Borneose Orang-oetan (CR)", de: "2. Sumatra- & Borneo-Orang-Utan (CR)", fr: "2. Orang-outan de Sumatra & Bornéo (CR)" },
        photos: [IMG + "bor_orang_kin_1.jpg", IMG + "doc4_ex_orangutan.jpg"]
      },
      {
        name: { id: "3. Gajah Sumatera (CR)", en: "3. Sumatran Elephant (CR)", nl: "3. Sumatraanse Olifant (CR)", de: "3. Sumatra-Elefant (CR)", fr: "3. Éléphant de Sumatra (CR)" },
        photos: [IMG + "doc4_wwf_elephant.jpg", IMG + "doc4_ex_elephant.jpg"]
      },
      {
        name: { id: "4. Badak Jawa & Sumatera (CR)", en: "4. Javan & Sumatran Rhino (CR)", nl: "4. Javaanse & Sumatraanse Neushoorn (CR)", de: "4. Java- & Sumatra-Nashorn (CR)", fr: "4. Rhinocéros de Java & Sumatra (CR)" },
        photos: [IMG + "doc4_wwf_rhino.jpg", IMG + "doc4_ex_javan_rhino.jpg"]
      },
      {
        name: { id: "5. Anoa & Babirusa Sulawesi (EN & VU)", en: "5. Sulawesi Anoa & Babirusa (EN & VU)", nl: "5. Anoa & Babiroesa (EN & VU)", de: "5. Anoa & Hirscheber (EN & VU)", fr: "5. Anoa & Babiroussa (EN & VU)" },
        photos: [IMG + "doc4_wwf_anoa.jpg", IMG + "doc4_wwf_babirusa.jpg"]
      }
    ],
    marinePhotos: [
      { src: IMG + "whale_shark_wild.jpg", name: { id: "Hiu Paus", en: "Whale Shark", nl: "Walvishaai", de: "Walhai", fr: "Requin-baleine" }, sub: "Rhincodon typus · Endangered" },
      { src: IMG + "doc4_wwf_manta.jpg", name: { id: "Pari Manta", en: "Manta Ray", nl: "Mantarog", de: "Mantarochen", fr: "Raie manta" }, sub: "Mobula birostris & M. alfredi · Endangered / VU" },
      { src: IMG + "doc4_wwf_mahakam_dolphin.jpg", name: { id: "Pesut Mahakam", en: "Mahakam Irrawaddy Dolphin", nl: "Mahakam Irrawaddydolfijn", de: "Mahakam-Irawadidelfin", fr: "Dauphin de l'Irrawaddy (Mahakam)" }, sub: "Orcaella brevirostris · Critically Endangered" }
    ],
    turtleSpecies: [
      { src: IMG + "turtle_green.jpg", title: { id: "1. Penyu Hijau", en: "1. Green Sea Turtle", nl: "1. Soepschildpad", de: "1. Suppenschildkröte", fr: "1. Tortue verte" }, sub: "Chelonia mydas · Endangered" },
      { src: IMG + "doc4_wwf_turtles_chart.jpg", title: { id: "2. Penyu Sisik", en: "2. Hawksbill Sea Turtle", nl: "2. Karetschildpad", de: "2. Echte Karettschildkröte", fr: "2. Tortue imbriquée" }, sub: "Eretmochelys imbricata · Critically Endangered" },
      { src: IMG + "turtle_leatherback.jpg", title: { id: "3. Penyu Belimbing", en: "3. Leatherback Sea Turtle", nl: "3. Lederschildpad", de: "3. Lederschildkröte", fr: "3. Tortue luth" }, sub: "Dermochelys coriacea · Vulnerable" },
      { src: IMG + "turtle_olive_ridley.jpg", title: { id: "4. Penyu Lekang", en: "4. Olive Ridley Sea Turtle", nl: "4. Warana", de: "4. Oliv-Bastardschildkröte", fr: "4. Tortue olivâtre" }, sub: "Lepidochelys olivacea · Vulnerable" },
      { src: IMG + "turtle_loggerhead.jpg", title: { id: "5. Penyu Tempayan", en: "5. Loggerhead Sea Turtle", nl: "5. Onechte Karetschildpad", de: "5. Unechte Karettschildkröte", fr: "5. Tortue caouanne" }, sub: "Caretta caretta · Vulnerable" },
      { src: IMG + "turtle_flatback_alt.jpg", title: { id: "6. Penyu Pipih", en: "6. Flatback Sea Turtle", nl: "6. Platrugschildpad", de: "6. Wallriffschildkröte", fr: "6. Tortue à dos plat" }, sub: "Natator depressus · Data Deficient / Endemic Sahul" },
      { src: IMG + "turtle_kemps_ridley.jpg", title: { id: "7. Penyu Lekang Kempi", en: "7. Kemp's Ridley Sea Turtle", nl: "7. Kemps Zeeschildpad", de: "7. Atlantik-Bastardschildkröte", fr: "7. Tortue de Kemp" }, sub: "Lepidochelys kempii · Critically Endangered" }
    ],
    turtlesChart: IMG + "doc4_wwf_turtles_chart.jpg"
  };

  var DOC4_TEXT = {
    id: {
      kicker: "Ensiklopedia Konservasi · Satwa Langka & Endemik Indonesia",
      title: "Satwa Langka & Endemik Indonesia: Populasi, Peran Ekosistem & Spesies Payung (2026)",
      lead: "Panduan menyeluruh mengenai Badak Sumatera & Jawa, tiga spesies Orangutan, Komodo, dampak ekologis jika spesies kunci punah, serta spesies payung prioritas WWF-Indonesia di darat dan laut.",
      coverTitle: "Lanskap Hutan Hujan Tropis Habitat Satwa Endemik Indonesia",
      coverCaption: "Foto udara Ekosistem Hutan Hujan Taman Nasional Gunung Leuser, benteng penting satwa endemik Indonesia.",
      rhinoTitle: "Badak Sumatera & Badak Jawa (Populasi Gabungan < 100 Ekor)",
      rhinoLead: "Baik Badak Sumatera maupun Badak Jawa berstatus Kritis (Critically Endangered / CR) dengan total populasi liar gabungan kurang dari 100 ekor. Menurut laporan State of the Rhino 2026 (International Rhino Foundation), populasi Badak Jawa diperkirakan sekitar 50 ekor sedangkan Badak Sumatera sekitar 34–47 ekor.",
      sumRhinoTitle: "1. Badak Sumatera (Dicerorhinus sumatrensis)",
      sumRhinoCapTitle: "Badak Sumatera (Dicerorhinus sumatrensis)",
      sumRhinoDesc: "Spesies badak terkecil dan paling primitif yang masih hidup, satu-satunya badak berambut lebat. Setelah dinyatakan punah di alam liar Malaysia pada 2015, Indonesia menjadi benteng terakhirnya (TN Gunung Leuser, Way Kambas, Bukit Barisan Selatan, serta populasi kecil di Kalimantan).",
      sumRhinoDriversTitle: "Pemicu Utama Kepunahan:",
      sumRhinoDrivers: [
        "Fragmentasi populasi: Individu terisolasi di kantong-kantong hutan kecil sehingga sulit bertemu dan berkembang biak alami.",
        "Gangguan reproduksi: Betina yang terlalu lama tidak kawin rentan mengalami kista atau tumor saluran reproduksi.",
        "Perburuan & hilangnya habitat: Perburuan cula dan deforestasi terus menyusutkan wilayah jelajahnya."
      ],
      javRhinoTitle: "2. Badak Jawa (Rhinoceros sondaicus)",
      javRhinoCapTitle: "Badak Jawa (Rhinoceros sondaicus)",
      javRhinoDesc: "Dahulu tersebar luas dari India hingga Asia Tenggara, kini seluruh populasi global Badak Jawa hanya bertahan di satu lokasi: Taman Nasional Ujung Kulon, Banten. Kamera jebak mencatat beberapa kelahiran baru pada 2026, namun populasi ini mengalami tekanan berat akibat perburuan pada 2019–2023.",
      javRhinoDrivers: [
        "Kerentanan satu habitat: Seluruh populasi berada di satu semenanjung yang rawan tsunami Gunung Anak Krakatau dan wabah penyakit menular.",
        "Perburuan liar: Sindikat memburu puluhan individu sebelum jaringan mereka dibongkar penegak hukum.",
        "Kompetisi pakan: Tumbuhan invasif palem langkap (Arenga obtusifolia) mendesak tumbuhan pakan asli badak di Ujung Kulon."
      ],
      rhinoCompareCols: ["Ciri / Aspek", "Badak Sumatera", "Badak Jawa"],
      rhinoCompareRows: [
        ["Nama Ilmiah", "Dicerorhinus sumatrensis", "Rhinoceros sondaicus"],
        ["Status IUCN", "Kritis (Critically Endangered / CR)", "Kritis (Critically Endangered / CR)"],
        ["Estimasi Populasi (2026)", "34–47 individu", "Sekitar 50 individu (47 terkonfirmasi)"],
        ["Jumlah Cula", "2 cula (depan lebih panjang dari belakang)", "1 cula (umumnya hanya pada jantan)"],
        ["Panjang Cula", "Depan: 15–25 cm; Belakang: ~10 cm", "Rata-rata 20–25 cm"],
        ["Berat Tubuh", "500–900 kg (badak terkecil)", "900–2.300 kg"],
        ["Tinggi Bahu", "1,1–1,45 meter", "1,4–1,7 meter"],
        ["Panjang Tubuh", "2,4–3,1 meter", "3,0–4,0 meter"],
        ["Kulit & Rambut", "Cokelat kemerahan, berambut lebat, lipatan kulit tipis", "Abu-abu gelap, tanpa rambut, lipatan kulit tebal bak zirah"],
        ["Sebaran Habitat", "Sumatera (Leuser, Way Kambas, BBS) & Kalimantan", "Eksklusif di Taman Nasional Ujung Kulon, Banten"],
        ["Penangkaran", "Ya (Suaka Rhino Sumatera di Way Kambas)", "Tidak ada di kebun binatang; hanya area konservasi semi-alami (JRSCA)"]
      ],
      lawTitle: "Status Konservasi Resmi & Kerangka Perlindungan Hukum",
      lawCols: ["Lembaga / Kerangka", "Status (Badak Sumatera & Jawa)", "Makna & Dampak Hukum"],
      lawRows: [
        ["IUCN Red List (Global)", "Critically Endangered (CR)", "Menghadapi risiko kepunahan amat tinggi di alam liar dalam waktu dekat (terdaftar CR sejak 1996)."],
        ["CITES (Perdagangan Internasional)", "Appendix I", "Segala perdagangan komersial lintas negara (hewan hidup, cula, maupun bagian tubuh) dilarang keras."],
        ["Hukum Nasional Indonesia", "Satwa Dilindungi", "Dilindungi UU No. 5 Tahun 1990 (dan perubahannya) serta Permen LHK P.106/2018 dengan ancaman penjara berat dan denda tinggi."]
      ],
      orangTitle: "Tiga Spesies Orangutan di Indonesia (Semua Berstatus Kritis)",
      orangLead: "Indonesia adalah satu-satunya negara di dunia yang menjadi rumah bagi seluruh tiga spesies orangutan, termasuk Orangutan Tapanuli, kera besar paling langka di Bumi dengan kurang dari 800 individu tersisa.",
      orangCards: [
        {
          title: "1. Orangutan Sumatera (Pongo abelii)",
          captionTitle: "Orangutan Sumatera (Pongo abelii)",
          desc: "Hidup di bagian utara Sumatera (terutama Ekosistem Leuser di Aceh dan Sumatera Utara). Survei Kementerian Kehutanan 2026 memperkirakan populasi sekitar 11.694 individu (rentang ~11.700–13.800).",
          bullets: [
            "Ciri utama: Rambut panjang jingga-kemerahan cerah, wajah lebih tirus berjanggut dan berkumis pada jantan maupun betina, bantalan pipi datar berbulu halus putih pada jantan dewasa.",
            "Perilaku: Hampir sepenuhnya hidup di atas pohon (arboreal) dan lebih sosial dibanding orangutan Kalimantan."
          ],
          photos: DOC4_COMMON.sumOrangPhotos
        },
        {
          title: "2. Orangutan Kalimantan (Pongo pygmaeus)",
          captionTitle: "Orangutan Kalimantan (Pongo pygmaeus)",
          desc: "Menghuni hutan hujan Kalimantan (Indonesia dan Malaysia) dengan estimasi populasi 57.350 hingga 104.700 individu. Meski populasinya terbesar di antara ketiganya, jumlahnya merosot lebih dari 50% dalam beberapa dekade terakhir akibat karhutla dan alih fungsi lahan.",
          bullets: [
            "Ciri utama: Postur terbesar dan paling kekar, rambut cokelat tua hingga merah marun lebih pendek, bantalan pipi (flanges) amat tebal melengkung ke depan pada jantan dewasa.",
            "Perilaku: Lebih sering turun ke lantai hutan (semi-terestrial) saat berpindah antar-pohon."
          ],
          photos: DOC4_COMMON.borOrangPhotos
        },
        {
          title: "3. Orangutan Tapanuli (Pongo tapanuliensis)",
          captionTitle: "Orangutan Tapanuli (Pongo tapanuliensis)",
          desc: "Ditetapkan sebagai spesies terpisah pada 2017 dan hanya hidup di Ekosistem Batang Toru, Sumatera Utara. Survei Kementerian Kehutanan 2026 mencatat hanya tersisa sekitar 716 individu, menjadikannya kera besar paling terancam di dunia.",
          bullets: [
            "Ciri utama: Ukuran tubuh mirip orangutan Sumatera, tetapi tengkorak lebih kecil, rambut cokelat kayu manis lebih keriting dan lebat, serta kumis dan janggut mencolok.",
            "Perilaku: Menghasilkan panggilan panjang (long call) bernada lebih tinggi dan berdurasi lebih lama."
          ],
          photos: DOC4_COMMON.tapOrangPhotos
        }
      ],
      orangCompareCols: ["Ciri / Parameter", "Orangutan Sumatera", "Orangutan Kalimantan", "Orangutan Tapanuli"],
      orangCompareRows: [
        ["Nama Ilmiah", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Status IUCN", "Critically Endangered (CR)", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Estimasi Populasi", "~11.694–13.800 individu", "~57.350–104.700 individu", "~716 individu (kera besar terlangka)"],
        ["Sebaran Habitat", "Utara Danau Toba (Leuser, Aceh & Sumut)", "Pulau Kalimantan (Indonesia & Malaysia)", "Selatan Danau Toba (Batang Toru, Sumut)"],
        ["Warna & Tekstur Rambut", "Jingga kemerahan cerah, panjang, lurus", "Marun tua / cokelat gelap, lebih pendek", "Cokelat kayu manis, lebih keriting & lebat"],
        ["Wajah & Bantalan Pipi", "Wajah tirus; bantalan pipi datar berbulu putih", "Wajah bulat lebar; bantalan pipi amat tebal menonjol", "Tengkorak lebih kecil; kumis menonjol & janggut lebat"],
        ["Bobot Dewasa", "Jantan: 60–90 kg; Betina: 30–50 kg", "Jantan: 75–100+ kg; Betina: 35–50 kg", "Jantan: 70–90 kg; Betina: 30–50 kg"]
      ],
      orangDriversTitle: "Pemicu Utama Penurunan Populasi Orangutan:",
      orangDrivers: [
        "Deforestasi & alih fungsi lahan: Pembukaan hutan untuk perkebunan skala besar, tambang, dan infrastruktur memutus koridor pakan.",
        "Fragmentasi habitat: Khususnya Orangutan Tapanuli di Batang Toru terpecah menjadi tiga blok hutan kecil sehingga menghambat perkawinan alami.",
        "Konflik & perburuan: Orangutan yang masuk ke lahan pertanian sering dibunuh, sedangkan bayinya ditangkap untuk perdagangan ilegal."
      ],
      komodoTitle: "Komodo (Varanus komodoensis) · Data Populasi 2026",
      komodoCapTitle: "Komodo (Varanus komodoensis)",
      komodoLead: "Komodo berstatus Terancam Punah (Endangered / EN) di IUCN Red List sejak September 2021 dengan estimasi populasi liar sekitar 3.300–3.900 ekor. Kadal terbesar di Bumi ini merupakan satwa endemik sejati Indonesia di gugusan pulau Nusa Tenggara Timur (Komodo, Rinca, Flores, Gili Motang, dan Nusa Kode).",
      komodoBullets: [
        "Taman Nasional Komodo: Sekitar 3.270 ± 371 individu (terkonsentrasi di Pulau Komodo ~1.619 ekor dan Pulau Rinca ~1.472 ekor).",
        "Pulau Flores (luar taman nasional): Sekitar 701 ± 131 individu tersebar di pesisir utara, barat, dan selatan.",
        "Lembaga Konservasi (Ex-situ): 177 individu di 12 lembaga konservasi dalam negeri dan 258 individu di 102 fasilitas internasional.",
        "Individu Dewasa Produktif: Diperkirakan kurang dari 1.400 individu di seluruh subpopulasi liar, yang menjadi ambang batas utama kenaikan status IUCN."
      ],
      komodoTableCols: ["Aspek", "Detail Komodo"],
      komodoTableRows: [
        ["Nama Ilmiah", "Varanus komodoensis"],
        ["Panjang Tubuh", "Rata-rata 2–3 meter (jantan besar dapat melampaui 3 meter)"],
        ["Berat Tubuh", "70–90 kg di alam liar (dapat melampaui 130 kg bila mangsa melimpah)"],
        ["Berburu & Bisa", "Penciuman tajam (mendeteksi bangkai hingga ~9,5 km), kecepatan lari 19–20 km/jam, serta kelenjar bisa di rahang bawah yang menurunkan tekanan darah dan mencegah pembekuan darah mangsa."],
        ["Reproduksi Unik", "Selain reproduksi seksual, betina mampu melakukan partenogenesis (bertelur subur tanpa pembuahan jantan) saat terisolasi."]
      ],
      komodoLegalTitle: "Perlindungan Hukum & Risiko Kepunahan Komodo:",
      komodoLegalBullets: [
        "IUCN Red List: Endangered (EN) sejak September 2021; CITES Appendix I (perdagangan komersial internasional dilarang keras); Satwa Nasional Indonesia (Keppres No. 4/1992).",
        "Perubahan iklim & kenaikan muka laut: Habitat sabana pesisir dataran rendah diproyeksikan menyusut signifikan akibat pemanasan global hingga 2050.",
        "Degradasi habitat di Flores (58%–85% di luar kawasan lindung) serta berkurangnya rusa timor akibat perburuan dan persaingan anjing liar."
      ],
      ecoTitle: "Mengapa Spesies Kunci Penting & Dampak Ekologis Jika Punah",
      ecoLead: "Orangutan, badak, dan komodo bukan sekadar satwa ikonik, melainkan ketiganya adalah spesies kunci yang menjaga regenerasi hutan, struktur vegetasi, serta keseimbangan rantai makanan Nusantara.",
      ecoCases: [
        {
          title: "1. Tanpa Orangutan: Regenerasi Hutan Hujan Tropis Melambat",
          photos: DOC4_COMMON.ecoOrangPhotos,
          desc: "Orangutan menjadi penyebar biji utama lintas kanopi di Sumatera dan Kalimantan.",
          points: [
            "Terputusnya penyebaran biji: Orangutan memakan ratusan jenis buah hutan dan menyebarkan biji berbiji besar jauh dari pohon induknya.",
            "Menurunnya keragaman pohon: Regenerasi alami hutan hujan melambat sehingga ketahanan hutan terhadap kekeringan dan kebakaran berkurang.",
            "Berkurangnya celah cahaya kanopi: Pergerakan di dahan atas membuka cahaya matahari mencapai lantai hutan bagi bibit pohon dan tumbuhan bawah."
          ]
        },
        {
          title: "2. Tanpa Badak: Semak Bawah Terlalu Rapat & Jalur Hutan Tertutup",
          photos: DOC4_COMMON.ecoRhinoPhotos,
          desc: "Badak Sumatera dan Jawa adalah herbivora besar pembentuk struktur tumbuhan bawah dan jalur alami hutan lebat.",
          points: [
            "Pertumbuhan semak tak terkendali: Tanpa peramban daun, ranting, dan anakan pohon seperti badak, semak dominan dapat menekan tumbuhan lebih kecil.",
            "Hilangnya penyebaran biji tumbuhan bawah melalui saluran pencernaan badak.",
            "Perubahan kubangan & daur hara: Kubangan lumpur badak menyediakan kantong air kecil bagi satwa lain saat kemarau sekaligus mengaduk nutrisi tanah."
          ]
        },
        {
          title: "3. Tanpa Komodo: Ketidakseimbangan Mangsa & Pembersihan Bangkai",
          photos: DOC4_COMMON.ecoKomodoPhotos,
          desc: "Komodo berperan sebagai predator puncak sekaligus pemakan bangkai (scavenger) di sabana dan hutan kering Nusa Tenggara.",
          points: [
            "Lonjakan herbivora tak terkendali: Tanpa predator puncak, populasi rusa timor, babi hutan, dan kerbau liar dapat berfluktuasi tajam memicu erosi lereng kering.",
            "Melambatnya pembersihan bangkai serta daur ulang nutrisi alami di habitat musiman kering.",
            "Pergeseran berantai pada jaring makanan dari komodo muda di pepohonan hingga komodo dewasa di darat."
          ]
        }
      ],
      ecoSummaryCols: ["Spesies", "Habitat Utama Indonesia", "Peran Ekologis Inti", "Dampak Jika Punah"],
      ecoSummaryRows: [
        ["Orangutan", "Hutan hujan Sumatera & Kalimantan", "Penyebar biji jarak jauh, pembuka kanopi", "Regenerasi hutan melambat, keanekaragaman pohon turun"],
        ["Badak (Sumatera & Jawa)", "Hutan hujan lebat, dataran rendah & pesisir", "Peramban semak bawah, penyebar biji, pembuat kubangan", "Semak terlalu rapat, jalur hutan & kantong air berkurang"],
        ["Komodo", "Kepulauan Nusa Tenggara (sabana & pesisir)", "Predator puncak & pembersih bangkai", "Fluktuasi populasi mangsa & erosi lereng meningkat"]
      ],
      actionTitle: "Langkah Bersama yang Dapat Kita Lakukan",
      actions: [
        "Hentikan pembukaan lahan dengan membakar dan dukung praktik ramah lingkungan bebas karhutla.",
        "Pilih produk sehari-hari (dari kertas hingga minyak sawit) yang bersertifikat berkelanjutan dan tidak merusak habitat satwa.",
        "Tolak perburuan dan perdagangan satwa dilindungi serta laporkan pelanggaran bila menjumpainya.",
        "Sebarkan kesadaran mengenai peran spesies kunci dan dukung kerja nyata konservasi di lapangan."
      ],
      wwfTitle: "Spesies Payung Prioritas WWF-Indonesia (Darat, Tawar & Laut)",
      wwfLead: "WWF Indonesia memusatkan konservasi pada spesies payung, yaitu satwa yang perlindungan habitatnya otomatis melindungi seluruh ekosistem serta ratusan spesies lain yang hidup berdampingan.",
      wwfTerTitle: "1. Spesies Darat Prioritas",
      wwfTerCols: ["Nama Spesies", "Status IUCN", "Deskripsi Fisik & Peran Ekologis"],
      wwfTerRows: [
        ["Harimau Sumatera (Panthera tigris sumatrae)", "Critically Endangered", "Subspesies harimau terkecil yang masih hidup dengan loreng lebih rapat dan gelap. Sebagai predator puncak, mengendalikan jumlah herbivora agar regenerasi hutan tetap seimbang."],
        ["Orangutan (Pongo pygmaeus & Pongo abelii)", "Critically Endangered", "Kera besar arboreal berbulu cokelat-kemerahan yang dikenal sebagai 'petani hutan' karena menyebarkan biji buah ke wilayah luas."],
        ["Gajah Sumatera (Elephas maximus sumatranus)", "Critically Endangered", "Subspesies gajah Asia bertubuh lebih ramping dengan telinga lebih kecil; membuka jalur alami di hutan lebat dan menyebarkan biji tumbuhan besar."],
        ["Badak Jawa & Sumatera (Rhinoceros sondaicus & Dicerorhinus sumatrensis)", "Critically Endangered", "Badak Jawa bercula satu berkulit zirah; Badak Sumatera badak terkecil bercula dua dan berambut. Keduanya menjaga vegetasi hutan dataran rendah."],
        ["Anoa & Babirusa (Bubalus sp. & Babyrousa sp.)", "Endangered & Vulnerable", "Endemik Sulawesi. Anoa adalah kerbau hutan kerdil penyendiri, sedangkan babirusa bertaring atas melengkung yang menggemburkan tanah hutan saat mencari makan."]
      ],
      wwfMarTitle: "2. Spesies Laut & Air Tawar Prioritas",
      wwfMarCols: ["Nama Spesies", "Status IUCN", "Deskripsi Fisik & Peran Ekologis"],
      wwfMarRows: [
        ["Penyu Laut (Hijau, Sisik, Belimbing, Lekang, Tempayan, Pipih)", "Vulnerable hingga Critically Endangered", "Penyu hijau menjaga padang lamun, penyu sisik mengendalikan spons terumbu karang, dan penyu belimbing mengontrol populasi ubur-ubur."],
        ["Hiu Paus (Rhincodon typus)", "Endangered", "Spesies ikan terbesar di dunia dengan pola bintik putih unik bak sidik jari; pemakan plankton penyaring sekaligus indikator perairan kaya nutrisi."],
        ["Pari Manta (Mobula birostris & Mobula alfredi)", "Endangered & Vulnerable", "Pari bertulang rawan dengan lebar sayap 4–7 meter di terumbu karang dan laut lepas; mendukung daur nutrien laut dan ekowisata selam berkelanjutan."],
        ["Pesut Mahakam (Orcaella brevirostris)", "Critically Endangered", "Subpopulasi lumba-lumba air tawar tanpa moncong panjang yang terbatas di Sungai Mahakam, Kalimantan Timur, sebagai indikator kesehatan ekosistem sungai."],
        ["Paus, Lumba-lumba & Dugong (Cetacea & Sirenia)", "Vulnerable hingga Endangered", "Bermigrasi melintasi perairan dalam Indonesia timur. Dugong merawat padang lamun pesisir, sementara paus membantu daur nutrien di samudra terbuka."]
      ],
      turtlesTitle: "Galeri Foto Asli: 7 Spesies Penyu Laut Dunia (6 di Antaranya Hidup di Indonesia)",
      turtlesCaption: "Ketujuh spesies penyu laut dunia: enam spesies pertama (Penyu Hijau, Penyu Sisik, Penyu Belimbing, Penyu Lekang, Penyu Tempayan, dan Penyu Pipih) menghuni perairan Nusantara, sedangkan Penyu Lekang Kempi melengkapi ketujuh spesies penyu laut global."
    },
    en: {
      kicker: "Conservation Encyclopedia · Endangered & Endemic Wildlife",
      title: "Endangered & Endemic Wildlife of Indonesia: Rhinos, Orangutans, Komodo & Umbrella Species",
      lead: "A comprehensive guide covering Sumatran & Javan Rhinos, all three Indonesian Orangutan species, the Komodo Dragon (2026 KSDAE data), why keystone species matter ecologically, and WWF-Indonesia's terrestrial and marine priority species.",
      coverTitle: "Tropical Rainforest Habitat of Indonesia's Endemic Wildlife",
      coverCaption: "Aerial photograph of Gunung Leuser National Park rainforest, a critical refuge for Indonesian endemic wildlife.",
      rhinoTitle: "Sumatran Rhino & Javan Rhino (Combined Population < 100 Individuals)",
      rhinoLead: "Both species are Critically Endangered (CR) with fewer than 100 individuals left combined in the wild. According to the 2026 State of the Rhino report (IRF), the Javan Rhino stands at around 50 individuals, while the Sumatran Rhino is down to roughly 34–47.",
      sumRhinoTitle: "1. Sumatran Rhino (Dicerorhinus sumatrensis)",
      sumRhinoCapTitle: "Sumatran Rhino (Dicerorhinus sumatrensis)",
      sumRhinoDesc: "The smallest and most primitive living rhino and the only extant rhino covered in hair. Declared extinct in the wild in Malaysia in 2015, Indonesia is now its sole refuge (Gunung Leuser, Way Kambas, Bukit Barisan Selatan National Parks, and a tiny Kalimantan population).",
      sumRhinoDriversTitle: "Primary Drivers of Extinction:",
      sumRhinoDrivers: [
        "Population fragmentation: Isolated individuals in small forest pockets struggle to find mates and breed naturally.",
        "Reproductive disorders: Females remaining unmated too long are prone to cysts and reproductive tract tumors.",
        "Poaching and habitat loss: Horn poaching and deforestation continue shrinking their range."
      ],
      javRhinoTitle: "2. Javan Rhino (Rhinoceros sondaicus)",
      javRhinoCapTitle: "Javan Rhino (Rhinoceros sondaicus)",
      javRhinoDesc: "Once widespread across Asia, the entire surviving global population is now confined to Ujung Kulon National Park in Banten. While camera traps recorded new births in 2026, poaching between 2019 and 2023 caused severe losses.",
      javRhinoDrivers: [
        "Single-habitat vulnerability: Living on one peninsula leaves the entire species vulnerable to tsunamis from Mount Anak Krakatau and disease outbreaks.",
        "Poaching: Organized syndicates killed dozens before enforcement dismantled the networks.",
        "Food competition: Invasive langkap palm (Arenga obtusifolia) crowds out native food plants in Ujung Kulon."
      ],
      rhinoCompareCols: ["Feature", "Sumatran Rhino", "Javan Rhino"],
      rhinoCompareRows: [
        ["Scientific Name", "Dicerorhinus sumatrensis", "Rhinoceros sondaicus"],
        ["Conservation Status (IUCN)", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Estimated Population (2026)", "34–47 individuals", "Around 50 individuals (47 confirmed)"],
        ["Number of Horns", "2 horns (front longer than rear)", "1 horn (usually only on males)"],
        ["Horn Length", "Front: 15–25 cm; Rear: ~10 cm", "Average 20–25 cm"],
        ["Body Weight", "500–900 kg (smallest living rhino)", "900–2,300 kg"],
        ["Shoulder Height", "1.1–1.45 meters", "1.4–1.7 meters"],
        ["Body Length", "2.4–3.1 meters", "3.0–4.0 meters"],
        ["Skin & Hair", "Reddish-brown, dense hair, thin folds", "Dark gray, hairless, thick armor-like folds"],
        ["Habitat Range", "Sumatra (Leuser, Way Kambas, BBS) & Kalimantan", "Exclusively Ujung Kulon National Park, Banten"],
        ["Captive Breeding", "Yes (Sumatran Rhino Sanctuary, Way Kambas)", "None in zoos; semi-natural sanctuary (JRSCA) only"]
      ],
      lawTitle: "Official Conservation Status & Legal Protection Frameworks",
      lawCols: ["Organization / Framework", "Status (Both Rhinos)", "Meaning & Legal Impact"],
      lawRows: [
        ["IUCN Red List (Global)", "Critically Endangered (CR)", "Faces an extremely high risk of extinction in the immediate future (listed CR since 1996)."],
        ["CITES (International Trade)", "Appendix I", "All commercial cross-border trade in live animals, horns, or parts is strictly banned."],
        ["Indonesian National Law", "Protected Wildlife (Satwa Dilindungi)", "Protected under Law No. 5/1990 and Ministerial Regulation P.106/2018; poaching carries heavy prison terms and fines."]
      ],
      orangTitle: "Indonesia's Three Orangutan Species (All Critically Endangered)",
      orangLead: "Indonesia is the only country on Earth home to all three orangutan species, including the Tapanuli Orangutan, the rarest great ape with fewer than 800 individuals left.",
      orangCards: [
        {
          title: "1. Sumatran Orangutan (Pongo abelii)",
          captionTitle: "Sumatran Orangutan (Pongo abelii)",
          desc: "Lives in northern Sumatra (primarily the Leuser Ecosystem). The 2026 Ministry of Forestry survey estimates 11,694 individuals (~11,700–13,800 depending on scope).",
          bullets: [
            "Key traits: Long bright reddish-orange hair, narrower bearded face, flatter cheek pads covered in fine white hairs in adult males.",
            "Behavior: Almost exclusively tree-dwelling (arboreal) and more social than Bornean orangutans."
          ],
          photos: DOC4_COMMON.sumOrangPhotos
        },
        {
          title: "2. Bornean Orangutan (Pongo pygmaeus)",
          captionTitle: "Bornean Orangutan (Pongo pygmaeus)",
          desc: "Inhabits Borneo's rainforests with an estimated 57,350 to 104,700 individuals, though numbers dropped over 50% in recent decades from fires and land conversion.",
          bullets: [
            "Key traits: Largest and stockiest build, shorter deep maroon hair, massive forward-curving cheek pads (flanges) in adult males.",
            "Behavior: Descends to the forest floor more often (semi-terrestrial) when moving between trees."
          ],
          photos: DOC4_COMMON.borOrangPhotos
        },
        {
          title: "3. Tapanuli Orangutan (Pongo tapanuliensis)",
          captionTitle: "Tapanuli Orangutan (Pongo tapanuliensis)",
          desc: "Described as a distinct species in 2017 and restricted solely to the Batang Toru Ecosystem in North Sumatra. The 2026 survey estimates only ~716 individuals remain.",
          bullets: [
            "Key traits: Similar size to Sumatran orangutan, smaller skull, curlier cinnamon-colored hair, prominent mustache and beard.",
            "Behavior: Emits a higher-pitched, longer-lasting 'long call' than its relatives."
          ],
          photos: DOC4_COMMON.tapOrangPhotos
        }
      ],
      orangCompareCols: ["Feature", "Sumatran Orangutan", "Bornean Orangutan", "Tapanuli Orangutan"],
      orangCompareRows: [
        ["Scientific Name", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Conservation Status (IUCN)", "Critically Endangered (CR)", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Estimated Population", "~11,694–13,800 individuals", "~57,350–104,700 individuals", "~716 individuals (rarest great ape)"],
        ["Habitat Range", "North of Lake Toba (Leuser, Aceh & N. Sumatra)", "Island of Borneo (Indonesia & Malaysia)", "South of Lake Toba (Batang Toru, N. Sumatra)"],
        ["Hair Color & Texture", "Bright reddish-orange, long, straight", "Deep maroon / dark brown, shorter", "Cinnamon brown, curlier and denser"],
        ["Face & Cheek Pads", "Narrow face; flat pads with white hair", "Broad round face; very thick cheek pads", "Smaller skull; prominent mustache & thick beard"],
        ["Adult Body Weight", "Males: 60–90 kg; Females: 30–50 kg", "Males: 75–100+ kg; Females: 35–50 kg", "Males: 70–90 kg; Females: 30–50 kg"]
      ],
      orangDriversTitle: "Primary Drivers of Orangutan Population Decline:",
      orangDrivers: [
        "Deforestation & land conversion for large-scale plantations, mining, and infrastructure destroys vital feeding corridors.",
        "Habitat fragmentation splits Tapanuli orangutans into three small blocks, restricting natural breeding.",
        "Human-wildlife conflict & poaching kills adults entering farms while capturing infants for the illegal pet trade."
      ],
      komodoTitle: "Komodo Dragon (Varanus komodoensis) · 2026 Population Data",
      komodoCapTitle: "Komodo Dragon (Varanus komodoensis)",
      komodoLead: "Listed as Endangered (EN) on the IUCN Red List since 2021 with roughly 3,300 to 3,900 wild individuals, the world's largest lizard is an Indonesian endemic living solely across Komodo, Rinca, Flores, Gili Motang, and Nusa Kode in East Nusa Tenggara.",
      komodoBullets: [
        "Komodo National Park: ~3,270 ± 371 individuals (mostly ~1,619 on Komodo Island and ~1,472 on Rinca Island).",
        "Flores Island (outside park): ~701 ± 131 individuals along northern, western, and southern coasts.",
        "Conservation Institutions (Ex-situ): 177 individuals in 12 domestic facilities and 258 in 102 international facilities.",
        "Mature Breeding Adults: Fewer than 1,400 across all wild subpopulations, the key threshold behind the IUCN uplisting."
      ],
      komodoTableCols: ["Feature", "Komodo Dragon Details"],
      komodoTableRows: [
        ["Scientific Name", "Varanus komodoensis"],
        ["Body Length", "Average 2–3 meters (large males can exceed 3 meters)"],
        ["Body Weight", "70–90 kg in the wild (can surpass 130 kg when food is abundant)"],
        ["Hunting & Venom", "Detects carrion up to ~9.5 km away, sprints 19–20 km/h, and uses lower-jaw venom glands that lower prey blood pressure and prevent clotting."],
        ["Unique Reproduction", "Alongside sexual reproduction, isolated females are capable of parthenogenesis (laying viable eggs without male fertilization)."]
      ],
      komodoLegalTitle: "Legal Protection & Extinction Drivers:",
      komodoLegalBullets: [
        "IUCN Red List Endangered (since Sept 2021); CITES Appendix I; Indonesia's National Animal (Presidential Decree No. 4/1992).",
        "Climate change & rising sea levels could markedly shrink coastal savanna habitats by 2050.",
        "58%–85% of Flores habitat lies outside protected zones alongside Timor deer poaching and competition from feral dogs."
      ],
      ecoTitle: "What Happens Without Keystone Species (Ecological Impacts)",
      ecoLead: "Orangutans, rhinos, and Komodo dragons serve as ecological regulators that keep Indonesian forests and savannas resilient under climate shifts and forest fires.",
      ecoCases: [
        {
          title: "1. Without Orangutans: Slower Tropical Rainforest Regeneration",
          photos: DOC4_COMMON.ecoOrangPhotos,
          desc: "Orangutans disperse large-seeded forest fruits across long canopy distances daily.",
          points: [
            "Broken seed dispersal leaves large-seeded trees unable to spread far from parent trees.",
            "Lower tree diversity weakens forest resilience against drought and wildfire.",
            "Fewer canopy light gaps limit sunlight reaching forest-floor saplings."
          ]
        },
        {
          title: "2. Without Rhinos: Dense Understory & Closed Forest Pathways",
          photos: DOC4_COMMON.ecoRhinoPhotos,
          desc: "Sumatran and Javan rhinos shape undergrowth density and travel corridors inside dense rainforests.",
          points: [
            "Overgrown understory crowds out smaller forest-floor plants without rhino browsing.",
            "Lost ground-level seed dispersal through rhino digestive tracts.",
            "Altered mud wallows reduce dry-season water pockets and soil nutrient churning."
          ]
        },
        {
          title: "3. Without Komodo Dragons: Disrupted Prey & Scavenging",
          photos: DOC4_COMMON.ecoKomodoPhotos,
          desc: "Komodo dragons act as apex predators and scavengers across Nusa Tenggara's savannas and coasts.",
          points: [
            "Unchecked herbivore pressure (Timor deer, wild pigs, feral buffalo) increases grazing and dry-slope erosion.",
            "Slower carcass removal and nutrient recycling in seasonal dry landscapes.",
            "Cascading food-web shifts from arboreal juveniles to adult apex scavengers."
          ]
        }
      ],
      ecoSummaryCols: ["Species", "Primary Indonesian Habitat", "Core Ecological Role", "Impact If Lost"],
      ecoSummaryRows: [
        ["Orangutan", "Sumatra & Kalimantan rainforests", "Long-distance seed disperser, canopy modifier", "Slower forest regeneration, lower tree diversity"],
        ["Rhino (Sumatran & Javan)", "Dense lowland & coastal rainforests", "Understory browser, seed disperser, wallow maker", "Denser shrub cover, fewer wallow water pockets & paths"],
        ["Komodo Dragon", "Nusa Tenggara islands (savanna & coast)", "Apex predator & scavenger", "Prey population swings & heavier slope erosion"]
      ],
      actionTitle: "What We Can Do Together",
      actions: [
        "Stop land clearing and burning, supporting deforestation- and fire-free environmental practices.",
        "Choose certified sustainable everyday products, from paper to palm oil, that protect wildlife habitats.",
        "Reject wildlife poaching and trafficking; never trade or keep protected wildlife parts.",
        "Spread awareness about keystone species and support conservation work on the ground."
      ],
      wwfTitle: "WWF-Indonesia Priority Umbrella Species (Terrestrial & Marine)",
      wwfLead: "WWF Indonesia focuses on umbrella species, where protecting their habitats automatically safeguards entire ecosystems and hundreds of co-occurring species.",
      wwfTerTitle: "1. Priority Terrestrial Species",
      wwfTerCols: ["Species Name", "IUCN Red List Status", "Physical Description & Ecological Role"],
      wwfTerRows: [
        ["Sumatran Tiger (Panthera tigris sumatrae)", "Critically Endangered", "Smallest surviving tiger subspecies with closer, darker stripes; controls herbivore numbers so forest regeneration stays balanced."],
        ["Orangutan (Pongo pygmaeus & Pongo abelii)", "Critically Endangered", "Reddish-brown arboreal great ape called a 'forest gardener' for dispersing fruit seeds across wide forest areas."],
        ["Sumatran Elephant (Elephas maximus sumatranus)", "Critically Endangered", "Slimmer Asian elephant subspecies with smaller ears; clears forest pathways and disperses large plant seeds."],
        ["Javan & Sumatran Rhinoceros", "Critically Endangered", "Armor-skinned single-horned Javan rhino and hairy two-horned Sumatran rhino, which both maintain lowland scrub equilibrium."],
        ["Anoa & Babirusa (Bubalus sp. & Babyrousa sp.)", "Endangered & Vulnerable", "Sulawesi endemics: solitary dwarf forest buffalo and babirusa with upward-curving tusks turning forest soil."]
      ],
      wwfMarTitle: "2. Priority Marine & Freshwater Species",
      wwfMarCols: ["Species Name", "IUCN Red List Status", "Physical Description & Ecological Role"],
      wwfMarRows: [
        ["Sea Turtles (Green, Hawksbill, Leatherback, Olive Ridley, Loggerhead, Flatback)", "Vulnerable to Critically Endangered", "Green turtles maintain seagrass beds, hawksbills regulate reef sponges, and leatherbacks control jellyfish."],
        ["Whale Shark (Rhincodon typus)", "Endangered", "Largest living fish identified by fingerprint-like spot patterns; filter feeder indicating nutrient-rich waters."],
        ["Manta Rays (Mobula birostris & Mobula alfredi)", "Endangered & Vulnerable", "Cartilaginous rays spanning 4–7 meters supporting marine nutrient cycling and sustainable dive tourism."],
        ["Mahakam Irrawaddy Dolphin (Orcaella brevirostris)", "Critically Endangered", "Freshwater population restricted to East Kalimantan's Mahakam River, serving as a vital indicator of river health."],
        ["Whales, Dolphins & Dugong", "Vulnerable to Endangered", "Dugongs keep coastal seagrass meadows healthy while whales drive open-ocean nutrient cycling."]
      ],
      turtlesTitle: "Authentic Photo Gallery: All 7 World Sea Turtle Species (6 Native to Indonesia)",
      turtlesCaption: "All seven marine turtle species on Earth: six species (Green, Hawksbill, Leatherback, Olive Ridley, Loggerhead, and Flatback) inhabit Indonesian waters, alongside Kemp's Ridley as the 7th global species."
    },
    nl: {
      kicker: "Natuurbeschermingsencyclopedie · Bedreigde & Endemische Soorten",
      title: "Bedreigde & Endemische Dieren van Indonesië: Neushoorns, Orang-oetans, Komodo & Paraplusoorten",
      lead: "Uitgebreide gids over Sumatraanse en Javaanse neushoorns, alle drie orang-oetansoorten, de komodovaraan (cijfers 2026), ecologische sleutelrollen en de prioritaire soorten van WWF-Indonesië.",
      coverTitle: "Tropisch Regenwoudhabitat van Bedreigde & Endemische Dieren",
      coverCaption: "Luchtfoto van Nationaal Park Gunung Leuser, een cruciaal toevluchtsoord voor Indonesische wilde dieren.",
      rhinoTitle: "Sumatraanse & Javaanse Neushoorn (Samen < 100 Dieren in het Wild)",
      rhinoLead: "Beide soorten zijn ernstig bedreigd (CR). Volgens het rapport 'State of the Rhino 2026' (IRF) telt de Javaanse neushoorn ongeveer 50 dieren en de Sumatraanse slechts 34–47.",
      sumRhinoTitle: "1. Sumatraanse Neushoorn (Dicerorhinus sumatrensis)",
      sumRhinoCapTitle: "Sumatraanse Neushoorn (Dicerorhinus sumatrensis)",
      sumRhinoDesc: "De kleinste en enige behaarde neushoornsoort ter wereld. Sinds 2015 uitgestorven verklaard in Maleisië, waardoor Indonesië het enige toevluchtsoord is (Gunung Leuser, Way Kambas, Bukit Barisan Selatan en Kalimantan).",
      sumRhinoDriversTitle: "Belangrijkste Oorzaken van Uitsterven:",
      sumRhinoDrivers: [
        "Populatieversnippering: Kleine, geïsoleerde bosgroepen bemoeilijken natuurlijke voortplanting.",
        "Voortplantingsstoornissen: Vrouwtjes die lang niet paren ontwikkelen sneller cysten of tumoren.",
        "Stroperij en ontbossing verkleinen voortdurend hun leefgebied."
      ],
      javRhinoTitle: "2. Javaanse Neushoorn (Rhinoceros sondaicus)",
      javRhinoCapTitle: "Javaanse Neushoorn (Rhinoceros sondaicus)",
      javRhinoDesc: "De gehele resterende wereldpopulatie leeft uitsluitend in Nationaal Park Ujung Kulon, Banten. In 2026 legden cameravallen nieuwe jongen vast na zware stroperij tussen 2019 en 2023.",
      javRhinoDrivers: [
        "Kwetsbaarheid van één schiereiland (risico op tsunami's van Anak Krakatau en ziekten).",
        "Georganiseerde stroperij tussen 2019 en 2023 voordat syndicaten werden opgerold.",
        "Voedselconcurrentie door de invasieve langkap-palm (Arenga obtusifolia)."
      ],
      rhinoCompareCols: ["Kenmerk", "Sumatraanse Neushoorn", "Javaanse Neushoorn"],
      rhinoCompareRows: [
        ["Wetenschappelijke naam", "Dicerorhinus sumatrensis", "Rhinoceros sondaicus"],
        ["IUCN-status", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Geschatte Populatie (2026)", "34–47 individuen", "Ca. 50 individuen (47 bevestigd)"],
        ["Aantal Hoorns", "2 hoorns (voorste langer)", "1 hoorn (meestal alleen mannetjes)"],
        ["Hoornlengte", "Voor: 15–25 cm; Achter: ~10 cm", "Gemiddeld 20–25 cm"],
        ["Lichaamsgewicht", "500–900 kg (kleinste soort)", "900–2.300 kg"],
        ["Schouderhoogte", "1,1–1,45 meter", "1,4–1,7 meter"],
        ["Lichaamslengte", "2,4–3,1 meter", "3,0–4,0 meter"],
        ["Huid & Vacht", "Roodbruin, dicht behaard, dunne plooien", "Donkergrijs, haarloos, dikke pantserplooien"],
        ["Verspreiding", "Sumatra (Leuser, Way Kambas, BBS) & Kalimantan", "Exclusief Nationaal Park Ujung Kulon, Banten"],
        ["Fokprogramma", "Ja (Sumatran Rhino Sanctuary, Way Kambas)", "Geen in dierentuinen; alleen JRSCA-reservaat"]
      ],
      lawTitle: "Officiële Beschermingsstatus & Wetgeving",
      lawCols: ["Kader", "Status", "Betekenis"],
      lawRows: [
        ["IUCN Red List", "Critically Endangered (CR)", "Extreem hoog risico op uitsterven op korte termijn (sinds 1996)."],
        ["CITES", "Appendix I", "Alle internationale commerciële handel streng verboden."],
        ["Indonesische Wet", "Satwa Dilindungi", "Beschermd onder Wet nr. 5/1990 en Regeling P.106/2018 met zware straffen."]
      ],
      orangTitle: "De Drie Orang-oetansoorten van Indonesië (Alle CR)",
      orangLead: "Indonesië is het enige land ter wereld met alle drie soorten orang-oetans, waaronder de Tapanuli-orang-oetan, de zeldzaamste mensaap op Aarde.",
      orangCards: [
        {
          title: "1. Sumatraanse Orang-oetan (Pongo abelii)",
          captionTitle: "Sumatraanse Orang-oetan (Pongo abelii)",
          desc: "Leeft in Noord-Sumatra (vooral Leuser-ecosysteem). De schatting voor 2026 bedraagt ca. 11.694 individuen.",
          bullets: [
            "Kenmerken: Lang helder roodoranje haar, smaller bebaard gezicht, vlakke wangflappen met witte haartjes.",
            "Gedrag: Vrijwel uitsluitend boombewonend (arboreaal) en socialer dan Borneose orang-oetans."
          ],
          photos: DOC4_COMMON.sumOrangPhotos
        },
        {
          title: "2. Borneose Orang-oetan (Pongo pygmaeus)",
          captionTitle: "Borneose Orang-oetan (Pongo pygmaeus)",
          desc: "Geschatte populatie van 57.350 tot 104.700 op Borneo, maar meer dan 50% afname door bosbranden en ontbossing.",
          bullets: [
            "Kenmerken: Stevigste bouw, korter kastanjebruin haar, dikke vooruitstekende wangflappen bij volwassen mannetjes.",
            "Gedrag: Daalt vaker af naar de bosbodem om zich te verplaatsen."
          ],
          photos: DOC4_COMMON.borOrangPhotos
        },
        {
          title: "3. Tapanuli-orang-oetan (Pongo tapanuliensis)",
          captionTitle: "Tapanuli-orang-oetan (Pongo tapanuliensis)",
          desc: "Pas in 2017 beschreven als aparte soort en beperkt tot Batang Toru (Noord-Sumatra) met slechts ca. 716 individuen.",
          bullets: [
            "Kenmerken: Kleinere schedel, dichter kaneelbruin krullend haar, opvallende snor en baard.",
            "Gedrag: Produceert een hogere, langer aanhoudende 'long call'."
          ],
          photos: DOC4_COMMON.tapOrangPhotos
        }
      ],
      orangCompareCols: ["Kenmerk", "Sumatraans", "Borneos", "Tapanuli"],
      orangCompareRows: [
        ["Wetenschappelijke naam", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["IUCN-status", "Critically Endangered (CR)", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Populatie (2026)", "~11.694–13.800", "~57.350–104.700", "~716 (zeldzaamste mensaap)"],
        ["Leefgebied", "Ten noorden van Tobameer (Leuser)", "Eiland Borneo", "Ten zuiden van Tobameer (Batang Toru)"],
        ["Vachtkleur & Textuur", "Helder oranjerood, lang, steil", "Donker kastanjebruin, korter", "Kaneelbruin, krullender en dichter"],
        ["Gezicht & Wangflappen", "Smaller gezicht, vlakke wangflappen", "Breed rond gezicht, zeer dikke flappen", "Kleinere schedel, volle baard en snor"],
        ["Volwassen Gewicht", "Man: 60–90 kg; Vrouw: 30–50 kg", "Man: 75–100+ kg; Vrouw: 35–50 kg", "Man: 70–90 kg; Vrouw: 30–50 kg"]
      ],
      orangDriversTitle: "Oorzaken van Achteruitgang:",
      orangDrivers: [
        "Ontbossing voor grootschalige plantages, mijnbouw en wegenbouw.",
        "Versnippering van Batang Toru in drie kleine bosblokken belemmert voortplanting.",
        "Conflicten rond landbouwgrond en illegale handel in jonge orang-oetans."
      ],
      komodoTitle: "Komodovaraan (Varanus komodoensis) · Cijfers 2026",
      komodoCapTitle: "Komodovaraan (Varanus komodoensis)",
      komodoLead: "Sinds 2021 geclassificeerd als Bedreigd (EN) met 3.300–3.900 wilde dieren op Komodo, Rinca, Flores, Gili Motang en Nusa Kode.",
      komodoBullets: [
        "Nationaal Park Komodo: ca. 3.270 ± 371 individuen (~1.619 op Komodo, ~1.472 op Rinca).",
        "Eiland Flores (buiten het park): ca. 701 ± 131 individuen langs noord-, west- en zuidkust.",
        "Ex-situ opvang: 177 in 12 Indonesische instellingen en 258 in 102 internationale instellingen.",
        "Minder dan 1.400 volwassen voortplantingsdieren in het wild, de belangrijkste IUCN-drempel."
      ],
      komodoTableCols: ["Kenmerk", "Details Komodovaraan"],
      komodoTableRows: [
        ["Wetenschappelijke naam", "Varanus komodoensis"],
        ["Lichaamslengte", "Gemiddeld 2–3 meter (grote mannetjes > 3 meter)"],
        ["Lichaamsgewicht", "70–90 kg in het wild (tot > 130 kg bij overvloedig voedsel)"],
        ["Jacht & Gif", "Ruikt aas tot 9,5 km ver, rent 19–20 km/u en gebruikt gifklieren in de onderkaak."],
        ["Parthenogenese", "Geïsoleerde vrouwtjes kunnen levensvatbare eieren leggen zonder mannelijke bevruchting."]
      ],
      komodoLegalTitle: "Wettelijke Bescherming & Risico's:",
      komodoLegalBullets: [
        "IUCN Endangered (sinds 2021); CITES Appendix I; Nationaal Dier van Indonesië (Presidentieel Besluit nr. 4/1992).",
        "Zeespiegelstijging en klimaatverandering verkleinen kustsavannes tegen 2050.",
        "58%–85% van het leefgebied op Flores ligt buiten beschermde zones naast stroperij van Timor-herten."
      ],
      ecoTitle: "Wat Gebeurt Er Zonder Sleutelsoorten?",
      ecoLead: "Orang-oetans, neushoorns en komodovaranen houden Indonesische bossen en savannes ecologisch veerkrachtig.",
      ecoCases: [
        {
          title: "1. Zonder Orang-oetans: Tragere Bosregeneratie",
          photos: DOC4_COMMON.ecoOrangPhotos,
          desc: "Als zaadverspreiders verdelen orang-oetans grote boszaden over enorme afstanden.",
          points: [
            "Grote zaden verspreiden zich nauwelijks buiten de ouderbomen.",
            "Lagere boomdiversiteit verzwakt de weerbaarheid tegen droogte en bosbrand.",
            "Minder open lichtplekken in het bladerdak voor jong bos."
          ]
        },
        {
          title: "2. Zonder Neushoorns: Dichtgroeiende Onderbegroeiing",
          photos: DOC4_COMMON.ecoRhinoPhotos,
          desc: "Neushoorns houden struiken open, verspreiden bodemplantzaden en maken modderpoelen.",
          points: [
            "Dichte struikgroei overwoekert kleinere bosplanten zonder begrazing.",
            "Verlies aan zaadverspreiding op de bosbodem.",
            "Minder drinkpoelen voor andere dieren in droge seizoenen."
          ]
        },
        {
          title: "3. Zonder Komodo's: Ontregelde Voedselketen",
          photos: DOC4_COMMON.ecoKomodoPhotos,
          desc: "Als toppredator en aaseter voorkomt de komodovaraan overbegrazing door herten en wilde zwijnen.",
          points: [
            "Sterke schommelingen in prooidierpopulaties veroorzaken hellingerosie.",
            "Tragere verwijdering van kadavers in droge seizoenen.",
            "Kettingreactie door de hele voedselketen van boom tot savanne."
          ]
        }
      ],
      ecoSummaryCols: ["Soort", "Primair Leefgebied", "Ecologische Rol", "Gevolg bij Verlies"],
      ecoSummaryRows: [
        ["Orang-oetan", "Regenwoud Sumatra & Kalimantan", "Zaadverspreider op afstand", "Tragere bosverjonging & lagere diversiteit"],
        ["Neushoorn", "Laagland- & kustregenwoud", "Struikbegrazer & modderpoelmaker", "Dichtere struikgroei & minder waterpoelen"],
        ["Komodovaraan", "Eilanden Nusa Tenggara", "Toppredator & aaseter", "Overbegrazing & hellingerosie"]
      ],
      actionTitle: "Wat Wij Samen Kunnen Doen",
      actions: [
        "Stop landontginning door brand en steun bosbrandvrije producten.",
        "Kies gecertificeerde duurzame goederen zonder habitatverlies.",
        "Wijs stroperij en illegale handel in wilde dieren af.",
        "Deel kennis en steun natuurbescherming ter plaatse."
      ],
      wwfTitle: "Prioritaire Paraplusoorten van WWF-Indonesië",
      wwfLead: "Door paraplusoorten te beschermen blijven hele ecosystemen en honderden medesoorten behouden.",
      wwfTerTitle: "1. Landdieren",
      wwfTerCols: ["Soort", "IUCN-status", "Beschrijving & Ecologische Rol"],
      wwfTerRows: [
        ["Sumatraanse Tijger", "Critically Endangered", "Toppredator die de herbivorenpopulatie in evenwicht houdt."],
        ["Orang-oetan", "Critically Endangered", "'Tuinman van het bos' die vruchtenzaden verspreidt."],
        ["Sumatraanse Olifant", "Critically Endangered", "Opent natuurlijke paden en verspreidt grote zaden."],
        ["Javaanse & Sumatraanse Neushoorn", "Critically Endangered", "Houdt laaggelegen struikgewas en bosvegetatie in balans."],
        ["Anoa & Babiroesa", "Endangered & Vulnerable", "Endemisch voor Sulawesi: dwergbosbuffel en hertzwijn met gekromde slagtanden."]
      ],
      wwfMarTitle: "2. Zee- en Zoetwatersoorten",
      wwfMarCols: ["Soort", "IUCN-status", "Beschrijving & Ecologische Rol"],
      wwfMarRows: [
        ["Zeeschildpadden (6 soorten in Indonesië)", "Vulnerable tot CR", "Onderhouden zeegrasvelden, koraalsponzen en kwallenpopulaties."],
        ["Walvishaai (Rhincodon typus)", "Endangered", "Grootste vis ter wereld; filtervoeder en indicator voor voedselrijk water."],
        ["Mantaroggen (Mobula birostris & M. alfredi)", "Endangered & Vulnerable", "Spanwijdte 4–7 m; bevordert nutriëntenkringloop en duurzaam duiktoerisme."],
        ["Mahakam Irrawaddydolfijn", "Critically Endangered", "Zoetwaterpopulatie in de Mahakamrivier, Oost-Kalimantan."],
        ["Walvissen, Dolfijnen & Doejong", "Vulnerable tot EN", "Doejongs houden kustzeegras gezond; walvissen voeden de oceaankringloop."]
      ],
      turtlesTitle: "Originele Fotogalerij: Alle 7 Zeeschildpadsoorten ter Wereld (6 in Indonesië)",
      turtlesCaption: "Alle zeven zeeschildpadsoorten wereldwijd: de eerste zes leven in Indonesische wateren, aangevuld met Kemps zeeschildpad als zevende soort."
    },
    de: {
      kicker: "Artenschutz-Enzyklopädie · Bedrohte & Endemische Wildtiere",
      title: "Bedrohte & Endemische Wildtiere Indonesiens: Nashörner, Orang-Utans, Komodowaran & Schirmarten",
      lead: "Umfassender Leitfaden über Sumatra- und Javanashorn, alle drei Orang-Utan-Arten, den Komodowaran (Daten 2026), ökologische Schlüsselrollen sowie die Schutzarten des WWF-Indonesien.",
      coverTitle: "Tropischer Regenwald als Lebensraum Bedrohter & Endemischer Wildtiere",
      coverCaption: "Luftaufnahme des Nationalparks Gunung Leuser, einem zentralen Schutzgebiet für Indonesiens bedrohte Tierwelt.",
      rhinoTitle: "Sumatra- & Javanashorn (Zusammen unter 100 Wildtiere)",
      rhinoLead: "Beide Arten sind vom Aussterben bedroht (CR). Laut dem Bericht 'State of the Rhino 2026' leben noch etwa 50 Javanashörner in Ujung Kulon und nur 34–47 Sumatra-Nashörner.",
      sumRhinoTitle: "1. Sumatra-Nashorn (Dicerorhinus sumatrensis)",
      sumRhinoCapTitle: "Sumatra-Nashorn (Dicerorhinus sumatrensis)",
      sumRhinoDesc: "Das kleinste lebende und einzige deutlich behaarte Nashorn; seit 2015 in Malaysia in freier Wildbahn ausgestorben, ist Indonesien sein letztes Refugium.",
      sumRhinoDriversTitle: "Hauptursachen der Gefährdung:",
      sumRhinoDrivers: [
        "Populationsfragmentierung in kleinen, isolierten Waldstücken.",
        "Fruchtbarkeitsstörungen bei Weibchen ohne regelmäßige Paarung.",
        "Wilderei und anhaltender Regenwaldverlust."
      ],
      javRhinoTitle: "2. Javanashorn (Rhinoceros sondaicus)",
      javRhinoCapTitle: "Javanashorn (Rhinoceros sondaicus)",
      javRhinoDesc: "Die gesamte verbliebene Weltpopulation lebt ausschließlich im Nationalpark Ujung Kulon auf West-Java.",
      javRhinoDrivers: [
        "Risiko eines einzigen Lebensraums (Tsunamis durch Anak Krakatau & Krankheitsausbrüche).",
        "Schwere Wildereiverluste zwischen 2019 und 2023 vor Zerschlagung der Netzwerke.",
        "Nahrungskonkurrenz durch die invasive Langkap-Palme (Arenga obtusifolia)."
      ],
      rhinoCompareCols: ["Merkmal", "Sumatra-Nashorn", "Javanashorn"],
      rhinoCompareRows: [
        ["Wissenschaftlicher Name", "Dicerorhinus sumatrensis", "Rhinoceros sondaicus"],
        ["IUCN-Status", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Population (2026)", "34–47 Individuen", "Rund 50 Individuen (47 bestätigt)"],
        ["Hörner", "2 Hörner (vorderes länger)", "1 Horn (meist nur Männchen)"],
        ["Hornlänge", "Vorne: 15–25 cm; Hinten: ~10 cm", "Durchschnitt 20–25 cm"],
        ["Körpergewicht", "500–900 kg (kleinste Art)", "900–2.300 kg"],
        ["Schulterhöhe", "1,1–1,45 Meter", "1,4–1,7 Meter"],
        ["Körperlänge", "2,4–3,1 Meter", "3,0–4,0 Meter"],
        ["Haut & Fell", "Rotbraun, dicht behaart, dünne Falten", "Dunkelgrau, haarlos, dicke Panzerfalten"],
        ["Verbreitung", "Sumatra (Leuser, Way Kambas, BBS) & Kalimantan", "Ausschließlich Nationalpark Ujung Kulon, Banten"],
        ["Zuchtprogramm", "Ja (Sumatran Rhino Sanctuary, Way Kambas)", "Nicht in Zoos; nur JRSCA-Schutzgebiet"]
      ],
      lawTitle: "Offizieller Schutzstatus & Rechtsrahmen",
      lawCols: ["Rahmenwerk", "Status", "Bedeutung"],
      lawRows: [
        ["IUCN Red List", "Critically Endangered (CR)", "Extrem hohes Aussterberisiko in unmittelbarer Zukunft (seit 1996)."],
        ["CITES", "Anhang I", "Jeglicher grenzüberschreitender kommerzieller Handel strengstens verboten."],
        ["Indonesisches Recht", "Satwa Dilindungi", "Geschützt durch Gesetz Nr. 5/1990 und Verordnung P.106/2018 mit hohen Haft- und Geldstrafen."]
      ],
      orangTitle: "Die Drei Orang-Utan-Arten Indonesiens (Alle CR)",
      orangLead: "Indonesien beherbergt als einziges Land alle drei Orang-Utan-Arten, darunter den Tapanuli-Orang-Utan als seltensten Menschenaffen der Erde.",
      orangCards: [
        {
          title: "1. Sumatra-Orang-Utan (Pongo abelii)",
          captionTitle: "Sumatra-Orang-Utan (Pongo abelii)",
          desc: "Etwa 11.694 Tiere im Norden Sumatras (Leuser-Ökosystem) laut Forstministeriumserhebung 2026.",
          bullets: [
            "Merkmale: Langes leuchtend rot-oranges Fell, schmaleres Gesicht mit Bart bei beiden Geschlechtern.",
            "Verhalten: Fast rein baumlebend (arboreal) und sozialer als Borneo-Orang-Utans."
          ],
          photos: DOC4_COMMON.sumOrangPhotos
        },
        {
          title: "2. Borneo-Orang-Utan (Pongo pygmaeus)",
          captionTitle: "Borneo-Orang-Utan (Pongo pygmaeus)",
          desc: "Geschätzt 57.350–104.700 Tiere auf Borneo; Rückgang um über 50 % in den letzten Jahrzehnten durch Brände und Rodung.",
          bullets: [
            "Merkmale: Kräftigster Körperbau mit dunklem kastanienbraunem Fell und dicken Wangenwülsten bei Männchen.",
            "Verhalten: Kommt häufiger zum Waldboden herunter (halbterrestrisch)."
          ],
          photos: DOC4_COMMON.borOrangPhotos
        },
        {
          title: "3. Tapanuli-Orang-Utan (Pongo tapanuliensis)",
          captionTitle: "Tapanuli-Orang-Utan (Pongo tapanuliensis)",
          desc: "2017 als eigene Art beschrieben, ausschließlich in Batang Toru (Nord-Sumatra) mit nur rund 716 verbliebenen Individuen.",
          bullets: [
            "Merkmale: Dichteres zimtfarbenes Lockenfell, kleinerer Schädel, markanter Schnurrbart.",
            "Verhalten: Erzeugt einen höheren und länger anhaltenden Langruf."
          ],
          photos: DOC4_COMMON.tapOrangPhotos
        }
      ],
      orangCompareCols: ["Merkmal", "Sumatra", "Borneo", "Tapanuli"],
      orangCompareRows: [
        ["Wissenschaftlicher Name", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["IUCN-Status", "Critically Endangered (CR)", "Critically Endangered (CR)", "Critically Endangered (CR)"],
        ["Population (2026)", "~11.694–13.800", "~57.350–104.700", "~716 (seltenster Menschenaffe)"],
        ["Lebensraum", "Nördlich des Tobasees (Leuser)", "Insel Borneo", "Südlich des Tobasees (Batang Toru)"],
        ["Fellfarbe & Textur", "Leuchtend orangerot, lang, glatt", "Dunkelbraun/kastanienbraun, kürzer", "Zimtbraun, lockiger und dichter"],
        ["Gesicht & Wangenwülste", "Schmales Gesicht, flache Wülste", "Breites rundes Gesicht, sehr dicke Wülste", "Kleinerer Schädel, voller Bart & Schnurrbart"],
        ["Gewicht", "Männchen: 60–90 kg; Weibchen: 30–50 kg", "Männchen: 75–100+ kg; Weibchen: 35–50 kg", "Männchen: 70–90 kg; Weibchen: 30–50 kg"]
      ],
      orangDriversTitle: "Hauptursachen des Rückgangs:",
      orangDrivers: [
        "Abholzung für Plantagen, Bergbau und Infrastruktur.",
        "Zerschneidung von Batang Toru in drei kleine Waldblöcke.",
        "Mensch-Wildtier-Konflikte sowie illegaler Jungtierhandel."
      ],
      komodoTitle: "Komodowaran (Varanus komodoensis) · Daten 2026",
      komodoCapTitle: "Komodowaran (Varanus komodoensis)",
      komodoLead: "Seit September 2021 als stark gefährdet (Endangered / EN) gelistet mit rund 3.300–3.900 wilden Exemplaren ausschließlich auf Komodo, Rinca, Flores, Gili Motang und Nusa Kode.",
      komodoBullets: [
        "Nationalpark Komodo: ca. 3.270 ± 371 Tiere (~1.619 auf Komodo, ~1.472 auf Rinca).",
        "Insel Flores (außerhalb des Parks): ca. 701 ± 131 Tiere.",
        "Haltung ex situ: 177 Tiere in 12 inländischen und 258 in 102 internationalen Einrichtungen.",
        "Weniger als 1.400 geschlechtsreife Alttiere in freier Wildbahn, ein entscheidender Schwellenwert für die IUCN-Einstufung."
      ],
      komodoTableCols: ["Merkmal", "Details zum Komodowaran"],
      komodoTableRows: [
        ["Wissenschaftlicher Name", "Varanus komodoensis"],
        ["Körperlänge", "Durchschnittlich 2–3 Meter (große Männchen > 3 Meter)"],
        ["Körpergewicht", "70–90 kg wild (über 130 kg bei reichlicher Nahrung)"],
        ["Jagd & Gift", "Wittert Aas bis 9,5 km weit, läuft 19–20 km/h und besitzt Giftdrüsen im Unterkiefer."],
        ["Parthenogenese", "Isolierte Weibchen können ohne Befruchtung fruchtbare Eier legen."]
      ],
      komodoLegalTitle: "Rechtsschutz & Gefahren:",
      komodoLegalBullets: [
        "IUCN Endangered (seit Sept 2021); CITES Anhang I; Nationaltier Indonesiens (Präsidialerlass Nr. 4/1992).",
        "Meeresspiegelanstieg und Klimawandel schränken Küstensavannen bis 2050 stark ein.",
        "58%–85% der Flores-Habitate liegen außerhalb von Schutzgebieten; zusätzlich Wilderei des Mähnenhirsches."
      ],
      ecoTitle: "Ökologische Folgen beim Verlust dieser Schlüsselarten",
      ecoLead: "Orang-Utans, Nashörner und Komodowarane sichern die Regeneration und Widerstandskraft indonesischer Wälder und Savannen.",
      ecoCases: [
        {
          title: "1. Ohne Orang-Utans: Langsamere Regenwaldverjüngung",
          photos: DOC4_COMMON.ecoOrangPhotos,
          desc: "Als fruchtfressende Baumbewohner verbreiten Orang-Utans große Baumsamen über weite Distanzen.",
          points: [
            "Große Samen gelangen kaum noch weit weg von den Mutterbäumen.",
            "Sinkende Baumartenvielfalt schwächt Wälder gegen Dürre und Feuer.",
            "Weniger Lichtlücken im Kronendach erreichen Jungpflanzen am Waldboden."
          ]
        },
        {
          title: "2. Ohne Nashörner: Überwuchertes Unterholz",
          photos: DOC4_COMMON.ecoRhinoPhotos,
          desc: "Nashörner halten Sträucher offen, verbreiten Bodensamen und schaffen Suhlen als Wasserstellen.",
          points: [
            "Ohne Beweidung überwuchern dominante Sträucher kleinere Waldpflanzen.",
            "Verlust der bodennahen Samenverbreitung.",
            "Fehlende Suhlen mindern Wasserstellen in Trockenzeiten."
          ]
        },
        {
          title: "3. Ohne Komodowarane: Gestörtes Nahrungsnetz",
          photos: DOC4_COMMON.ecoKomodoPhotos,
          desc: "Als Spitzenräuber und Aasfresser regulieren Komodowarane Pflanzenfresser und recyceln Nährstoffe.",
          points: [
            "Starke Schwankungen der Beutetiere fördern Überweidung und Hangerosion.",
            "Langsamere Beseitigung von Kadavern in trockenen Ökosystemen.",
            "Kaskadierende Verschiebungen durch das gesamte Nahrungsnetz."
          ]
        }
      ],
      ecoSummaryCols: ["Art", "Hauptlebensraum", "Ökologische Rolle", "Folge des Verlusts"],
      ecoSummaryRows: [
        ["Orang-Utan", "Regenwald Sumatra & Kalimantan", "Weiträumiger Samenverbreiter", "Langsamere Waldregeneration"],
        ["Nashorn", "Tiefland- & Küstenregenwald", "Unterholz-Regulator & Suhlenbauer", "Dichtes Gestrüpp & weniger Wasserlöcher"],
        ["Komodowaran", "Inseln von Nusa Tenggara", "Spitzenprädator & Aasfresser", "Überweidung & Hangerosion"]
      ],
      actionTitle: "Was Wir Gemeinsam Tun Können",
      actions: [
        "Brandrodung stoppen und waldbrandfreie Produkte unterstützen.",
        "Zertifizierte nachhaltige Alltagswaren ohne Lebensraumzerstörung wählen.",
        "Wilderei und illegalen Wildtierhandel konsequent ablehnen.",
        "Wissen teilen und Naturschutzprojekte vor Ort unterstützen."
      ],
      wwfTitle: "WWF-Indonesien Prioritätsarten (Schirmarten)",
      wwfLead: "Der Schutz von Schirmarten bewahrt automatisch ganze Ökosysteme für Hunderte Begleitarten.",
      wwfTerTitle: "1. Prioritäre Landarten",
      wwfTerCols: ["Art", "IUCN-Status", "Merkmale & Ökologische Rolle"],
      wwfTerRows: [
        ["Sumatra-Tiger", "Critically Endangered", "Kleinster Tiger; reguliert Pflanzenfresser für gesunde Wälder."],
        ["Orang-Utan", "Critically Endangered", "'Gärtner des Waldes' durch weitreichende Samenverbreitung."],
        ["Sumatra-Elefant", "Critically Endangered", "Schafft Waldpfade und verbreitet große Pflanzensamen."],
        ["Java- & Sumatra-Nashorn", "Critically Endangered", "Pflegt Tieflandwälder und Unterholzvegetation."],
        ["Anoa & Hirscheber (Babirusa)", "Endangered & Vulnerable", "Endemisch auf Sulawesi; Zwergwald-Büffel und aufwärts gebogene Eckzähne."]
      ],
      wwfMarTitle: "2. Prioritäre Meeres- & Süßwasserarten",
      wwfMarCols: ["Art", "IUCN-Status", "Merkmale & Ökologische Rolle"],
      wwfMarRows: [
        ["Meeresschildkröten (6 Arten)", "Vulnerable bis CR", "Erhalten Seegraswiesen, regulieren Korallenschwämme und Quallen."],
        ["Walhai (Rhincodon typus)", "Endangered", "Größter Fisch der Welt; Filtrierer und Indikator nährstoffreicher Meere."],
        ["Mantarochen", "Endangered & Vulnerable", "4–7 m Spannweite; fördern Nährstoffkreisläufe und nachhaltigen Tauchtourismus."],
        ["Mahakam-Irawadidelfin", "Critically Endangered", "Auf den Mahakam-Fluss in Ost-Kalimantan beschränkte Süßwasserpopulation."],
        ["Wale, Delfine & Dugong", "Vulnerable bis EN", "Dugongs pflegen Küstenseegras; Wale fördern den Ozean-Nährstoffkreislauf."]
      ],
      turtlesTitle: "Echte Fotogalerie: Alle 7 Meeresschildkrötenarten der Welt (6 in Indonesien)",
      turtlesCaption: "Alle sieben Meeresschildkrötenarten weltweit: sechs davon sind in indonesischen Gewässern heimisch, ergänzt durch die Atlantik-Bastardschildkröte als siebte Art."
    },
    fr: {
      kicker: "Encyclopédie de la Conservation · Faune Menacée & Endémique",
      title: "Faune Menacée et Endémique d'Indonésie : Rhinocéros, Orangs-outans, Komodo & Espèces Parapluies",
      lead: "Guide complet sur les rhinocéros de Sumatra et de Java, les trois espèces d'orangs-outans, le dragon de Komodo (données 2026), les impacts écologiques de leur disparition et les espèces prioritaires du WWF-Indonésie.",
      coverTitle: "Forêt Tropicale d'Indonésie : Habitat de la Faune Menacée",
      coverCaption: "Photographie aérienne du parc national de Gunung Leuser, refuge majeur pour la faune endémique indonésienne.",
      rhinoTitle: "Rhinocéros de Sumatra & de Java (Moins de 100 Individus Réunis)",
      rhinoLead: "Les deux espèces sont en danger critique (CR). Selon le rapport State of the Rhino 2026, il reste environ 50 rhinocéros de Java et 34 à 47 rhinocéros de Sumatra à l'état sauvage.",
      sumRhinoTitle: "1. Rhinocéros de Sumatra (Dicerorhinus sumatrensis)",
      sumRhinoCapTitle: "Rhinocéros de Sumatra (Dicerorhinus sumatrensis)",
      sumRhinoDesc: "Le plus petit et le seul rhinocéros actuel recouvert de poils. Déclaré éteint à l'état sauvage en Malaisie en 2015, l'Indonésie est son ultime refuge.",
      sumRhinoDriversTitle: "Facteurs principaux d'extinction :",
      sumRhinoDrivers: [
        "Fragmentation des populations en petites poches forestières isolées.",
        "Troubles reproductifs chez les femelles restant trop longtemps sans s'accoupler.",
        "Braconnage des cornes et déforestation continue."
      ],
      javRhinoTitle: "2. Rhinocéros de Java (Rhinoceros sondaicus)",
      javRhinoCapTitle: "Rhinocéros de Java (Rhinoceros sondaicus)",
      javRhinoDesc: "Toute la population mondiale survivante est confinée au parc national d'Ujung Kulon, à Banten.",
      javRhinoDrivers: [
        "Vulnérabilité d'un habitat unique exposé aux tsunamis du volcan Anak Krakatau et aux épidémies.",
        "Braconnage sévère entre 2019 et 2023 avant le démantèlement des réseaux.",
        "Compétition alimentaire avec le palmier invasif langkap (Arenga obtusifolia)."
      ],
      rhinoCompareCols: ["Caractéristique", "Rhinocéros de Sumatra", "Rhinocéros de Java"],
      rhinoCompareRows: [
        ["Nom scientifique", "Dicerorhinus sumatrensis", "Rhinoceros sondaicus"],
        ["Statut UICN", "En danger critique (CR)", "En danger critique (CR)"],
        ["Population estimée (2026)", "34–47 individus", "Environ 50 individus (47 confirmés)"],
        ["Nombre de cornes", "2 cornes (avant plus longue)", "1 corne (généralement mâles)"],
        ["Longueur de corne", "Avant : 15–25 cm ; Arrière : ~10 cm", "Moyenne 20–25 cm"],
        ["Poids corporel", "500–900 kg (plus petite espèce)", "900–2 300 kg"],
        ["Hauteur au garrot", "1,1–1,45 mètre", "1,4–1,7 mètre"],
        ["Longueur du corps", "2,4–3,1 mètres", "3,0–4,0 mètres"],
        ["Peau & Pelage", "Brun rougeâtre, poilu, plis fins", "Gris foncé, glabre, plis épais"],
        ["Répartition", "Sumatra (Leuser, Way Kambas, BBS) & Kalimantan", "Exclusivement Ujung Kulon, Banten"],
        ["Reproduction en captivité", "Oui (Sanctuaire Way Kambas)", "Aucun en zoo ; zone semi-naturelle (JRSCA)"]
      ],
      lawTitle: "Statut Officiel & Cadre Juridique",
      lawCols: ["Cadre", "Statut", "Impact Juridique"],
      lawRows: [
        ["Liste Rouge UICN", "En danger critique (CR)", "Risque extrêmement élevé d'extinction imminente (classé CR depuis 1996)."],
        ["CITES", "Annexe I", "Tout commerce international d'animaux ou de cornes strictement interdit."],
        ["Loi Indonésienne", "Satwa Dilindungi", "Protégé par la loi n° 5/1990 et le règlement P.106/2018 avec peines de prison et lourdes amendes."]
      ],
      orangTitle: "Les Trois Espèces d'Orangs-outans d'Indonésie (Toutes en Danger Critique)",
      orangLead: "L'Indonésie est le seul pays au monde abritant les trois espèces d'orangs-outans, dont l'orang-outan de Tapanuli, le grand singe le plus rare de la planète.",
      orangCards: [
        {
          title: "1. Orang-outan de Sumatra (Pongo abelii)",
          captionTitle: "Orang-outan de Sumatra (Pongo abelii)",
          desc: "Environ 11 694 individus dans le nord de Sumatra (écosystème de Leuser) selon l'enquête ministérielle de 2026.",
          bullets: [
            "Traits : Pelage long roux-orangé vif, visage fin barbu, disques jugaux plats chez les mâles.",
            "Comportement : Mode de vie presque exclusivement arboricole et plus sociable."
          ],
          photos: DOC4_COMMON.sumOrangPhotos
        },
        {
          title: "2. Orang-outan de Bornéo (Pongo pygmaeus)",
          captionTitle: "Orang-outan de Bornéo (Pongo pygmaeus)",
          desc: "57 350 à 104 700 individus estimés, mais en baisse de plus de 50 % suite aux incendies et à la déforestation.",
          bullets: [
            "Traits : Carrure la plus massive, pelage brun foncé et larges disques faciaux chez les mâles.",
            "Comportement : Descend plus souvent au sol forestier entre les arbres."
          ],
          photos: DOC4_COMMON.borOrangPhotos
        },
        {
          title: "3. Orang-outan de Tapanuli (Pongo tapanuliensis)",
          captionTitle: "Orang-outan de Tapanuli (Pongo tapanuliensis)",
          desc: "Identifié en 2017 et limité à l'écosystème de Batang Toru (Sumatra Nord) avec environ 716 survivants.",
          bullets: [
            "Traits : Crâne plus petit, pelage cannelle bouclé et dense, moustache et barbe marquées.",
            "Comportement : Émet un long cri plus aigu et prolongé."
          ],
          photos: DOC4_COMMON.tapOrangPhotos
        }
      ],
      orangCompareCols: ["Caractéristique", "Sumatra", "Bornéo", "Tapanuli"],
      orangCompareRows: [
        ["Nom scientifique", "Pongo abelii", "Pongo pygmaeus", "Pongo tapanuliensis"],
        ["Statut UICN", "En danger critique (CR)", "En danger critique (CR)", "En danger critique (CR)"],
        ["Population (2026)", "~11 694–13 800", "~57 350–104 700", "~716 (grand singe le plus rare)"],
        ["Habitat", "Nord du lac Toba (Leuser)", "Île de Bornéo", "Sud du lac Toba (Batang Toru)"],
        ["Pelage", "Roux-orangé vif, long, droit", "Brun foncé, plus court", "Cannelle, plus bouclé et dense"],
        ["Visage & Disques", "Visage fin, disques plats", "Visage large, disques très épais", "Crâne plus petit, barbe et moustache"],
        ["Poids adulte", "Mâles : 60–90 kg ; Femelles : 30–50 kg", "Mâles : 75–100+ kg ; Femelles : 35–50 kg", "Mâles : 70–90 kg ; Femelles : 30–50 kg"]
      ],
      orangDriversTitle: "Principales Causes du Déclin :",
      orangDrivers: [
        "Déforestation pour les plantations industrielles, les mines et les routes.",
        "Fragmentation de Batang Toru en trois petits îlots forestiers.",
        "Conflits avec les cultures et trafic illégal de jeunes individus."
      ],
      komodoTitle: "Dragon de Komodo (Varanus komodoensis) · Données 2026",
      komodoCapTitle: "Dragon de Komodo (Varanus komodoensis)",
      komodoLead: "Classé En danger (EN) depuis 2021 avec 3 300 à 3 900 individus sauvages endémiques des îles de Komodo, Rinca, Flores, Gili Motang et Nusa Kode.",
      komodoBullets: [
        "Parc National de Komodo : ~3 270 ± 371 individus (~1 619 à Komodo, ~1 472 à Rinca).",
        "Île de Flores (hors parc) : ~701 ± 131 individus.",
        "Institutions ex-situ : 177 dans 12 centres nationaux et 258 dans 102 établissements internationaux.",
        "Moins de 1 400 adultes reproducteurs dans la nature, seuil clé du classement UICN."
      ],
      komodoTableCols: ["Aspect", "Détails du Dragon de Komodo"],
      komodoTableRows: [
        ["Nom scientifique", "Varanus komodoensis"],
        ["Longueur", "En moyenne 2–3 mètres (grands mâles > 3 mètres)"],
        ["Poids", "70–90 kg dans la nature (plus de 130 kg avec proies abondantes)"],
        ["Chasse & Venin", "Détecte une charogne jusqu'à 9,5 km, court à 19–20 km/h avec glandes à venin anticoagulantes."],
        ["Parthénogenèse", "Les femelles isolées peuvent pondre des œufs viables sans fécondation mâle."]
      ],
      komodoLegalTitle: "Protections & Menaces Principales :",
      komodoLegalBullets: [
        "UICN En danger (sept. 2021) ; CITES Annexe I ; Animal National d'Indonésie (Décret n° 4/1992).",
        "Réchauffement climatique et hausse du niveau marin réduisant les savanes côtières d'ici 2050.",
        "58% à 85% de l'habitat à Flores hors zones protégées et braconnage du cerf de Timor."
      ],
      ecoTitle: "Conséquences Écologiques sans ces Espèces Clés",
      ecoLead: "Orangs-outans, rhinocéros et dragons de Komodo maintiennent l'équilibre et la résilience des forêts et savanes indonésiennes.",
      ecoCases: [
        {
          title: "1. Sans Orangs-outans : Régénération Forestière Ralentie",
          photos: DOC4_COMMON.ecoOrangPhotos,
          desc: "Grands disperseurs de graines forestières sur de longues distances dans la canopée.",
          points: [
            "Les arbres à grosses graines ne se dispersent plus loin des arbres parents.",
            "Moindre diversité végétale et moindre résistance aux incendies.",
            "Moins d'ouvertures lumineuses dans la canopée."
          ]
        },
        {
          title: "2. Sans Rhinocéros : Sous-bois Envahi & Sentiers Fermés",
          photos: DOC4_COMMON.ecoRhinoPhotos,
          desc: "Les rhinocéros façonnent les broussailles, dispersent les graines au sol et entretiennent les mares.",
          points: [
            "Les arbustes dominants étouffent les petites plantes sans broutage.",
            "Perte de dissémination des graines au sol.",
            "Disparition des mares de boue vitales en saison sèche."
          ]
        },
        {
          title: "3. Sans Dragons de Komodo : Chaîne Alimentaire Perturbée",
          photos: DOC4_COMMON.ecoKomodoPhotos,
          desc: "Prédateurs et charognards au sommet des îles de Nusa Tenggara.",
          points: [
            "Fluctuations de proies et érosion accrue des pentes sèches.",
            "Élimination ralentie des carcasses et recyclage nutritif réduit.",
            "Déséquilibres en cascade dans toute la chaîne trophique."
          ]
        }
      ],
      ecoSummaryCols: ["Espèce", "Habitat Principal", "Rôle Écologique", "Impact si Perdue"],
      ecoSummaryRows: [
        ["Orang-outan", "Forêts de Sumatra & Kalimantan", "Disperseur de graines & canopée", "Régénération ralentie & moindre diversité"],
        ["Rhinocéros", "Forêts denses de plaine & côtières", "Herbivore du sous-bois & mares", "Broussailles denses & moins de points d'eau"],
        ["Dragon de Komodo", "Îles de Nusa Tenggara", "Prédateur apical & charognard", "Fluctuation des proies & érosion des pentes"]
      ],
      actionTitle: "Ce Que Nous Pouvons Faire Ensemble",
      actions: [
        "Stopper le défrichement par le feu et soutenir des pratiques sans déforestation.",
        "Choisir des produits certifiés durables préservant les habitats naturels.",
        "Rejeter le braconnage et le trafic d'espèces protégées.",
        "Sensibiliser et soutenir les organisations de conservation sur le terrain."
      ],
      wwfTitle: "Espèces Parapluies Prioritaires du WWF-Indonésie",
      wwfLead: "Protéger ces espèces parapluies préserve automatiquement des écosystèmes entiers et des centaines d'espèces associées.",
      wwfTerTitle: "1. Espèces Terrestres Prioritaires",
      wwfTerCols: ["Espèce", "Statut UICN", "Description & Rôle Écologique"],
      wwfTerRows: [
        ["Tigre de Sumatra", "En danger critique", "Plus petite sous-espèce de tigre ; régule les populations d'herbivores."],
        ["Orang-outan", "En danger critique", "'Jardinier de la forêt' dispersant les graines de fruits sur de vastes zones."],
        ["Éléphant de Sumatra", "En danger critique", "Ouvre des sentiers naturels et disperse de grosses graines."],
        ["Rhinocéros de Java & Sumatra", "En danger critique", "Maintient l'équilibre végétal des forêts de basse altitude."],
        ["Anoa & Babiroussa", "En danger & Vulnérable", "Endémiques de Sulawesi : buffle nain solitaire et suidé aux défenses recourbées."]
      ],
      wwfMarTitle: "2. Espèces Marines & d'Eau Douce Prioritaires",
      wwfMarCols: ["Espèce", "Statut UICN", "Description & Rôle Écologique"],
      wwfMarRows: [
        ["Tortues Marines (6 espèces en Indonésie)", "Vulnérable à CR", "Préservent les herbiers marins, contrôlent les éponges et les méduses."],
        ["Requin-baleine (Rhincodon typus)", "En danger", "Plus grand poisson du monde ; filtreur et indicateur d'eaux riches en nutriments."],
        ["Raies Manta (Mobula birostris & M. alfredi)", "En danger & Vulnérable", "4 à 7 m d'envergure ; soutiennent le cycle marin et l'écotourisme durable."],
        ["Dauphin de l'Irrawaddy (Mahakam)", "En danger critique", "Population d'eau douce limitée au fleuve Mahakam (Kalimantan Est)."],
        ["Baleines, Dauphins & Dugong", "Vulnérable à EN", "Les dugongs entretiennent les herbiers côtiers et les baleines fertilisent les océans."]
      ],
      turtlesTitle: "Galerie Photo Authentique : Les 7 Espèces Mondiales de Tortues Marines (6 en Indonésie)",
      turtlesCaption: "Les sept espèces de tortues marines au monde : les six premières fréquentent les eaux indonésiennes, complétées par la tortue de Kemp comme septième espèce mondiale."
    }
  };

  var DOC3_TEXT = {
    id: {
      kicker: "Laporan Satwa Terancam Kebakaran Hutan · 2026",
      title: "Daftar Satwa Langka dan Endemik Terancam Kebakaran Hutan (Sumatera, Kalimantan & Papua)",
      lead: "Laporan khusus ini merinci 10 satwa terancam punah di Sumatera dan Kalimantan beserta 10 satwa endemik dan terancam di Wilayah Papua yang terdampak kebakaran hutan dan lahan (Karhutla) tahun 2026.",
      listTitle: "Daftar Satwa Langka dan Endemik yang Terancam Kebakaran Hutan"
    },
    en: {
      kicker: "Wildfire Threatened Species Report · 2026",
      title: "List of Endangered and Endemic Animals Threatened by Forest Fires (Sumatra, Borneo & Papua)",
      lead: "This dedicated dossier details 10 endangered animals across Sumatra and Borneo alongside 10 endemic and threatened species in Indonesia's Papua Region impacted by 2026 forest and land fires (Karhutla).",
      listTitle: "List of Endangered and Endemic Animals Threatened by Forest Fires"
    },
    nl: {
      kicker: "Rapport Bosbranden & Wilde Dieren · 2026",
      title: "Lijst van Bedreigde en Endemische Dieren door Bosbranden (Sumatra, Borneo & Papoea)",
      lead: "Dit overzicht beschrijft 10 bedreigde diersoorten op Sumatra en Borneo en 10 endemische en bedreigde soorten in de regio Papoea die in 2026 door bosbranden (Karhutla) worden bedreigd.",
      listTitle: "Lijst van Bedreigde en Endemische Dieren door Bosbranden"
    },
    de: {
      kicker: "Bericht Waldbrände & Wildtiere · 2026",
      title: "Liste Bedrohter und Endemischer Tiere durch Waldbrände (Sumatra, Borneo & Papua)",
      lead: "Dieser Bericht dokumentiert 10 bedrohte Tierarten auf Sumatra und Borneo sowie 10 endemische und bedrohte Arten der Region Papua, die 2026 durch Wald- und Landbrände (Karhutla) gefährdet sind.",
      listTitle: "Liste der durch Waldbrände Bedrohten und Endemischen Tiere"
    },
    fr: {
      kicker: "Dossier Feux de Forêt & Faune · 2026",
      title: "Liste des Espèces Menacées et Endémiques Touchées par les Feux de Forêt (Sumatra, Bornéo & Papouasie)",
      lead: "Ce dossier présente 10 espèces menacées à Sumatra et Bornéo ainsi que 10 espèces endémiques et menacées de Papouasie indonésienne affectées par les feux de forêt (Karhutla) en 2026.",
      listTitle: "Liste des Espèces Menacées et Endémiques Touchées par les Feux de Forêt"
    }
  };

  return {
    UI: UI,
    DOC1_COMMON: DOC1_COMMON,
    DOC1_TEXT: DOC1_TEXT,
    DOC2_TEXT: DOC2_TEXT,
    FIRE_STORIES_COMMON: FIRE_STORIES_COMMON,
    FIRE_STORIES_TEXT: FIRE_STORIES_TEXT,
    DOC3_TEXT: DOC3_TEXT,
    DOC4_COMMON: DOC4_COMMON,
    DOC4_TEXT: DOC4_TEXT,
    RESCUE_CARRY_IMG: IMG + "orangutan_rescue_carry.jpg"
  };
})();
