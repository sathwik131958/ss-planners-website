# Telugu translation review

All Telugu text was written for the demo and has not been checked by a native speaker.
Edit the `te` value of each key in `data/<file>.json`. Start with the first three sections.

## Price, money and legal wording

- [ ] `rates.json` → `disclaimer`: ఇది సుమారు అంచనా మాత్రమే. స్థలం చూసిన తర్వాత తుది ధర చెబుతాం.  
  <sub>Indicative estimate. Final quote after site visit.</sub>
- [ ] `ui.json` → `form.consent`: సమర్పించడం ద్వారా, ఈ విచారణ గురించి మేము కాల్ లేదా మెసేజ్ చేయడానికి మీరు అంగీకరిస్తున్నారు.  
  <sub>By submitting, you agree that we may call or message you about this enquiry.</sub>
- [ ] `ui.json` → `estimator.detailIntro`: మీ మొబైల్ నంబర్ ఇవ్వండి, వివరమైన అంచనా పంపుతాం.  
  <sub>Leave your mobile number and we will send a detailed estimate.</sub>
- [ ] `ui.json` → `process.paymentsNote`: ఇది నమూనా షెడ్యూల్. నిర్ణయించిన షెడ్యూల్ ఒప్పందంలో రాస్తాం.  
  <sub>Sample schedule. The agreed schedule is written into your agreement.</sub>
- [ ] `ui.json` → `daily.promise`: మీ ఇల్లు కడుతున్నంత కాలం ప్రతి పని రోజు వాట్సాప్‌లో ఒక సందేశం వస్తుంది.  
  <sub>On every working day while your house is being built, you get one message on WhatsApp.</sub>
- [ ] `ui.json` → `team.disclosure`: స్ట్రక్చర్, మేస్త్రీ పనులు మా రోజువారీ బృందం చేస్తుంది. ఎలక్ట్రికల్, ప్లంబింగ్, వడ్రంగి, పెయింటింగ్ పనులు బయటివారికి ఇచ్చి మేము తనిఖీ చేస్తాం. అన్నింటికీ మీకు బాధ్యులం మేమే. (ఇది నమూనా ఏర్పాటు, ఖరారు చేయాలి.)  
  <sub>Structure and masonry are done by our regular crew. Electrical, plumbing, carpentry and painting are subcontracted and checked by us. We remain responsible to you for all of it. (Sample arrangement, to be confirmed.)</sub>
- [ ] `ui.json` → `packages.extra`: అదనపు ఖర్చులు (ధరలో లేవు)  
  <sub>What's extra (not in the rate)</sub>
- [ ] `process.json` → `warranty.intro`: ఇవి నమూనా వారంటీ షరతులు. తుది షరతులు మీ ఒప్పందంలో రాస్తాం.  
  <sub>Sample warranty terms. The final terms are written into your agreement.</sub>
- [ ] `process.json` → `warranty.terms[0]`: ఇంటి స్ట్రక్చర్: 5 సంవత్సరాలు  
  <sub>Structure: 5 years</sub>
- [ ] `process.json` → `warranty.terms[1]`: బాత్రూమ్, డాబా వాటర్‌ప్రూఫింగ్: 2 సంవత్సరాలు  
  <sub>Waterproofing of bathrooms and terrace: 2 years</sub>
- [ ] `process.json` → `warranty.terms[2]`: ప్లంబింగ్, ఎలక్ట్రికల్ పనితనం: 1 సంవత్సరం  
  <sub>Plumbing and electrical workmanship: 1 year</sub>
- [ ] `process.json` → `paymentStages[0].label`: ఒప్పందం, డ్రాయింగ్స్  
  <sub>Agreement and drawings</sub>
- [ ] `process.json` → `paymentStages[1].label`: పునాది పూర్తి  
  <sub>Foundation complete</sub>
- [ ] `process.json` → `paymentStages[2].label`: ప్లింత్, పిల్లర్లు  
  <sub>Plinth and columns</sub>
- [ ] `process.json` → `paymentStages[3].label`: స్లాబ్ పూర్తి  
  <sub>Slab complete</sub>
