// Each question has 3 versions: uz (Uzbek), ru (Russian), en (English).
// Each version has: question (shown) and answer (hidden word).
// Spaces, hyphens, apostrophes and digits inside an answer are shown automatically and must be typed in GUESS THE WORD.
// To add a question, copy a whole block, separate blocks with a comma.
const QUESTIONS = [
  {
    uz: { question: "Eni 45 sm bo‘lgan, maxsus tayyorlangan o‘ram bo‘ylami bo‘lib, turbinali qurilmalarning shlangi va dastaklarining bosh qismini hamda so‘lak tortgichni himoyalash uchun qulay vosita nima?", answer: "DISPOZA-SHILD-3" },
    ru: { question: "Какое средство в виде специально подготовленного рулона шириной 45 см удобно использовать для защиты шлангов и рукояток турбинных установок, их головной части, а также слюноотсоса?", answer: "ДИСПОЗА-ШИЛД-3" },
    en: { question: "What is the convenient means, a specially prepared roll 45 cm wide, for protecting the hoses and handpieces (head parts) of turbine units and the saliva ejector?", answer: "DISPOZA-SHILD-3" }
  },
  {
    uz: { question: "Yuz-jag‘ sohasida yot jismning qay tarzda va qaysi bo‘shliqda joylashgani haqida ma’lumot beruvchi diagnostika usuli qanday ataladi?", answer: "STEREORENTGENOGRAFIYA" },
    ru: { question: "Как называется диагностический метод, дающий информацию о том, каким образом и в какой полости челюстно-лицевой области расположено инородное тело?", answer: "СТЕРЕОРЕНТГЕНОГРАФИЯ" },
    en: { question: "What is the diagnostic method that gives information about how and in which cavity of the maxillofacial region a foreign body is located?", answer: "STEREORADIOGRAPHY" }
  },
  {
    uz: { question: "Emalning bo‘ylama kesimida emal-dentin chegarasidan boshlanib, emal yuzasiga yo‘naluvchi och va to‘q rangli optik chiziqlar nima deb ataladi?", answer: "GUNTNER-SHEREGER CHIZIQLARI" },
    ru: { question: "Как называются светлые и тёмные оптические линии на продольном срезе эмали, начинающиеся от эмалево-дентинной границы и идущие к поверхности эмали?", answer: "ПОЛОСЫ ГУНТЕРА-ШРЕГЕРА" },
    en: { question: "What are the light and dark optical lines on a longitudinal section of enamel, starting at the enamel-dentin junction and running toward the enamel surface, called?", answer: "HUNTER-SCHREGER BANDS" }
  },
  {
    uz: { question: "Qaysi nazariyaga ko‘ra, ekzogen omillar ta’sirida dastlab odontoblastlarning funksional, keyinchalik morfologik o‘zgarishlari yuzaga keladi va odontoblastlar trofik markaz hisoblanadi?", answer: "LUKOMSKIY TROFIK NAZARIYASI" },
    ru: { question: "Согласно какой теории под действием экзогенных факторов сначала возникают функциональные, а затем морфологические изменения одонтобластов, и одонтобласты являются трофическим центром?", answer: "ТРОФИЧЕСКАЯ ТЕОРИЯ ЛУКОМСКОГО" },
    en: { question: "According to which theory do functional, and later morphological, changes of odontoblasts first arise under the influence of exogenous factors, with odontoblasts regarded as the trophic center?", answer: "LUKOMSKY TROPHIC THEORY" }
  },
  {
    uz: { question: "Zaxm kasalligi bor ayoldan tug‘ilgan bolalarda tishlar shaklining o‘zgarishi ham kuzatiladi. Bularga ................... ............... ............. tishlari misol bo‘la oladi.", answer: "GETCHINSON PFLUGER FURNE" },
    ru: { question: "У детей, рождённых от женщин, больных сифилисом, наблюдаются также изменения формы зубов. К ним относятся зубы ................... ............... ............. .", answer: "ГЕТЧИНСОНА ПФЛЮГЕРА ФУРНЬЕ" },
    en: { question: "Changes in tooth shape are also observed in children born to women with syphilis. Examples include the teeth of ................... ............... ............. .", answer: "HUTCHINSON PFLUGER FOURNIER" }
  },
  {
    uz: { question: "Tishlar kulrang yoki sariq rangda chiqishi, toj qismining erta va tez yemirilishi, emalning sinishi hamda ochilib qolgan dentinning yumshashi va jigarrang tusga kirishi bilan tavsiflanadigan irsiy tish nuqsoni qanday ataladi?", answer: "STENTON-KAPDEPON DISPLAZIYASI" },
    ru: { question: "Как называется наследственный дефект зубов, характеризующийся прорезыванием зубов серого или жёлтого цвета, ранним и быстрым разрушением коронки, ломкостью эмали, а также размягчением и буроватым окрашиванием обнажённого дентина?", answer: "ДИСПЛАЗИЯ СТЕНТОНА-КАПДЕПОНА" },
    en: { question: "What is the hereditary tooth defect characterized by gray or yellow teeth at eruption, early and rapid wear of the crown, enamel fracture, and softening and brown discoloration of exposed dentin?", answer: "STAINTON-CAPDEPONT DYSPLASIA" }
  },
  {
    uz: { question: "Emal va dentin yuzalariga adgeziv qo‘llashdan oldin fosfor kislotasi yordamida birgalikda ishlov berishga asoslangan usul qanday ataladi?", answer: "TOTAL ETCH TEXNIKASI" },
    ru: { question: "Как называется метод, основанный на совместной обработке поверхностей эмали и дентина фосфорной кислотой перед нанесением адгезива?", answer: "ТЕХНИКА ТОТАЛЬНОГО ТРАВЛЕНИЯ" },
    en: { question: "What is the technique based on treating enamel and dentin surfaces together with phosphoric acid before applying the adhesive called?", answer: "TOTAL ETCH TECHNIQUE" }
  },
  {
    uz: { question: "Kompozit restavratsiya va tabiiy tish to‘qimalari bir yorug‘lik manbai ostida bir xil rangda ko‘rinib, boshqa yorug‘lik manbai ostida esa rang jihatidan farqlanishi bilan tavsiflanadigan optik hodisa nima deb ataladi?", answer: "METAMERIZM" },
    ru: { question: "Как называется оптическое явление, при котором композитная реставрация и ткани естественного зуба при одном источнике света выглядят одинаково, а при другом источнике света отличаются по цвету?", answer: "МЕТАМЕРИЗМ" },
    en: { question: "What is the optical phenomenon in which a composite restoration and natural tooth tissues look the same color under one light source but differ in color under another light source called?", answer: "METAMERISM" }
  },
  {
    uz: { question: "Tabiiy yorug‘likda tish emalining rangpar yaltiroqlik chiqarishi, qisqa to‘lqinli ko‘k va uzoq to‘lqinli qizil nurlarning turlicha tarqalishi natijasida yuzaga keladigan optik effekt nima deb ataladi?", answer: "OPALESSENSIYA" },
    ru: { question: "Как называется оптический эффект, при котором эмаль зуба при естественном освещении даёт бледное мерцание, возникающий из-за различного рассеивания коротковолновых синих и длинноволновых красных лучей?", answer: "ОПАЛЕСЦЕНЦИЯ" },
    en: { question: "What is the optical effect called in which tooth enamel gives off a pale shimmer in natural light, resulting from the different scattering of short-wavelength blue and long-wavelength red rays?", answer: "OPALESCENCE" }
  },
  {
    uz: { question: "Tish qattiq to‘qimalarining sezuvchanligi ortib, harorat, kimyoviy va mexanik ta’sirlar natijasida og‘riq yuzaga kelishi bilan kechadigan, tish yemirilishi, ponasimon nuqson, eroziya va emal nekrozida ham kuzatiladigan holat (belgi) nima?", answer: "GIPERESTEZIYA" },
    ru: { question: "Что за состояние (признак), при котором повышается чувствительность твёрдых тканей зуба и возникает боль от температурных, химических и механических воздействий, наблюдаемое также при стирании зубов, клиновидном дефекте, эрозии и некрозе эмали?", answer: "ГИПЕРЕСТЕЗИЯ" },
    en: { question: "What is the condition (sign) in which the sensitivity of hard dental tissues increases and pain arises from temperature, chemical and mechanical effects, also seen in tooth wear, wedge-shaped defects, erosion and enamel necrosis?", answer: "HYPERESTHESIA" }
  }
];
