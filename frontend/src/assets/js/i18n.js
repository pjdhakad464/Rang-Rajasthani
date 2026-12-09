/* i18n.js — lightweight EN/HI toggle for Rang Rajasthani static multi-page site */
(function () {
  'use strict';

  var STORE = 'rr-lang';
  var DEFAULT = 'en';

  var dict = {
    en: {
      'skip.main': 'Skip to main content',
      'brand.name': 'Rang Rajasthani',
      'brand.sub': 'The Colors of Rajasthan',
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.rangs': 'The Four Rangs',
      'nav.resources': 'Resources',
      'nav.impact': 'Impact & Gallery',
      'nav.contact': 'Contact',
      'cta.involved': 'Get Involved',
      'toggle.label': 'हिन्दी',

      'rang.gyaan': 'Gyaan Rang',
      'rang.gyaan.meaning': 'The color of knowledge',
      'rang.gyaan.short': 'Digital marketing & journalism training',
      'rang.gyaan.sub': 'Digital marketing and hands-on journalism training for rural youth and students',

      'rang.vyapaar': 'Vyapaar Rang',
      'rang.vyapaar.meaning': 'The color of enterprise',
      'rang.vyapaar.short': 'Local business, MSME & ODOP spotlights',
      'rang.vyapaar.sub': 'Local business and MSME promotion, plus ODOP-style district product policy spotlights',

      'rang.niyam': 'Niyam Rang',
      'rang.niyam.meaning': 'The color of governance',
      'rang.niyam.short': 'Civic, scheme & constitutional awareness',
      'rang.niyam.sub': 'Plain-language awareness on government schemes, welfare eligibility, and the Constitution',

      'rang.sanskar': 'Sanskar Rang',
      'rang.sanskar.meaning': 'The color of culture & values',
      'rang.sanskar.short': 'Culture, community roots & partnerships',
      'rang.sanskar.sub': 'Rajasthani heritage, community trust, and sustainable CSR & institutional partnerships',

      'hero.eyebrow': 'Jaipur & Rajasthan · Sister Initiative to Live Sach',
      'hero.h1': 'Rang Rajasthani: Knowledge, Enterprise, Governance & Roots.',
      'hero.intro': '<em>Rang Rajasthani</em> means &ldquo;the colors of Rajasthan.&rdquo; We are a community-first social initiative empowering rural youth, local businesses, and citizens across Rajasthan through four connected pillars &mdash; operating alongside our sister news and media agency, <strong>Live Sach</strong>.',
      'hero.cta1': 'Explore the Four Rangs',
      'hero.cta2': 'Get Involved / Apply',
      'hero.note': 'Non-political · Community-first · Fast and accessible across Rajasthan’s mobile networks.',
      'hero.caption': 'Rooted in Jaipur’s architectural and cultural heritage — connecting skills, local MSMEs, civic literacy, and values.',

      'pillars.eyebrow': 'One Connected System',
      'pillars.h2': 'The Four Rang Pillars',
      'pillars.lead': 'Every program at Rang Rajasthani belongs to one of four interconnected colors — moving youth and communities from learning practical skills, to building livelihoods, understanding civic rights, and sustaining Rajasthan’s cultural roots.',

      'stats.eyebrow': 'Owned vs. Combined Ecosystem Reach',
      'stats.h2': 'Where We Start From',
      'stats.lead': 'Transparent reach figures separating Rang Rajasthani’s owned community channels from combined ecosystem reach alongside sister media agency Live Sach.',

      'stories.eyebrow': 'Stories & Guides by Rang',
      'stories.h2': 'Latest Initiatives & Resources',
      'stories.lead': 'Filter active cohorts, local enterprise spotlights, civic explainers, and cultural partnerships across the four Rangs.',

      'mosaic.eyebrow': 'Visual Mosaic',
      'mosaic.h2': 'Scenes Across Jaipur & Rajasthan',
      'mosaic.lead': 'A glimpse of Jaipur heritage, craft traditions, youth learning, and community culture.',
      'gallery.title': 'From the Ground',
      'spotlights.eyebrow': 'In Focus',
      'spotlights.h2': 'Community Spotlights',
      'spotlights.lead': 'Youth learners, regional craft producers, and civic explainers across our Four Rangs.',

      'sister.eyebrow': 'Sister Initiative',
      'sister.h2': 'Rang Rajasthani & Live Sach',
      'sister.body': '<strong>Live Sach</strong> is an independent Hindi news and media agency focused on current affairs and regional reporting since 2020. <strong>Rang Rajasthani</strong> is its separate, community-first social initiative &mdash; dedicated to training youth, spotlighting local businesses, explaining civic rights, and strengthening Rajasthan&rsquo;s cultural institutions.',
      'sister.cta': 'Read Our Story & Founders',

      'join.eyebrow': 'Join the Initiative',
      'join.h2': 'Four Ways to Participate',
      'join.cta': 'Go to Application Forms',

      'about.eyebrow': 'About Rang Rajasthani',
      'about.h1': 'Rooted in Rajasthan. Built for Community Trust.',
      'about.sub': 'Rang Rajasthani is a Jaipur-based social initiative working across youth skills, local enterprise, civic literacy, and cultural sustainability.',

      'pillarsPage.eyebrow': 'Connected Brand Architecture',
      'pillarsPage.h1': 'The Four Rangs of Rang Rajasthani',
      'pillarsPage.sub': 'Four complementary colors of community work — designed as one continuous ecosystem rather than disconnected programs.',

      'involved.eyebrow': 'Participate Across the Four Rangs',
      'involved.h1': 'Get Involved & Apply',
      'involved.sub': 'Choose the form that matches how you want to connect with Rang Rajasthani. Every form works smoothly on mobile connections.',

      'impact.eyebrow': 'Sanskar Rang · Community Proof',
      'impact.h1': 'Impact & Gallery',
      'impact.sub': 'Verified social reach across Rajasthan, official media channels, and visual stories from the heart of Jaipur and our four Rangs.',

      'resources.h1': 'Plain-Language Civic & Scheme Guides',
      'resources.sub': 'Factual explainers on the Constitution, citizen rights, and public schemes — what each one is, who is eligible, and how to apply via official portals.',

      'contact.eyebrow': 'Reach Out',
      'contact.h1': 'Contact Rang Rajasthani',
      'contact.sub': 'Questions about Gyaan Rang cohorts, Vyapaar Rang business features, Niyam Rang guides, or Sanskar Rang collaborations? Write to us below.',

      'footer.tagline': 'The Colors of Rajasthan — Knowledge, Enterprise, Governance & Culture.',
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
      'footer.contact.link': 'Direct inquiry via Contact Form below',
      'footer.copy': '© 2026 Rang Rajasthani. Community-first, non-political social initiative.',
      'footer.built': 'Built light for Rajasthan’s mobile readers'
    },
    hi: {
      'skip.main': 'मुख्य सामग्री पर जाएं',
      'brand.name': 'रंग राजस्थानी',
      'brand.sub': 'राजस्थान के रंग',
      'nav.home': 'मुख्य पृष्ठ',
      'nav.about': 'हमारे बारे में',
      'nav.rangs': 'चार रंग',
      'nav.resources': 'संसाधन',
      'nav.impact': 'प्रभाव और गैलरी',
      'nav.contact': 'संपर्क',
      'cta.involved': 'जुड़ें',
      'toggle.label': 'EN',

      'rang.gyaan': 'ज्ञान रंग',
      'rang.gyaan.meaning': 'ज्ञान का रंग',
      'rang.gyaan.short': 'डिजिटल मार्केटिंग और पत्रकारिता प्रशिक्षण',
      'rang.gyaan.sub': 'ग्रामीण युवाओं और छात्रों के लिए डिजिटल मार्केटिंग व व्यावहारिक पत्रकारिता प्रशिक्षण',

      'rang.vyapaar': 'व्यापार रंग',
      'rang.vyapaar.meaning': 'उद्यम का रंग',
      'rang.vyapaar.short': 'स्थानीय व्यवसाय, MSME और ODOP प्रोत्साहन',
      'rang.vyapaar.sub': 'स्थानीय कारीगरों, MSME उद्यमों और ODOP जिला उत्पाद योजनाओं को बढ़ावा',

      'rang.niyam': 'नियम रंग',
      'rang.niyam.meaning': 'सुशासन का रंग',
      'rang.niyam.short': 'नागरिक, योजना और संवैधानिक जागरूकता',
      'rang.niyam.sub': 'सरकारी योजनाओं, पात्रता और संविधान की सरल व निष्पक्ष जानकारी',

      'rang.sanskar': 'संस्कार रंग',
      'rang.sanskar.meaning': 'संस्कृति और मूल्यों का रंग',
      'rang.sanskar.short': 'संस्कृति, सामुदायिक विश्वास और साझेदारी',
      'rang.sanskar.sub': 'राजस्थानी विरासत, सामुदायिक विश्वास और दीर्घकालिक CSR साझेदारियाँ',

      'hero.eyebrow': 'जयपुर और राजस्थान · लाइव सच की सहयोगी पहल',
      'hero.h1': 'रंग राजस्थानी: ज्ञान, व्यापार, नियम और जड़ें।',
      'hero.intro': '<em>रंग राजस्थानी</em> का अर्थ है &ldquo;राजस्थान के रंग।&rdquo; यह एक समुदाय-केंद्रित सामाजिक पहल है जो चार जुड़े स्तंभों के माध्यम से ग्रामीण युवाओं, स्थानीय व्यवसायों और नागरिकों को सशक्त बनाती है &mdash; हमारी सहयोगी समाचार एजेंसी <strong>लाइव सच</strong> के साथ।',
      'hero.cta1': 'चारों रंग देखें',
      'hero.cta2': 'जुड़ें / आवेदन करें',
      'hero.note': 'गैर-राजनीतिक · समुदाय-प्रथम · राजस्थान के मोबाइल पाठकों के लिए हल्का और तेज़।',
      'hero.caption': 'जयपुर की स्थापत्य और सांस्कृतिक विरासत से जुड़ा — कौशल, स्थानीय MSME, नागरिक शिक्षा और मूल्यों का संगम।',

      'pillars.eyebrow': 'एक जुड़ी हुई प्रणाली',
      'pillars.h2': 'रंग राजस्थानी के चार स्तंभ',
      'pillars.lead': 'रंग राजस्थानी का हर कार्यक्रम चार जुड़े रंगों में बंटा है — युवाओं को कौशल सिखाने से लेकर आजीविका, नागरिक अधिकारों की समझ और सांस्कृतिक जड़ों को मजबूत करने तक।',

      'stats.eyebrow': 'स्वयं की बनाम संयुक्त पहुंच',
      'stats.h2': 'हमारी मौजूदा सामुदायिक पहुंच',
      'stats.lead': 'रंग राजस्थानी के स्वयं के चैनलों और सहयोगी समाचार एजेंसी लाइव सच की संयुक्त पहुंच का पारदर्शी विवरण।',

      'stories.eyebrow': 'रंग के अनुसार पहल और मार्गदर्शिकाएं',
      'stories.h2': 'ताज़ा पहल और संसाधन',
      'stories.lead': 'चारों रंगों के सक्रिय प्रशिक्षण बैच, स्थानीय व्यापार फीचर, नागरिक गाइड और साझेदारी अवसर देखें।',

      'mosaic.eyebrow': 'दृश्य झलक',
      'mosaic.h2': 'जयपुर और राजस्थान की झलकियाँ',
      'mosaic.lead': 'जयपुर की विरासत, हस्तशिल्प, युवा प्रशिक्षण और लोक संस्कृति की तस्वीरें।',
      'gallery.title': 'ज़मीनी तस्वीरें',
      'spotlights.eyebrow': 'विशेष झलक',
      'spotlights.h2': 'सामुदायिक स्पॉटलाइट',
      'spotlights.lead': 'चारों रंगों के अंतर्गत युवा प्रशिक्षु, स्थानीय शिल्पकार और नागरिक मार्गदर्शिकाएं।',

      'sister.eyebrow': 'सहयोगी पहल',
      'sister.h2': 'रंग राजस्थानी और लाइव सच',
      'sister.body': '<strong>लाइव सच</strong> 2020 से क्षेत्रीय समाचार और पत्रकारिता पर केंद्रित एक स्वतंत्र हिंदी मीडिया एजेंसी है। <strong>रंग राजस्थानी</strong> इसकी अलग, समुदाय-केंद्रित सामाजिक पहल है &mdash; जो युवा प्रशिक्षण, स्थानीय व्यापार प्रोत्साहन, नागरिक जागरूकता और सांस्कृतिक संस्थान निर्माण को समर्पित है।',
      'sister.cta': 'हमारी कहानी और संस्थापक',

      'join.eyebrow': 'पहल से जुड़ें',
      'join.h2': 'भागीदारी के चार तरीके',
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

      'contact.eyebrow': 'संपर्क करें',
      'contact.h1': 'रंग राजस्थानी से संपर्क',
      'contact.sub': 'ज्ञान रंग बैच, व्यापार रंग फीचर, नियम रंग गाइड या संस्कार रंग साझेदारी के बारे में पूछने के लिए नीचे संदेश भेजें।',

      'footer.tagline': 'राजस्थान के रंग — ज्ञान, व्यापार, नियम और संस्कृति।',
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
      'footer.contact.link': 'नीचे दिए संपर्क फॉर्म से सीधे लिखें',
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