- [ ] `process.json` → `paymentStages[4].label`: ఇటుక పని, ప్లాస్టరింగ్  
  <sub>Brickwork and plastering</sub>
- [ ] `process.json` → `paymentStages[5].label`: ఫ్లోరింగ్, ఫిట్టింగ్స్  
  <sub>Flooring and fittings</sub>
- [ ] `process.json` → `paymentStages[6].label`: అప్పగింత  
  <sub>Handover</sub>
- [ ] `process.json` → `approvals[0]`: మున్సిపాలిటీ లేదా గ్రామ పంచాయతీ నుండి నిర్మాణ అనుమతి  
  <sub>Building permission from the municipality or gram panchayat</sub>
- [ ] `process.json` → `approvals[1]`: అనుమతి లేని లేఅవుట్‌లోని స్థలానికి LRS  
  <sub>LRS, where the plot is in an unapproved layout</sub>
- [ ] `process.json` → `approvals[2]`: కరెంట్, నీటి కనెక్షన్ దరఖాస్తులు  
  <sub>Electricity and water connection applications</sub>
- [ ] `packages.json` → `[0].exclusions[0]`: ప్రహరీ గోడ, మెయిన్ గేట్  
  <sub>Compound wall and main gate</sub>
- [ ] `packages.json` → `[0].exclusions[1]`: బోరు, మోటార్, నీటి సంపు  
  <sub>Borewell, motor and water tank (sump)</sub>
- [ ] `packages.json` → `[0].exclusions[2]`: ప్లాన్ అనుమతి ఫీజులు, LRS చార్జీలు, ప్రభుత్వ పన్నులు  
  <sub>Plan approval fees, LRS charges and government taxes</sub>
- [ ] `packages.json` → `[0].exclusions[3]`: కరెంట్, నీటి కనెక్షన్ చార్జీలు  
  <sub>Electricity and water connection charges</sub>
- [ ] `packages.json` → `[0].exclusions[4]`: మట్టి నింపడం లేదా బలహీన నేలలో లోతైన పునాది  
  <sub>Soil filling or extra-deep foundation for weak soil</sub>
- [ ] `packages.json` → `[0].exclusions[5]`: మాడ్యులర్ కిచెన్, వార్డ్‌రోబ్‌లు, ఫాల్స్ సీలింగ్  
  <sub>Modular kitchen, wardrobes and false ceiling</sub>
- [ ] `packages.json` → `[1].exclusions[0]`: ప్రహరీ గోడ, మెయిన్ గేట్  
  <sub>Compound wall and main gate</sub>
- [ ] `packages.json` → `[1].exclusions[1]`: బోరు, మోటార్, నీటి సంపు  
  <sub>Borewell, motor and water tank (sump)</sub>
- [ ] `packages.json` → `[1].exclusions[2]`: ప్లాన్ అనుమతి ఫీజులు, LRS చార్జీలు, ప్రభుత్వ పన్నులు  
  <sub>Plan approval fees, LRS charges and government taxes</sub>
- [ ] `packages.json` → `[1].exclusions[3]`: కరెంట్, నీటి కనెక్షన్ చార్జీలు  
  <sub>Electricity and water connection charges</sub>
- [ ] `packages.json` → `[1].exclusions[4]`: మట్టి నింపడం లేదా బలహీన నేలలో లోతైన పునాది  
  <sub>Soil filling or extra-deep foundation for weak soil</sub>
- [ ] `packages.json` → `[1].exclusions[5]`: మాడ్యులర్ కిచెన్, వార్డ్‌రోబ్‌లు, ఫాల్స్ సీలింగ్  
  <sub>Modular kitchen, wardrobes and false ceiling</sub>
- [ ] `packages.json` → `[2].exclusions[0]`: ప్రహరీ గోడ, మెయిన్ గేట్  
  <sub>Compound wall and main gate</sub>
- [ ] `packages.json` → `[2].exclusions[1]`: బోరు, మోటార్, నీటి సంపు  
  <sub>Borewell, motor and water tank (sump)</sub>
