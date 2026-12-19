/* i18n.js — lightweight EN/HI toggle for Rang Rajasthani static multi-page site */
(function () {
  'use strict';

  var STORE = 'rr-lang';
  var DEFAULT = 'en';

  var dict = {
    en: {
      'skip.main': 'Skip to main content',
      'brand.name': 'Rang Rajasthani',
      'brand.sub': 'रंग राजस्थानी · Colors of Rajasthan',
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.rangs': 'The Four Rangs',
      'nav.resources': 'Resources',
      'nav.impact': 'Impact & Gallery',
      'nav.contact': 'Contact',
      'cta.involved': 'Get Involved',
      'toggle.label': 'हिन्दी',

      'rang.gyaan': 'Gyaan Rang',
      'rang.gyaan.tag': 'ज्ञान रंग',
      'rang.gyaan.meaning': 'The color of knowledge',
      'rang.gyaan.short': 'Digital marketing & journalism training',
      'rang.gyaan.sub': 'Digital marketing and hands-on journalism training for rural youth and students',
      'rang.gyaan.cta': 'Explore Gyaan Rang →',

      'rang.vyapaar': 'Vyapaar Rang',
      'rang.vyapaar.tag': 'व्यापार रंग',
      'rang.vyapaar.meaning': 'The color of enterprise',
      'rang.vyapaar.short': 'Local business, MSME & ODOP spotlights',
      'rang.vyapaar.sub': 'Local business and MSME promotion, plus ODOP-style district product policy spotlights',
      'rang.vyapaar.cta': 'Explore Vyapaar Rang →',

      'rang.niyam': 'Niyam Rang',
      'rang.niyam.tag': 'नियम रंग',
      'rang.niyam.meaning': 'The color of governance',
      'rang.niyam.short': 'Civic, scheme & constitutional awareness',
      'rang.niyam.sub': 'Plain-language awareness on government schemes, welfare eligibility, and the Constitution',
      'rang.niyam.cta': 'Explore Niyam Rang →',

      'rang.sanskar': 'Sanskar Rang',
      'rang.sanskar.tag': 'संस्कार रंग',
      'rang.sanskar.meaning': 'The color of culture & values',
      'rang.sanskar.short': 'Culture, community roots & partnerships',
      'rang.sanskar.sub': 'Rajasthani heritage, community trust, and sustainable CSR & institutional partnerships',
      'rang.sanskar.cta': 'Explore Sanskar Rang →',

      'hero.eyebrow': 'पधारो म्हारे देश · Jaipur & Rajasthan · Sister Initiative to Live Sach',
      'hero.h1': 'Rang Rajasthani: Knowledge, Enterprise, Governance & Roots.',
      'hero.intro': '<em>Rang Rajasthani</em> (<strong>रंग राजस्थानी</strong>) means &ldquo;the colors of Rajasthan.&rdquo; We are a community-first social initiative empowering rural youth, local businesses, and citizens across Rajasthan through four connected pillars &mdash; operating alongside our sister news and media agency, <strong>Live Sach</strong>.',
      'hero.cta1': 'Explore the Four Rangs',
      'hero.cta2': 'Get Involved / Apply',
      'hero.note': 'गैर-राजनीतिक · Non-political · Community-first · Fast and accessible across Rajasthan’s mobile networks.',
      'hero.caption': 'Rooted in Jaipur’s architectural and cultural heritage — connecting skills, local MSMEs, civic literacy, and values.',

      'pillars.eyebrow': 'एक जुड़ी प्रणाली · One Connected System',
      'pillars.h2': 'The Four Rang Pillars · चार रंग स्तंभ',
      'pillars.lead': 'Every program at Rang Rajasthani belongs to one of four interconnected colors — moving youth and communities from learning practical skills, to building livelihoods, understanding civic rights, and sustaining Rajasthan’s cultural roots.',

      'chakra.eyebrow': 'रंग चक्र · Interactive Rang Explorer',
      'chakra.h2': 'Discover Your Rang in 10 Seconds · अपना रंग चुनें',
      'chakra.lead': 'Click any petal of the Rang Chakra mandala or pick your role below to see how Rang Rajasthani connects with your journey.',

      'stats.eyebrow': 'Owned vs. Combined Ecosystem Reach',
      'stats.h2': 'Where We Start From',
      'stats.lead': 'Transparent reach figures separating Rang Rajasthani’s owned community channels from combined ecosystem reach alongside sister media agency Live Sach.',

      'stories.eyebrow': 'Stories & Guides by Rang',
      'stories.h2': 'Latest Initiatives & Resources',
      'stories.lead': 'Filter active cohorts, local enterprise spotlights, civic explainers, and cultural partnerships across the four Rangs.',
      'filter.all': 'All Rangs · सभी रंग',

      'mosaic.eyebrow': 'दृश्य झलक · Visual Mosaic',
      'mosaic.lead': 'A glimpse of Jaipur heritage, craft traditions, youth learning, and community culture. Tap any frame to inspect.',
      'gallery.title': 'From the Ground · ज़मीनी तस्वीरें',
      'mosaic.item1': 'Patrika Gate, Jaipur · पत्रिका गेट',
      'mosaic.item2': 'Gyaan Rang · Digital & journalism cohort',
      'mosaic.item3': 'Vyapaar Rang · Sanganeri artisan spotlight',
      'mosaic.item4': 'Jaipur Blue Pottery (ODOP) · ब्लू पॉटरी',
      'mosaic.item5': 'Niyam Rang · Civic & scheme literacy',
      'mosaic.item6': 'Sanskar Rang · Living folk culture',

      'spotlights.eyebrow': 'In Focus · विशेष झलक',
      'spotlights.h2': 'Community Spotlights',
      'spotlights.lead': 'Youth learners, regional craft producers, and civic explainers across our Four Rangs.',
      'spotlight.gyaan.chip': 'Gyaan Rang · ज्ञान रंग · Youth Spotlight',
      'spotlight.gyaan.title': 'Rural Digital & Journalism Cohort',
      'spotlight.gyaan.meta': 'Jaipur & Districts · Practical Training',
      'spotlight.gyaan.desc': 'Equipping college and rural youth with hands-on local reporting, writing, media literacy, and digital marketing skills.',
      'spotlight.gyaan.cta': 'Explore Gyaan Rang →',
      'spotlight.vyapaar.chip': 'Vyapaar Rang · व्यापार रंग · Artisan Spotlight',
      'spotlight.vyapaar.title': 'Jaipur Craft & MSME Collective',
      'spotlight.vyapaar.meta': 'Sanganer & Bagru · District Craft · ODOP',
      'spotlight.vyapaar.desc': 'Connecting traditional block printers, Blue Pottery artisans, and local vendors with digital storytelling and ODOP schemes.',
      'spotlight.vyapaar.cta': 'Explore Vyapaar Rang →',
      'spotlight.niyam.chip': 'Niyam Rang · नियम रंग · Civic Desk',
      'spotlight.niyam.title': 'Plain-Language Constitution & Scheme Guides',
      'spotlight.niyam.meta': 'English & हिन्दी · Non-Partisan',
      'spotlight.niyam.desc': 'Breaking down Fundamental Rights, Panchayati Raj, RTI, Udyam Registration, and Skill portals clearly with official links.',
      'spotlight.niyam.cta': 'Read Niyam Guides →',

      'sister.eyebrow': 'Sister Initiative · सहयोगी पहल',
      'sister.h2': 'Rang Rajasthani & Live Sach',
      'sister.body': '<strong>Live Sach</strong> is an independent Hindi news and media agency focused on current affairs and regional reporting since 2020. <strong>Rang Rajasthani (रंग राजस्थानी)</strong> is its separate, community-first social initiative &mdash; dedicated to training youth, spotlighting local businesses, explaining civic rights, and strengthening Rajasthan&rsquo;s cultural institutions.',
      'sister.cta': 'Read Our Story & Founders',

      'join.eyebrow': 'पहल से जुड़ें · Join the Initiative',
      'join.h2': 'Four Ways to Participate',
      'join.item1': '<strong>Gyaan Rang (ज्ञान रंग)</strong>: Digital marketing &amp; journalism training for rural youth.',
      'join.item2': '<strong>Vyapaar Rang (व्यापार रंग)</strong>: Local business &amp; MSME spotlights across Rajasthan.',
      'join.item3': '<strong>Niyam Rang (नियम रंग)</strong>: Plain-language civic &amp; scheme literacy guides.',
      'join.item4': '<strong>Sanskar Rang (संस्कार रंग)</strong>: Cultural roots, volunteering &amp; CSR partnerships.',
      'join.cta': 'Go to Application Forms',

      'about.eyebrow': 'About Rang Rajasthani · परिचय',
      'about.h1': 'Rooted in Rajasthan. Built for Community Trust.',
      'about.sub': 'Rang Rajasthani is a Jaipur-based social initiative working across youth skills, local enterprise, civic literacy, and cultural sustainability.',

      'pillarsPage.eyebrow': 'Connected Brand Architecture · चार रंग',
      'pillarsPage.h1': 'The Four Rangs of Rang Rajasthani',
      'pillarsPage.sub': 'Four complementary colors of community work — designed as one continuous ecosystem rather than disconnected programs.',

      'involved.eyebrow': 'Participate Across the Four Rangs · सहभागिता',
      'involved.h1': 'Get Involved & Apply',
      'involved.sub': 'Choose the form that matches how you want to connect with Rang Rajasthani. Every form works smoothly on mobile connections.',

      'impact.eyebrow': 'Sanskar Rang · सामुदायिक प्रमाण',
      'impact.h1': 'Impact & Gallery',
      'impact.sub': 'Verified social reach across Rajasthan, official media channels, and visual stories from the heart of Jaipur and our four Rangs.',

      'resources.h1': 'Plain-Language Civic & Scheme Guides',
      'resources.sub': 'Factual explainers on the Constitution, citizen rights, and public schemes — what each one is, who is eligible, and how to apply via official portals.',
      'resources.filter.all': 'All Guides',
      'resources.filter.constitution': 'Constitutional Basics',
      'resources.filter.msme': 'MSME & Artisans',
      'resources.filter.youth': 'Youth & Skills',
      'resources.filter.citizen': 'Citizen Services',

      'contact.eyebrow': 'Reach Out · संपर्क',
      'contact.h1': 'Contact Rang Rajasthani',
      'contact.sub': 'Questions about Gyaan Rang cohorts, Vyapaar Rang business features, Niyam Rang guides, or Sanskar Rang collaborations? Write to us below.',

      'footer.tagline': 'रंग राजस्थानी — ज्ञान, व्यापार, नियम और संस्कार · Knowledge, Enterprise, Governance & Culture.',
      'footer.sister': 'Rang Rajasthani is a community-first social initiative operating alongside Live Sach, our sister news and media organization. <a href="https://livesach.com" target="_blank" rel="noopener noreferrer">Visit Live Sach &rarr;</a>',
      'footer.legal.title': 'Registration & Legal Status:',
      'footer.legal.body': 'Community-first social initiative operating alongside Live Sach (Jaipur, Rajasthan). Institutional & CSR registration documentation shared directly with partners upon request.',
      'footer.explore': 'Explore & Join',
      'footer.about': 'About Us & Founders',
      'footer.resources': 'Niyam Rang Resources',
      'footer.contact': 'Contact Us',
      'footer.connect': 'Connect',
      'footer.base': 'Base:',
      'footer.inquiries': 'Inquiries:',
      'footer.contact.link': 'Open Contact Form →',
      'footer.copy': '© 2026 Rang Rajasthani (रंग राजस्थानी). Community-first, non-political social initiative.',
      'footer.built': 'Built light for Rajasthan’s mobile readers'
    },
    hi: {
      'skip.main': 'मुख्य सामग्री पर जाएं',
      'brand.name': 'रंग राजस्थानी',
      'brand.sub': 'राजस्थान के चार रंग · जुड़ाव और विश्वास',
      'nav.home': 'मुख्य पृष्ठ',
      'nav.about': 'हमारे बारे में',
      'nav.rangs': 'चार रंग',
      'nav.resources': 'संसाधन',
      'nav.impact': 'प्रभाव और गैलरी',
      'nav.contact': 'संपर्क',
      'cta.involved': 'जुड़ें',
      'toggle.label': 'EN',

      'rang.gyaan': 'ज्ञान रंग',
      'rang.gyaan.tag': 'Gyaan Rang',
      'rang.gyaan.meaning': 'ज्ञान का रंग',
      'rang.gyaan.short': 'डिजिटल मार्केटिंग और पत्रकारिता प्रशिक्षण',
      'rang.gyaan.sub': 'ग्रामीण युवाओं और छात्रों के लिए डिजिटल मार्केटिंग व व्यावहारिक पत्रकारिता प्रशिक्षण',
      'rang.gyaan.cta': 'ज्ञान रंग जानें →',

      'rang.vyapaar': 'व्यापार रंग',
      'rang.vyapaar.tag': 'Vyapaar Rang',
      'rang.vyapaar.meaning': 'उद्यम का रंग',
      'rang.vyapaar.short': 'स्थानीय व्यवसाय, MSME और ODOP प्रोत्साहन',
      'rang.vyapaar.sub': 'स्थानीय कारीगरों, MSME उद्यमों और ODOP जिला उत्पाद योजनाओं को बढ़ावा',
      'rang.vyapaar.cta': 'व्यापार रंग जानें →',

      'rang.niyam': 'नियम रंग',
      'rang.niyam.tag': 'Niyam Rang',
      'rang.niyam.meaning': 'सुशासन का रंग',
      'rang.niyam.short': 'नागरिक, योजना और संवैधानिक जागरूकता',
      'rang.niyam.sub': 'सरकारी योजनाओं, पात्रता और संविधान की सरल व निष्पक्ष जानकारी',
      'rang.niyam.cta': 'नियम रंग जानें →',

      'rang.sanskar': 'संस्कार रंग',
      'rang.sanskar.tag': 'Sanskar Rang',
      'rang.sanskar.meaning': 'संस्कृति और मूल्यों का रंग',
      'rang.sanskar.short': 'संस्कृति, सामुदायिक विश्वास और साझेदारी',
      'rang.sanskar.sub': 'राजस्थानी विरासत, सामुदायिक विश्वास और दीर्घकालिक CSR साझेदारियाँ',
      'rang.sanskar.cta': 'संस्कार रंग जानें →',

      'hero.eyebrow': 'पधारो म्हारे देश · जयपुर और राजस्थान · लाइव सच की सहयोगी पहल',
      'hero.h1': 'रंग राजस्थानी: ज्ञान, व्यापार, नियम और संस्कार।',
      'hero.intro': '<em>रंग राजस्थानी</em> का अर्थ है &ldquo;राजस्थान के रंग।&rdquo; यह एक समुदाय-केंद्रित सामाजिक पहल है जो चार जुड़े स्तंभों के माध्यम से ग्रामीण युवाओं, स्थानीय व्यवसायों और नागरिकों को सशक्त बनाती है &mdash; हमारी सहयोगी समाचार एजेंसी <strong>लाइव सच</strong> के साथ।',
      'hero.cta1': 'चारों रंग देखें',
      'hero.cta2': 'जुड़ें / आवेदन करें',
      'hero.note': 'गैर-राजनीतिक · समुदाय-प्रथम · राजस्थान के मोबाइल पाठकों के लिए हल्का और तेज़।',
      'hero.caption': 'जयपुर की स्थापत्य और सांस्कृतिक विरासत से जुड़ा — कौशल, स्थानीय MSME, नागरिक शिक्षा और मूल्यों का संगम।',

      'pillars.eyebrow': 'एक जुड़ी हुई प्रणाली',
      'pillars.h2': 'रंग राजस्थानी के चार स्तंभ',
      'pillars.lead': 'रंग राजस्थानी का हर कार्यक्रम चार जुड़े रंगों में बंटा है — युवाओं को कौशल सिखाने से लेकर आजीविका, नागरिक अधिकारों की समझ और सांस्कृतिक जड़ों को मजबूत करने तक।',

      'chakra.eyebrow': 'रंग चक्र · इंटरैक्टिव खोज',
      'chakra.h2': '10 सेकंड में अपना रंग चुनें',
      'chakra.lead': 'रंग चक्र की किसी भी पंखुड़ी पर क्लिक करें या नीचे अपनी भूमिका चुनें और जानें कि रंग राजस्थानी आपसे कैसे जुड़ता है।',

      'stats.eyebrow': 'स्वयं की बनाम संयुक्त पहुंच',
      'stats.h2': 'हमारी मौजूदा सामुदायिक पहुंच',
      'stats.lead': 'रंग राजस्थानी के स्वयं के चैनलों और सहयोगी समाचार एजेंसी लाइव सच की संयुक्त पहुंच का पारदर्शी विवरण।',

      'stories.eyebrow': 'रंग के अनुसार पहल और मार्गदर्शिकाएं',
      'stories.h2': 'ताज़ा पहल और संसाधन',
      'stories.lead': 'चारों रंगों के सक्रिय प्रशिक्षण बैच, स्थानीय व्यापार फीचर, नागरिक गाइड और साझेदारी अवसर देखें।',
      'filter.all': 'सभी रंग',

      'mosaic.eyebrow': 'दृश्य झलक',
      'mosaic.lead': 'जयपुर की विरासत, हस्तशिल्प, युवा प्रशिक्षण और लोक संस्कृति की तस्वीरें। बड़ी तस्वीर देखने के लिए क्लिक करें।',
      'gallery.title': 'ज़मीनी तस्वीरें',
      'mosaic.item1': 'पत्रिका गेट, जयपुर',
      'mosaic.item2': 'ज्ञान रंग · डिजिटल और पत्रकारिता बैच',
      'mosaic.item3': 'व्यापार रंग · सांगानेरी शिल्पकार झलक',
      'mosaic.item4': 'जयपुर ब्लू पॉटरी (ODOP)',
      'mosaic.item5': 'नियम रंग · नागरिक और योजना साक्षरता',
      'mosaic.item6': 'संस्कार रंग · जीवंत लोक संस्कृति',

      'spotlights.eyebrow': 'विशेष झलक',
      'spotlights.h2': 'सामुदायिक स्पॉटलाइट',
      'spotlights.lead': 'चारों रंगों के अंतर्गत युवा प्रशिक्षु, स्थानीय शिल्पकार और नागरिक मार्गदर्शिकाएं।',
      'spotlight.gyaan.chip': 'ज्ञान रंग · युवा स्पॉटलाइट',
      'spotlight.gyaan.title': 'ग्रामीण डिजिटल एवं पत्रकारिता बैच',
      'spotlight.gyaan.meta': 'जयपुर एवं जिले · व्यावहारिक प्रशिक्षण',
      'spotlight.gyaan.desc': 'कॉलेज और ग्रामीण युवाओं को स्थानीय रिपोर्टिंग, लेखन, मीडिया साक्षरता और डिजिटल मार्केटिंग का व्यावहारिक प्रशिक्षण।',
      'spotlight.gyaan.cta': 'ज्ञान रंग जानें →',
      'spotlight.vyapaar.chip': 'व्यापार रंग · कारीगर स्पॉटलाइट',
      'spotlight.vyapaar.title': 'जयपुर हस्तशिल्प एवं MSME समूह',
      'spotlight.vyapaar.meta': 'सांगानेर व बगरू · जिला शिल्प · ODOP',
      'spotlight.vyapaar.desc': 'पारंपरिक ब्लॉक-प्रिंट कारीगरों, ब्लू पॉटरी शिल्पकारों और स्थानीय व्यापारियों को डिजिटल पहचान और ODOP योजनाओं से जोड़ना।',
      'spotlight.vyapaar.cta': 'व्यापार रंग जानें →',
      'spotlight.niyam.chip': 'नियम रंग · नागरिक डेस्क',
      'spotlight.niyam.title': 'सरल भाषा में संविधान और योजना गाइड',
      'spotlight.niyam.meta': 'हिन्दी व English · गैर-राजनीतिक',
      'spotlight.niyam.desc': 'मौलिक अधिकार, पंचायती राज, RTI, उद्यम पंजीकरण और कौशल पोर्टल की स्पष्ट जानकारी आधिकारिक लिंक सहित।',
      'spotlight.niyam.cta': 'नियम गाइड पढ़ें →',

      'sister.eyebrow': 'सहयोगी पहल',
      'sister.h2': 'रंग राजस्थानी और लाइव सच',
      'sister.body': '<strong>लाइव सच</strong> 2020 से क्षेत्रीय समाचार और पत्रकारिता पर केंद्रित एक स्वतंत्र हिंदी मीडिया एजेंसी है। <strong>रंग राजस्थानी</strong> इसकी अलग, समुदाय-केंद्रित सामाजिक पहल है &mdash; जो युवा प्रशिक्षण, स्थानीय व्यापार प्रोत्साहन, नागरिक जागरूकता और सांस्कृतिक संस्थान निर्माण को समर्पित है।',
      'sister.cta': 'हमारी कहानी और संस्थापक',

      'join.eyebrow': 'पहल से जुड़ें',
      'join.h2': 'भागीदारी के चार तरीके',
      'join.item1': '<strong>ज्ञान रंग</strong>: ग्रामीण युवाओं के लिए डिजिटल मार्केटिंग व पत्रकारिता प्रशिक्षण।',
      'join.item2': '<strong>व्यापार रंग</strong>: राजस्थान भर के स्थानीय व्यवसाय व MSME प्रोत्साहन।',
      'join.item3': '<strong>नियम रंग</strong>: सरल भाषा में नागरिक अधिकार व सरकारी योजना गाइड।',
      'join.item4': '<strong>संस्कार रंग</strong>: सांस्कृतिक जड़ें, स्वयंसेवा और CSR साझेदारी।',
      'join.cta': 'आवेदन फॉर्म खोलें',

      'about.eyebrow': 'रंग राजस्थानी के बारे में',
      'about.h1': 'राजस्थान से जुड़ी पहल। सामुदायिक विश्वास पर आधारित।',
      'about.sub': 'रंग राजस्थानी जयपुर-आधारित सामाजिक पहल है जो युवा कौशल, स्थानीय उद्यम, नागरिक साक्षरता और सांस्कृतिक निरंतरता पर काम करती है।',

      'pillarsPage.eyebrow': 'संबद्ध ब्रांड संरचना',
      'pillarsPage.h1': 'रंग राजस्थानी के चार रंग',
      'pillarsPage.sub': 'सामुदायिक कार्य के चार पूरक रंग — अलग-थलग योजनाओं के बजाय एक जुड़े हुए पारिस्थितिकी तंत्र के रूप में।',

      'involved.eyebrow': 'चारों रंगों में भागीदारी',
      'involved.h1': 'जुड़ें और आवेदन करें',
      'involved.sub': 'आप जिस रूप में रंग राजस्थानी से जुड़ना चाहते हैं, उसके लिए उपयुक्त फॉर्म चुनें। हर फॉर्म मोबाइल पर आसानी से चलता है।',

      'impact.eyebrow': 'संस्कार रंग · सामुदायिक प्रमाण',
      'impact.h1': 'प्रभाव और गैलरी',
      'impact.sub': 'राजस्थान भर में सत्यापित डिजिटल पहुंच, आधिकारिक चैनल और जयपुर व चारों रंगों की दृश्य झलकियाँ।',

      'resources.h1': 'सरल भाषा में नागरिक और योजना मार्गदर्शिकाएं',
      'resources.sub': 'संविधान, नागरिक अधिकारों और जनकल्याण योजनाओं की तथ्यपरक जानकारी — योजना क्या है, कौन पात्र है, और आधिकारिक पोर्टल से आवेदन कैसे करें।',
      'resources.filter.all': 'सभी गाइड',
      'resources.filter.constitution': 'संविधान के मूल आधार',
      'resources.filter.msme': 'MSME और कारीगर',
      'resources.filter.youth': 'युवा और कौशल',
      'resources.filter.citizen': 'नागरिक सेवाएं',

      'contact.eyebrow': 'संपर्क करें',
      'contact.h1': 'रंग राजस्थानी से संपर्क',
      'contact.sub': 'ज्ञान रंग बैच, व्यापार रंग फीचर, नियम रंग गाइड या संस्कार रंग साझेदारी के बारे में पूछने के लिए नीचे संदेश भेजें।',

      'footer.tagline': 'राजस्थान के रंग — ज्ञान, व्यापार, नियम और संस्कार।',
      'footer.sister': 'रंग राजस्थानी एक समुदाय-केंद्रित सामाजिक पहल है जो हमारी सहयोगी समाचार एजेंसी लाइव सच के साथ संचालित होती है। <a href="https://livesach.com" target="_blank" rel="noopener noreferrer">लाइव सच देखें &rarr;</a>',
      'footer.legal.title': 'पंजीकरण एवं विधिक स्थिति:',
      'footer.legal.body': 'लाइव सच (जयपुर, राजस्थान) के साथ संचालित समुदाय-प्रथम सामाजिक पहल। संस्थागत और CSR पंजीकरण विवरण साझेदारों के अनुरोध पर सीधे साझा किए जाते हैं।',
      'footer.explore': 'खोजें और जुड़ें',
      'footer.about': 'हमारे बारे में व संस्थापक',
      'footer.resources': 'नियम रंग संसाधन',
      'footer.contact': 'संपर्क करें',
      'footer.connect': 'जुड़ें',
      'footer.base': 'मुख्यालय:',
      'footer.inquiries': 'पूछताछ:',
      'footer.contact.link': 'संपर्क फॉर्म खोलें →',
      'footer.copy': '© 2026 रंग राजस्थानी। समुदाय-प्रथम, गैर-राजनीतिक सामाजिक पहल।',
      'footer.built': 'राजस्थान के मोबाइल पाठकों के लिए हल्का और तेज़ निर्मित'
    }
  };

  function detect() {
    if (document.documentElement.getAttribute('data-page-lang') === 'hi') {
      return 'hi';
    }
    try {
      var saved = localStorage.getItem(STORE);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch (e) {}
    if (DEFAULT === 'auto') {
      return (navigator.language || '').toLowerCase().indexOf('hi') === 0 ? 'hi' : 'en';
    }
    return DEFAULT;
  }

  function apply(lang) {
    var d = dict[lang] || dict.en;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (d[k] != null) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        var attr = (parts[0] || '').trim();
        var k = (parts[1] || '').trim();
        if (attr && d[k] != null) el.setAttribute(attr, d[k]);
      });
    });

    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) {
      btn.textContent = d['toggle.label'];
      btn.setAttribute('aria-label', lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें');
    }

    try {
      localStorage.setItem(STORE, lang);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('rr:langchange', { detail: { lang: lang } }));
  }

  function toggle() {
    var altEnUrl = document.documentElement.getAttribute('data-alt-en');
    if (document.documentElement.getAttribute('data-page-lang') === 'hi' && altEnUrl) {
      try { localStorage.setItem(STORE, 'en'); } catch (e) {}
      window.location.href = altEnUrl;
      return;
    }
    apply(document.documentElement.lang === 'hi' ? 'en' : 'hi');
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(detect());
    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) btn.addEventListener('click', toggle);
  });

  window.RRi18n = { apply: apply, toggle: toggle, dict: dict };
})();
