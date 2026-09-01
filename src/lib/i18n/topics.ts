import type { Locale } from "./locale";

export type TopicCopy = {
  title: string;
  intro: string;
  simple: string;
  technical: string;
  questions: string[];
};

const topics: Record<string, Record<Locale, TopicCopy>> = {
  career: {
    hi: {
      title: "करियर और नौकरी",
      intro: "करियर का अगला चरण कैसा हो सकता है — यह प्रश्न सरल भाषा में।",
      simple:
        "हम आपके जन्म विवरण और आपका प्रश्न (नौकरी बदलना, पदोन्नति, क्षेत्र) लेते हैं। फिर जीवन के वर्तमान समय के ज्योतिषीय संकेत बताते हैं। यह नौकरी की गारंटी नहीं है।",
      technical: "जो चाहें: दशा, दशम भाव, कर्म कारक, गोचर। पहले आपका व्यावहारिक प्रश्न।",
      questions: [
        "नौकरी बदलना ठीक रहेगा?",
        "पदोन्नति के लिए समय कैसा है?",
        "व्यवसाय या नौकरी — कौन-सी दिशा बेहतर हो सकती है?",
      ],
    },
    en: {
      title: "Career & job",
      intro: "What the next phase of work may look like — in plain language.",
      simple:
        "We take your birth details and your question (job change, promotion, field). Then we discuss Jyotish indications for the present period. This is not a guaranteed job.",
      technical: "If you wish: dasha, 10th house, karma karaka, gochar. Your practical question comes first.",
      questions: [
        "Is a job change timely?",
        "How does the period look for promotion?",
        "Job or business — what to weigh?",
      ],
    },
  },
  business: {
    hi: {
      title: "व्यवसाय",
      intro: "नया काम, विस्तार या साझेदारी — पारंपरिक ज्योतिष के अनुसार विचार।",
      simple:
        "अपना उद्देश्य (दुकान, विस्तार, साझेदार) स्पष्ट कीजिए। हम संभावित प्रवृत्ति और समय पर बात करते हैं। व्यवसाय की सफलता की गारंटी नहीं।",
      technical: "लाभ स्थान, दशा, आरंभ का मुहूर्त — वैकल्पिक दूसरी परत।",
      questions: [
        "व्यवसाय शुरू करने का शुभ समय?",
        "विस्तार के लिए समय कैसा है?",
        "साझेदारी में क्या देखना चाहिए?",
      ],
    },
    en: {
      title: "Business",
      intro: "A new venture, expansion or partnership — in the traditional Jyotish view.",
      simple:
        "Share the aim (shop, expansion, partner). We discuss possible tendencies and timing. No guaranteed business success.",
      technical: "Labha sthana, dasha, muhurat for launch — optional second layer.",
      questions: ["Auspicious time to start?", "When to expand?", "What to see in a partnership?"],
    },
  },
  marriage: {
    hi: {
      title: "विवाह और रिश्ता",
      intro: "विवाह के लिए समय और मिलान — पहले सरल व्याख्या।",
      simple:
        "दोनों पक्षों के जन्म विवरण से ज्योतिषीय संकेत। रिश्ते की खुशी की गारंटी नहीं — बातचीत और मूल्य अलग होते हैं।",
      technical: "अष्टकूट, दोष की चर्चा तब जब आप विस्तार माँगें।",
      questions: [
        "विवाह के लिए समय कैसा है?",
        "कुंडली मिलान कैसे होता है?",
        "रिश्ते को लेकर क्या ज्योतिषीय संकेत हैं?",
      ],
    },
    en: {
      title: "Marriage & relationship",
      intro: "Timing and Milan for marriage — simple explanation first.",
      simple:
        "Jyotish indications from both birth details. Not a guarantee of happiness — conversation and values matter separately.",
      technical: "Ashta-koot and dosha discussion when you ask for detail.",
      questions: [
        "How is the period for marriage?",
        "How does Kundli Milan work?",
        "What can Jyotish say about a relationship?",
      ],
    },
  },
  muhurat: {
    hi: {
      title: "मुहूर्त",
      intro: "शुभ समय की जानकारी — घर, विवाह, नया काम।",
      simple:
        "मुहूर्त एक व्यावहारिक समय-खिड़की है। यदि ठीक वही पल संभव न हो तो विकल्प पर बात होती है।",
      technical: "तिथि, वार, नक्षत्र, योग, करण, लग्न — आपके अनुरोध पर।",
      questions: [
        "गृह प्रवेश कब ठीक रहेगा?",
        "दुकान खोलने का दिन?",
        "विवाह की तिथि कैसे चुनी जाती है?",
      ],
    },
    en: {
      title: "Muhurat",
      intro: "Auspicious timing — home, marriage, a new start.",
      simple:
        "A muhurat is a practical time window. If the exact moment is not possible, alternatives are discussed.",
      technical: "Tithi, vaar, nakshatra, yoga, karana, Lagna — on request.",
      questions: [
        "When for griha pravesh?",
        "A day for shop opening?",
        "How is a wedding date chosen?",
      ],
    },
  },
  milan: {
    hi: {
      title: "कुंडली मिलान",
      intro: "दो लोगों की कुंडली की तुलना — अंकों के पीछे क्या अर्थ है।",
      simple:
        "मिलान अनुकूलता के संकेत दिखाता है। कम गुण ‘मना’ नहीं, अधिक गुण ‘पक्का सुख’ नहीं।",
      technical: "३६ गुण, नाड़ी, भकूट, मंगल चर्चा — दूसरी परत।",
      questions: ["कितने गुण चाहिए?", "दोष होने पर क्या होता है?", "केवल मिलान काफी है क्या?"],
    },
    en: {
      title: "Kundli Milan",
      intro: "Comparing two charts — what the points mean.",
      simple:
        "Milan shows compatibility indications. A low score is not a ban; a high score is not guaranteed happiness.",
      technical: "36 gun, Nadi, Bhakoot, Mangal — second layer.",
      questions: ["How many gun are needed?", "What if there is a dosha?", "Is Milan enough on its own?"],
    },
  },
};