- [ ] `packages.json` → `[2].exclusions[2]`: ప్లాన్ అనుమతి ఫీజులు, LRS చార్జీలు, ప్రభుత్వ పన్నులు  
  <sub>Plan approval fees, LRS charges and government taxes</sub>
- [ ] `packages.json` → `[2].exclusions[3]`: కరెంట్, నీటి కనెక్షన్ చార్జీలు  
  <sub>Electricity and water connection charges</sub>
- [ ] `packages.json` → `[2].exclusions[4]`: మట్టి నింపడం లేదా బలహీన నేలలో లోతైన పునాది  
  <sub>Soil filling or extra-deep foundation for weak soil</sub>
- [ ] `packages.json` → `[2].exclusions[5]`: మాడ్యులర్ కిచెన్, వార్డ్‌రోబ్‌లు  
  <sub>Modular kitchen and wardrobes</sub>

## Headline and first impression

- [ ] `site.json` → `tagline`: స్పష్టమైన ధర. నిజాయితీ గల గడువు. మీ ఇల్లు, మొదటి నుండి చివరి వరకు.  
  <sub>Clear price. Honest timelines. Your house, built end to end.</sub>
- [ ] `site.json` → `whatsappPrefill`: నమస్కారం, నేను ఇల్లు కట్టించాలని అనుకుంటున్నాను.  
  <sub>Hi, I'm interested in building a house.</sub>
- [ ] `pages.json` → `home.title`: ఇల్లు కట్టే ముందే ధర తెలుసుకోండి  
  <sub>Know the price before you build</sub>
- [ ] `pages.json` → `home.intro`: సామగ్రి, కూలీతో సహా మీ ఇంటిని మొదటి నుండి చివరి వరకు డిజైన్ చేసి కడతాం. చదరపు అడుగుకు ముందే నిర్ణయించిన ధర, ప్రతిరోజూ సైట్ నుండి అప్‌డేట్.  
  <sub>We design and build your house end to end, materials and labour included, at an agreed per square foot price, with an update from the site every day.</sub>
- [ ] `pages.json` → `home.metaTitle`: పరకాల, హనుమకొండ, వరంగల్‌లో ఇంటి నిర్మాణం  
  <sub>House construction in Parkal, Hanumakonda and Warangal</sub>
- [ ] `pages.json` → `home.description`: లైసెన్స్ పొందిన సర్వేయర్, బిల్డర్. చదరపు అడుగు ప్యాకేజీలతో ఇంటి నిర్మాణం, ప్లాన్లు, LRS, అనుమతులు, భూమి సర్వే.  
  <sub>Licensed surveyor and builder. Turnkey house construction with fixed per sq ft packages, building plans, LRS, approvals and land survey.</sub>
- [ ] `ui.json` → `home.badge`: లైసెన్స్ పొందిన సర్వేయర్, బిల్డర్  
  <sub>Licensed surveyor and builder</sub>
- [ ] `ui.json` → `home.priceText`: చదరపు అడుగుకు {rate} నుండి ప్యాకేజీలు. అదనపు ఖర్చులు ముందే స్పష్టంగా చెబుతాం.  
  <sub>Packages from {rate} per sq ft, with what costs extra listed up front.</sub>
- [ ] `ui.json` → `home.recordText`: చూపిన {total} ప్రాజెక్టుల్లో {onTime} సమయానికి పూర్తయ్యాయి. ఆలస్యమైన వాటి కారణాలూ చెబుతాం.  
  <sub>{onTime} of {total} projects shown were finished on time. The late ones say why.</sub>

## Technical building terms

- [ ] `process.json` → `stages[0].title`: సర్వే, ప్లాన్, అనుమతి  
  <sub>Survey, plan and approval</sub>
- [ ] `process.json` → `stages[0].description`: స్థలం కొలిచి, ప్లాన్ ఖరారు చేసి, అనుమతికి దరఖాస్తు చేస్తాం.  
  <sub>We measure the plot, finalise the plan and apply for permission.</sub>
