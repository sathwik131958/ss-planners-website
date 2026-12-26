import { formatRate, PACKAGE_RATE_MAX, PACKAGE_RATE_MIN } from "@/lib/estimate";

export type Localized = { en: string; te: string };
type PackageItem = { number: number; label: Localized; detail: Localized; highlight?: Localized };
type PackageGroup = { title: Localized; items: PackageItem[] };

const i = (number: number, label: Localized, detail: Localized, highlight?: Localized): PackageItem => ({ number, label, detail, highlight });

export const constructionPackage = {
  name: { en: "Construction Package & Product Quality", te: "Construction Package & Product Quality" },
  price: `${formatRate(PACKAGE_RATE_MIN)}–${formatRate(PACKAGE_RATE_MAX)}`,
  unit: { en: "per sq. ft.", te: "చదరపు అడుగుకు" },
  summary: { en: "One construction package based on the supplied brochure specifications.", te: "సరఫరా చేసిన బ్రోచర్ వివరాల ఆధారంగా ఒకే నిర్మాణ ప్యాకేజీ." },
  photos: ["/images/construction-package-01.png", "/images/construction-package-02.png"],
  groups: [
    { title: { en: "Foundation and structure", te: "పునాది మరియు నిర్మాణం" }, items: [
      i(1, { en: "RCC foundation", te: "ఆర్‌సీసీ పునాది" }, { en: "Down to hard morram, with up to 4 ft of morram filling to bed level.", te: "గట్టి మొరం వరకు పునాది; బెడ్ లెవల్ వరకు 4 అడుగుల వరకు మొరం నింపడం." }, { en: "Extra fill height is charged separately.", te: "అదనపు ఎత్తుకు వేరుగా ఛార్జీ ఉంటుంది." }),
      i(2, { en: "Pillar size", te: "పిల్లర్ పరిమాణం" }, { en: "The brochure prints a 9/14 pillar size.", te: "బ్రోచర్‌లో పిల్లర్ పరిమాణం 9/14గా ఉంది." }, { en: "A larger size costs extra.", te: "పెద్ద పరిమాణానికి అదనపు ఖర్చు." }),
      i(3, { en: "Pillar steel", te: "పిల్లర్ స్టీల్" }, { en: "Four 16 mm rods and two 12 mm rods, as printed in the brochure.", te: "బ్రోచర్ ప్రకారం నాలుగు 16 మి.మీ. రాడ్లు, రెండు 12 మి.మీ. రాడ్లు." }),
      i(4, { en: "Steel brands", te: "స్టీల్ బ్రాండ్లు" }, { en: "M.S. Life, JSW, Radha TMT or Suguna TMT.", te: "ఎం.ఎస్. లైఫ్, జేఎస్‌డబ్ల్యూ, రాధా టీఎంటీ లేదా సుగుణ టీఎంటీ." }),
      i(5, { en: "Brickwork", te: "ఇటుక పని" }, { en: "Lightweight red bricks.", te: "తక్కువ బరువున్న ఎర్ర ఇటుకలు." }),
      i(6, { en: "Wall thickness", te: "గోడల మందం" }, { en: "Outside walls 9 in; inside walls 4 in.", te: "బయటి గోడలు 9 అంగుళాలు; లోపలి గోడలు 4 అంగుళాలు." }),
    ] },
    { title: { en: "Cement and sand", te: "సిమెంట్ మరియు ఇసుక" }, items: [
      i(7, { en: "Foundation-to-slab cement", te: "పునాది నుండి స్లాబ్ వరకు సిమెంట్" }, { en: "UltraTech or Ambuja PPC from foundation through slab.", te: "పునాది నుండి స్లాబ్ వరకు అల్ట్రాటెక్ లేదా అంబుజా పీపీసీ." }),
      i(8, { en: "Other cement work", te: "ఇతర పనులకు సిమెంట్" }, { en: "Bangur, Maha or Birla Shakthi PPC for construction, plastering and tile work.", te: "నిర్మాణం, ప్లాస్టరింగ్, టైల్స్ పనులకు బంగూర్, మహా లేదా బిర్లా శక్తి పీపీసీ." }),
      i(9, { en: "Sand", te: "ఇసుక" }, { en: "Godavari sand or good-quality local sand.", te: "గోదావరి ఇసుక లేదా మంచి నాణ్యత గల స్థానిక ఇసుక." }),
    ] },
    { title: { en: "Surface finish, paint and flooring", te: "ఫినిషింగ్, పెయింట్ మరియు ఫ్లోరింగ్" }, items: [
      i(10, { en: "Wall finish", te: "గోడల ఫినిషింగ్" }, { en: "Cement sponge finish inside and outside.", te: "లోపల, బయట సిమెంట్ స్పాంజ్ ఫినిషింగ్." }),
      i(11, { en: "Paint", te: "పెయింట్" }, { en: "Asian Paints Tractor Emulsion inside; Asian Paints ACE outside, including elevation painting.", te: "లోపల ఏషియన్ పెయింట్స్ ట్రాక్టర్ ఎమల్షన్; బయట, ఎలివేషన్‌కు ఏషియన్ పెయింట్స్ ఏస్." }),
      i(12, { en: "Flooring and tiles", te: "ఫ్లోరింగ్ మరియు టైల్స్" }, { en: "Floor tiles, marble or granite ₹70/sq ft; parking tiles ₹280/box; bathroom and pooja tiles ₹300/box each.", te: "ఫ్లోరింగ్ టైల్స్, మార్బుల్ లేదా గ్రానైట్ ₹70/చ.అ.; పార్కింగ్ టైల్స్ ₹280/బాక్స్; బాత్రూమ్, పూజా గది టైల్స్ ₹300/బాక్స్." }, { en: "Staircase tiles cost extra; brochure rate ₹300/box.", te: "మెట్ల టైల్స్‌కు అదనపు ఖర్చు; బ్రోచర్ ధర ₹300/బాక్స్." }),
    ] },
    { title: { en: "Kitchen, electrical and plumbing", te: "వంటగది, విద్యుత్ మరియు ప్లంబింగ్" }, items: [
      i(13, { en: "Kitchen", te: "వంటగది" }, { en: "Granite platform and sink. The brochure lists 2 ft-high granite work at ₹150/sq ft.", te: "గ్రానైట్ ప్లాట్‌ఫామ్, సింక్. 2 అడుగుల ఎత్తు గ్రానైట్ పనికి ₹150/చ.అ. అని బ్రోచర్‌లో ఉంది." }),
      i(14, { en: "Electrical", te: "విద్యుత్ పని" }, { en: "Finolex or Goldmedal wire; Sudhakar or RC Gold pipes. Light and fan points in all rooms; Goldmedal switches up to ₹30 each; two-way switches in bedrooms, hall TV point, and one fridge socket with switch.", te: "ఫినోలెక్స్ లేదా గోల్డ్‌మెడల్ వైర్లు; సుధాకర్ లేదా ఆర్‌సీ గోల్డ్ పైపులు. అన్ని గదుల్లో లైట్, ఫ్యాన్ పాయింట్లు; ఒక్కో గోల్డ్‌మెడల్ స్విచ్ ₹30 వరకు; బెడ్‌రూమ్‌లలో టూ-వే స్విచ్‌లు, హాల్లో టీవీ పాయింట్, ఫ్రిజ్‌కు ఒక సాకెట్ మరియు స్విచ్." }, { en: "Additional electrical points cost extra.", te: "అదనపు విద్యుత్ పాయింట్లకు అదనపు ఖర్చు." }),
      i(15, { en: "Plumbing and sanitary", te: "ప్లంబింగ్ మరియు శానిటరీ" }, { en: "Sudhakar or Ashirvad PVC pipes and 4 in white drainage pipes. The brochure lists Indian and Western toilets, Hindustan basins, two washbasins in the ₹1,000 range, and one outside tap.", te: "సుధాకర్ లేదా ఆశీర్వాద్ పీవీసీ పైపులు, 4 అంగుళాల తెల్ల డ్రైనేజీ పైపులు. బ్రోచర్‌లో ఇండియన్, వెస్ట్రన్ టాయిలెట్లు, హిందుస్తాన్ బేసిన్లు, ₹1,000 ధర పరిధిలో రెండు వాష్‌బేసిన్లు, బయట ఒక ట్యాప్ ఉన్నాయి." }, { en: "Tiles outside the bathroom: ₹250/sq ft, as printed.", te: "బాత్రూమ్ బయట టైల్స్: బ్రోచర్ ప్రకారం ₹250/చ.అ." }),
    ] },
    { title: { en: "Hardware, doors, windows, taps and tank", te: "హార్డ్‌వేర్, తలుపులు, కిటికీలు, ట్యాప్‌లు మరియు ట్యాంక్" }, items: [
      i(16, { en: "Doors and windows", te: "తలుపులు మరియు కిటికీలు" }, { en: "Medium-range SS-company hardware; door and window strips excluded. Wood for external and main internal doors; brochure prints ₹3,000/sq ft for external doors. Other internal WPC doors up to ₹2,500; uPVC bathroom doors ₹2,000 each; uPVC windows.", te: "మధ్యస్థ ధరలో SS కంపెనీ హార్డ్‌వేర్; తలుపు, కిటికీ స్ట్రిప్‌లు మినహాయింపు. బయటి, ప్రధాన లోపలి తలుపులకు కలప; బయటి తలుపులకు ₹3,000/చ.అ. అని బ్రోచర్‌లో ఉంది. ఇతర లోపలి WPC తలుపులు ₹2,500 వరకు; uPVC బాత్రూమ్ తలుపులు ఒక్కొక్కటి ₹2,000; uPVC కిటికీలు." }, { en: "Decorative carving and special designs are excluded.", te: "అలంకార చెక్కుదల, ప్రత్యేక డిజైన్లు మినహాయింపు." }),
      i(17, { en: "Taps and water tank", te: "ట్యాప్‌లు మరియు నీటి ట్యాంక్" }, { en: "Cera plastic taps up to ₹200 each; wall mixer up to ₹1,000; showers up to ₹500. One 1,000 L Nandini or Plasto four-layer plastic water tank.", te: "సెరా ప్లాస్టిక్ ట్యాప్ ఒక్కొక్కటి ₹200 వరకు; వాల్ మిక్సర్ ₹1,000 వరకు; షవర్ ₹500 వరకు. నందిని లేదా ప్లాస్టో నాలుగు పొరల 1,000 లీటర్ల ప్లాస్టిక్ నీటి ట్యాంక్ ఒకటి." }),
    ] },
    { title: { en: "Gate, stairs, elevation and dummy pillar", te: "గేటు, మెట్లు, ఎలివేషన్ మరియు డమ్మీ పిల్లర్" }, items: [
      i(18, { en: "Gate and stairs", te: "గేటు మరియు మెట్లు" }, { en: "Medium-design gate up to 10 ft long and 100 kg. Cement sponge finish and colouring on steps, with railing; stair slab measurements are calculated separately.", te: "10 అడుగుల పొడవు, 100 కిలోల బరువు వరకు మధ్యస్థ డిజైన్ గేటు. మెట్లకు సిమెంట్ స్పాంజ్ ఫినిషింగ్, రంగు, రైలింగ్; మెట్ల స్లాబ్ కొలతలు వేరుగా లెక్కిస్తారు." }, { en: "Larger gate and staircase tiles cost extra.", te: "పెద్ద గేటు, మెట్ల టైల్స్‌కు అదనపు ఖర్చు." }),
      i(19, { en: "Elevation and dummy pillar", te: "ఎలివేషన్ మరియు డమ్మీ పిల్లర్" }, { en: "Customer chooses the elevation design. The brochure mentions slab height up to 3 ft and Asian Paints ACE. Its dummy-pillar line refers to 3 ft but does not clearly define the work.", te: "ఎలివేషన్ డిజైన్‌ను కస్టమర్ ఎంచుకుంటారు. బ్రోచర్‌లో 3 అడుగుల వరకు స్లాబ్ ఎత్తు, ఏషియన్ పెయింట్స్ ఏస్ ప్రస్తావించబడ్డాయి. డమ్మీ పిల్లర్ లైన్‌లో 3 అడుగులు అని ఉన్నా, పని వివరాలు స్పష్టంగా లేవు." }, { en: "Elevation slab work, tiles, steel and glass fittings are excluded.", te: "ఎలివేషన్ స్లాబ్ పని, టైల్స్, స్టీల్, గ్లాస్ ఫిట్టింగ్స్ మినహాయింపు." }),
    ] },
  ] satisfies PackageGroup[],
  payments: [["Initial payment",15],["Bed level",15],["Slab level",20],["Start of brickwork",10],["Piping and plastering",15],["Painting",10],["Tap fitting and tiling",10],["Door fitting",3],["Work finishing",2]] as const,
};

export const totalPaymentPercent = constructionPackage.payments.reduce((sum, [, value]) => sum + value, 0);