export function topicCopy(id: keyof typeof topics, locale: Locale): TopicCopy {
  return topics[id][locale];
}

export const faqs: Record<Locale, { q: string; a: string }[]> = {
  hi: [
    {
      q: "जन्म कुंडली क्या होती है?",
      a: "यह आपके जन्म दिन, समय और स्थान के आधार पर ग्रहों का नक्शा है। इससे जीवन के विषयों को समझने में मदद मिलती है — भविष्य की गारंटी नहीं।",
    },
    {
      q: "यदि जन्म समय ठीक-ठीक पता न हो तो?",
      a: "सटीकता कम हो सकती है, खासकर लग्न के लिए। पंडित जी सुधार या व्यापक सीमा वाला दृष्टिकोण सुझा सकते हैं।",
    },
    {
      q: "ऑनलाइन परामर्श कैसे होता है?",
      a: "वीडियो, ऑडियो, फ़ोन या व्हाट्सऐप — जो माध्यम आप बुक करते हैं और जो उपलब्ध है। लिंक बुकिंग पुष्टि के बाद साझा होता है।",
    },
    {
      q: "कुंडली मिलान क्या होता है?",
      a: "दो जन्म विवरणों की तुलना। अनुकूलता के ज्योतिषीय संकेत — रिश्ते की सफलता की गारंटी नहीं।",
    },
    {
      q: "पूजा बुकिंग कैसे होती है?",
      a: "सेवा चुनें, तिथि-समय का अनुरोध करें, विवरण भेजें। विधि, स्थान और दक्षिणा पंडित जी पुष्टि करते हैं।",
    },
    {
      q: "क्या परामर्श गोपनीय रहता है?",
      a: "हाँ — जन्म विवरण गोपनीयता नीति के अनुसार रखे जाते हैं। इन्हें सार्वजनिक नहीं किया जाता। देखें गोपनीयता पृष्ठ।",
    },
  ],
  en: [
    {
      q: "What is a Janam Kundli?",
      a: "A map of planetary positions from your date, time and place of birth. It is used to understand life themes — not to guarantee the future.",
    },
    {
      q: "If the birth time is not exact?",
      a: "Accuracy can drop, especially for Lagna. Pandit Ji may suggest rectification or a broader-range approach.",
    },
    {
      q: "How does an online consultation work?",
      a: "Video, audio, phone or WhatsApp — the mode you book and that is available. The link is shared after confirmation.",
    },
    {
      q: "What is Kundli Milan?",
      a: "A comparison of two birth details. Compatibility indications — not a guarantee that a relationship will succeed.",
    },
    {
      q: "How is a puja booked?",
      a: "Choose a service, request a date and time, send details. Vidhi, place and dakshina are confirmed by Pandit Ji.",
    },
    {
      q: "Is the consultation confidential?",
      a: "Yes — birth details are kept per the privacy policy and are not made public. See the Privacy page.",
    },
  ],
};