- [ ] `process.json` → `stages[0].checks[0]`: స్థలం హద్దులు కొలిచి గుర్తించడం  
  <sub>Plot boundaries measured and marked</sub>
- [ ] `process.json` → `stages[0].checks[1]`: పని మొదలయ్యే ముందు ప్లాన్‌పై మీ ఆమోదం  
  <sub>Plan signed by you before work starts</sub>
- [ ] `process.json` → `stages[1].title`: తవ్వకం, పునాది  
  <sub>Excavation and foundation</sub>
- [ ] `process.json` → `stages[1].description`: గుంతలు, ఫుటింగ్స్, నేల మట్టం వరకు పిల్లర్లు.  
  <sub>Pits, footings and columns up to ground level.</sub>
- [ ] `process.json` → `stages[1].checks[0]`: కాంక్రీట్ ముందు నేల, లోతు తనిఖీ  
  <sub>Soil and depth checked before concrete</sub>
- [ ] `process.json` → `stages[1].checks[1]`: డ్రాయింగ్ ప్రకారం ఫుటింగ్ స్టీల్ తనిఖీ  
  <sub>Footing steel checked against the drawing</sub>
- [ ] `process.json` → `stages[1].checks[2]`: చెదల నివారణ మందు  
  <sub>Anti-termite treatment</sub>
- [ ] `process.json` → `stages[2].title`: ప్లింత్  
  <sub>Plinth</sub>
- [ ] `process.json` → `stages[2].description`: ప్లింత్ బీమ్, మట్టి నింపడం, తేమ రక్షణ.  
  <sub>Plinth beam, filling and damp protection.</sub>
- [ ] `process.json` → `stages[2].checks[0]`: ప్లింత్ లెవెల్, మూలల కొలత తనిఖీ  
  <sub>Plinth level and diagonals checked</sub>
- [ ] `process.json` → `stages[2].checks[1]`: పొరలుగా మట్టి గట్టిపరచడం  
  <sub>Filling compacted in layers</sub>
- [ ] `process.json` → `stages[3].title`: పిల్లర్లు, స్లాబ్  
  <sub>Columns and slab</sub>
- [ ] `process.json` → `stages[3].description`: RCC పిల్లర్లు, బీమ్‌లు, పై స్లాబ్.  
  <sub>RCC columns, beams and roof slab.</sub>
- [ ] `process.json` → `stages[3].checks[0]`: స్లాబ్ పోసే ముందు లెవెల్, స్టీల్ దూరం తనిఖీ  
  <sub>Slab level and steel spacing checked before casting</sub>
- [ ] `process.json` → `stages[3].checks[1]`: స్లాబ్‌కు కనీసం 10 రోజులు నీళ్లు పట్టడం (క్యూరింగ్)  
  <sub>Slab kept wet (curing) for at least 10 days</sub>
- [ ] `process.json` → `stages[4].title`: ఇటుక పని  
  <sub>Brickwork</sub>
- [ ] `process.json` → `stages[4].description`: గోడలు, లింటెల్స్, తలుపు, కిటికీ ఖాళీలు.  
  <sub>Walls, lintels and door and window openings.</sub>
- [ ] `process.json` → `stages[4].checks[0]`: తూకంతో గోడల నిలువు తనిఖీ  
  <sub>Wall alignment checked with plumb line</sub>
- [ ] `process.json` → `stages[4].checks[1]`: ఇటుక పనికి కనీసం 7 రోజులు క్యూరింగ్  
  <sub>Brickwork cured for at least 7 days</sub>
- [ ] `process.json` → `stages[5].title`: ప్లంబింగ్, ఎలక్ట్రికల్, ప్లాస్టరింగ్  
  <sub>Plumbing, electrical and plastering</sub>
- [ ] `process.json` → `stages[5].description`: ముందు లోపలి పైపులు, వైర్లు, తర్వాత ప్లాస్టర్.  
  <sub>Hidden pipes and wires first, then plaster.</sub>
- [ ] `process.json` → `stages[5].checks[0]`: ప్లాస్టరింగ్ ముందు ప్లంబింగ్ ప్రెజర్ టెస్ట్  
  <sub>Plumbing pressure test before plastering</sub>
- [ ] `process.json` → `stages[5].checks[1]`: ఎలక్ట్రికల్ ఎర్తింగ్ టెస్ట్  
  <sub>Electrical earthing test</sub>
- [ ] `process.json` → `stages[5].checks[2]`: బాత్రూమ్, డాబా నీటి లీకేజీ పరీక్ష  
  <sub>Bathroom and terrace water-leak test</sub>
- [ ] `process.json` → `stages[6].title`: ఫ్లోరింగ్, పెయింటింగ్, అప్పగింత  
  <sub>Flooring, painting and handover</sub>
- [ ] `process.json` → `stages[6].description`: ఫినిషింగ్ పనులు, మీతో కలిసి తనిఖీ.  
  <sub>Finishing work and a joint inspection with you.</sub>
- [ ] `process.json` → `stages[6].checks[0]`: ఫ్లోర్ వాలు, ఖాళీ శబ్దం వచ్చే టైల్స్ తనిఖీ  
  <sub>Floor slope and hollow tiles checked</sub>
- [ ] `process.json` → `stages[6].checks[1]`: ప్రతి స్విచ్, కొళాయి, తలుపు మీతో కలిసి పరీక్ష  
  <sub>Every switch, tap and door tested with you</sub>
- [ ] `ui.json` → `packages.materials`: సామగ్రి  
  <sub>Materials</sub>
- [ ] `ui.json` → `process.checks`: నాణ్యత తనిఖీలు  
  <sub>Quality checks</sub>
- [ ] `faq.json` → `[4].question`: LRS అంటే ఏమిటి? నాకు అవసరమా?  
  <sub>What is LRS and do I need it?</sub>
- [ ] `faq.json` → `[4].answer`: అనుమతి లేని లేఅవుట్‌లలోని స్థలాలను క్రమబద్ధీకరించే పథకం LRS. మీ పత్రాలు తీసుకురండి, మీకు వర్తిస్తుందో లేదో చూస్తాం.  
  <sub>LRS is the Layout Regularisation Scheme for plots in layouts that were not approved. Bring your documents and we will check whether it applies.</sub>

## Everything else

These keys have Telugu text too; review them after the sections above.

**site.json** (5): `office`, `areas[0]`, `areas[1]`, `areas[2]`, `hours`

**ui.json** (186): `nav.home`, `nav.packages`, `nav.estimator`, `nav.services`, `nav.projects`, `nav.process`, `nav.dailyUpdate`, `nav.team`, `nav.plans`, `nav.faq`, `nav.contact`, `common.call`, `common.whatsapp`, `common.getEstimate`, `common.freeEstimate`, `common.enquire`, `common.menu`, `common.skip`, `common.language`, `common.quickActions`, `common.mainNav`, `common.demoBanner`, `common.sample`, `common.sampleImage`, `common.address`, `common.phones`, `common.areas`, `common.hours`, `common.quickLinks`, `common.proprietor`, `common.licence`, `common.licenceSoon`, `common.notFound`, `common.goHome`, `packages.perSqft`, `packages.popular`, `packages.included`, `packages.item`, `packages.brandGrade`, `packages.sampleBrands`, `packages.estimate`, `packages.estimateWith`, `packages.ctaTitle`, `estimator.area`, `estimator.areaError`, `estimator.floors`, `estimator.package`, `estimator.helper`, `estimator.plot`, `estimator.suggestion`, `estimator.useArea`, `estimator.result`, `estimator.empty`, `estimator.detailTitle`, `estimator.submit`, `estimator.waIntro`, `form.name`, `form.phone`, `form.location`, `form.plotSize`, `form.budget`, `form.ownPlot`, `form.yes`, `form.no`, `form.timeline`, `form.choose`, `form.optional`, `form.regarding`, `form.required`, `form.phoneError`, `form.submit`, `form.successTitle`, `form.successDemo`, `form.successLive`, `form.openWhatsapp`, `form.edit`, `form.waIntro`, `form.budget1`, `form.budget2`, `form.budget3`, `form.budget4`, `form.time1`, `form.time2`, `form.time3`, `form.time4`, `slot.title`, `slot.day`, `slot.time`, `slot.morning`, `slot.afternoon`, `slot.evening`, `slot.note`, `slot.visit`, `slot.clear`, `projects.area`, `projects.size`, `projects.package`, `projects.all`, `projects.nearby`, `projects.small`, `projects.medium`, `projects.large`, `projects.none`, `projects.count`, `projects.location`, `projects.builtUp`, `projects.sqft`, `projects.floors`, `projects.budget`, `projects.onTime`, `projects.late`, `projects.timeline`, `projects.planned`, `projects.actual`, `projects.months`, `projects.why`, `projects.stages`, `projects.photoAlt`, `projects.video`, `projects.videoSoon`, `projects.testimonial`, `projects.view`, `projects.visit`, `projects.ctaTitle`, `projects.back`, `services.how`, `services.ctaTitle`, `process.stages`, `process.stage`, `process.payments`, `process.approvals`, `process.warranty`, `process.cta`, `process.ctaTitle`, `daily.promiseTitle`, `daily.point1`, `daily.point2`, `daily.point3`, `daily.point4`, `daily.sampleTitle`, `daily.work`, `daily.labour`, `daily.next`, `daily.photoAlt`, `daily.ctaTitle`, `team.inhouse`, `team.subcontract`, `team.disclosureTitle`, `team.ctaTitle`, `plans.plot`, `plans.facing`, `plans.bhk`, `plans.vastu`, `plans.sqyd`, `plans.all`, `plans.none`, `plans.count`, `plans.vastuYes`, `plans.vastuNo`, `plans.east`, `plans.west`, `plans.north`, `plans.south`, `plans.customise`, `plans.waMessage`, `plans.ctaTitle`, `faq.ctaTitle`, `faq.cta`, `home.serving`, `home.heroAlt`, `home.proofsTitle`, `home.priceTitle`, `home.priceLink`, `home.updatesTitle`, `home.updatesText`, `home.updatesLink`, `home.recordTitle`, `home.recordLink`, `home.featured`, `home.teaserTitle`, `home.teaserArea`, `home.teaserSubmit`, `home.services`, `home.allServices`, `home.testimonials`, `home.ctaTitle`

**pages.json** (40): `packages.title`, `packages.intro`, `packages.metaTitle`, `packages.description`, `estimator.title`, `estimator.intro`, `estimator.metaTitle`, `estimator.description`, `services.title`, `services.intro`, `services.metaTitle`, `services.description`, `projects.title`, `projects.intro`, `projects.metaTitle`, `projects.description`, `process.title`, `process.intro`, `process.metaTitle`, `process.description`, `dailyUpdate.title`, `dailyUpdate.intro`, `dailyUpdate.metaTitle`, `dailyUpdate.description`, `team.title`, `team.intro`, `team.metaTitle`, `team.description`, `plans.title`, `plans.intro`, `plans.metaTitle`, `plans.description`, `faq.title`, `faq.intro`, `faq.metaTitle`, `faq.description`, `contact.title`, `contact.intro`, `contact.metaTitle`, `contact.description`

**packages.json** (51): `[0].name`, `[0].inclusions[0]`, `[0].inclusions[1]`, `[0].inclusions[2]`, `[0].inclusions[3]`, `[0].inclusions[4]`, `[0].inclusions[5]`, `[0].materials[0].item`, `[0].materials[1].item`, `[0].materials[2].item`, `[0].materials[3].item`, `[0].materials[4].item`, `[0].materials[5].item`, `[0].materials[6].item`, `[0].materials[7].item`, `[0].materials[8].item`, `[1].name`, `[1].inclusions[0]`, `[1].inclusions[1]`, `[1].inclusions[2]`, `[1].inclusions[3]`, `[1].inclusions[4]`, `[1].inclusions[5]`, `[1].inclusions[6]`, `[1].materials[0].item`, `[1].materials[1].item`, `[1].materials[2].item`, `[1].materials[3].item`, `[1].materials[4].item`, `[1].materials[5].item`, `[1].materials[6].item`, `[1].materials[7].item`, `[1].materials[8].item`, `[2].name`, `[2].inclusions[0]`, `[2].inclusions[1]`, `[2].inclusions[2]`, `[2].inclusions[3]`, `[2].inclusions[4]`, `[2].inclusions[5]`, `[2].inclusions[6]`, `[2].inclusions[7]`, `[2].materials[0].item`, `[2].materials[1].item`, `[2].materials[2].item`, `[2].materials[3].item`, `[2].materials[4].item`, `[2].materials[5].item`, `[2].materials[6].item`, `[2].materials[7].item`, `[2].materials[8].item`

**projects.json** (42): `[0].title`, `[0].location`, `[0].stages[0].name`, `[0].stages[1].name`, `[0].stages[2].name`, `[0].stages[3].name`, `[0].stages[4].name`, `[0].testimonial.name`, `[0].testimonial.location`, `[0].testimonial.quote`, `[1].title`, `[1].location`, `[1].delayReason`, `[1].stages[0].name`, `[1].stages[1].name`, `[1].stages[2].name`, `[1].stages[3].name`, `[1].stages[4].name`, `[1].testimonial.name`, `[1].testimonial.location`, `[1].testimonial.quote`, `[2].title`, `[2].location`, `[2].stages[0].name`, `[2].stages[1].name`, `[2].stages[2].name`, `[2].stages[3].name`, `[2].stages[4].name`, `[2].testimonial.name`, `[2].testimonial.location`, `[2].testimonial.quote`, `[3].title`, `[3].location`, `[3].delayReason`, `[3].stages[0].name`, `[3].stages[1].name`, `[3].stages[2].name`, `[3].stages[3].name`, `[3].stages[4].name`, `[3].testimonial.name`, `[3].testimonial.location`, `[3].testimonial.quote`

**services.json** (31): `[0].title`, `[0].summary`, `[0].steps[0]`, `[0].steps[1]`, `[0].steps[2]`, `[0].steps[3]`, `[0].cta`, `[1].title`, `[1].summary`, `[1].steps[0]`, `[1].steps[1]`, `[1].steps[2]`, `[1].cta`, `[2].title`, `[2].summary`, `[2].steps[0]`, `[2].steps[1]`, `[2].steps[2]`, `[2].cta`, `[3].title`, `[3].summary`, `[3].steps[0]`, `[3].steps[1]`, `[3].steps[2]`, `[3].cta`, `[4].title`, `[4].summary`, `[4].steps[0]`, `[4].steps[1]`, `[4].steps[2]`, `[4].cta`

**team.json** (24): `[0].name`, `[0].role`, `[0].experience`, `[0].about`, `[1].name`, `[1].role`, `[1].experience`, `[1].about`, `[2].name`, `[2].role`, `[2].experience`, `[2].about`, `[3].name`, `[3].role`, `[3].experience`, `[3].about`, `[4].name`, `[4].role`, `[4].experience`, `[4].about`, `[5].name`, `[5].role`, `[5].experience`, `[5].about`

**plans.json** (12): `[0].title`, `[1].title`, `[2].title`, `[3].title`, `[4].title`, `[5].title`, `[6].title`, `[7].title`, `[8].title`, `[9].title`, `[10].title`, `[11].title`

**faq.json** (24): `[0].question`, `[0].answer`, `[1].question`, `[1].answer`, `[2].question`, `[2].answer`, `[3].question`, `[3].answer`, `[5].question`, `[5].answer`, `[6].question`, `[6].answer`, `[7].question`, `[7].answer`, `[8].question`, `[8].answer`, `[9].question`, `[9].answer`, `[10].question`, `[10].answer`, `[11].question`, `[11].answer`, `[12].question`, `[12].answer`

**dailyUpdate.json** (8): `[0].project`, `[0].workDone[0]`, `[0].workDone[1]`, `[0].nextPlan`, `[1].project`, `[1].workDone[0]`, `[1].workDone[1]`, `[1].nextPlan`
