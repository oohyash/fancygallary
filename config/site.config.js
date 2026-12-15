/**
 * ============================================================================
 *  FANCY GALLERY — EASY WEBSITE CONFIG FILE (EDIT TEXTS & PHOTOS HERE!)
 * ============================================================================
 *  HOW TO EDIT THIS FILE IN 30 SECONDS:
 *  1. Change phone, shop address, hours, or links -> edit inside `business` below.
 *  2. Change any English / Hindi / Marathi text   -> edit inside `translations`.
 *  3. Add a new photo to the Gallery:
 *     - Put your photo inside `assets/<category-folder>/my-new-photo.jpg`
 *     - Copy any `{ id: '...', ... }` block inside `gallery` below and update
 *       its `id`, `category`, `image`, and `title`!
 *  Save the file and refresh the website. No coding knowledge required.
 * ============================================================================
 */

window.SITE_CONFIG = {
  business: {
    name: "Fancy Gallery",
    alternateName: "Fancy Gallary",
    taglineShort: "Tattoos • Caps • Goggles • Chains • Balis",
    ownerName: "Abhijeet Kadam",
    establishedYear: 2007,
    yearsExperience: "20+ Years",
    phone: "9594087849",
    phoneDisplay: "+91 95940 87849",
    whatsappNumber: "919594087849",
    instagramHandle: "@fancy_gallery_kalyan",
    instagramUrl:
      "https://www.instagram.com/fancy_gallery_kalyan?utm_source=qr&lqvp=MXhsY2Y2eGV4dTE2NA==",
    googleMapUrl: "https://maps.app.goo.gl/csQq86QThvDnRjGx7",
    googleMapEmbedUrl:
      "https://www.google.com/maps?q=19.2268697,73.1359451+(Fancy+Gallary)&z=17&output=embed",
    googleReviewUrl:
      "https://www.google.com/maps/place/Fancy+Gallary/@19.215142,73.1180837,7588m/data=!3m1!1e3!4m12!1m2!2m1!1sfancy+gallary!3m8!1s0x3be79579530c9fcb:0xdfb3240c0a062ec4!8m2!3d19.2268697!4d73.1359451!9m1!1b1!15sCg1mYW5jeSBnYWxsZXJ5kgEFc3RvcmXgAQA!16s%2Fg%2F11t_w15s6y?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
    address: {
      en: "Shop No. 02, Vijay Nagar, Shivaji Colony, Kolsewadi, Kalyan East, Maharashtra 421306",
      hi: "शॉप नं. 02, विजय नगर, शिवाजी कॉलोनी, कोळसेवाडी, कल्याण पूर्व, महाराष्ट्र 421306",
      mr: "शॉप नं. ०२, विजय नगर, शिवाजी कॉलनी, कोळसेवाडी, कल्याण पूर्व, महाराष्ट्र ४२१३०६",
    },
    timings: {
      en: "Open Daily • 10:00 AM – 10:00 PM",
      hi: "रोज़ खुला • सुबह 10:00 – रात 10:00 बजे",
      mr: "दररोज सुरू • सकाळी १०:०० – रात्री १०:००",
    },
    images: {
      logo: "assets/brand/fancy-gallery-logo.jpg",
      instagramQr: "assets/brand/fancy-gallery-instagram-qr.jpg",
      ownerPortrait: "assets/brand/owner-abhijeet-kadam-portrait.jpg",
      shopInterior: "assets/brand/fancy-gallery-shop-interior.jpg",
      heroCap: "assets/brand/fancy-gallery-signature-cap.jpg",
      heroTattoo: "assets/tattoos/tattoo-shivaji-maharaj-maratha-arm.jpg",
      heroChain: "assets/chains-rings/chain-heavy-silver-cuban-wrist.jpg",
    },
  },

  languages: [
    { code: "en", label: "English", short: "EN" },
    { code: "hi", label: "हिंदी", short: "हिंदी" },
    { code: "mr", label: "मराठी", short: "मराठी" },
  ],

  categories: [
    {
      id: "all",
      icon: "🔥",
      label: { en: "All Styles", hi: "सब कुछ", mr: "सर्व स्टाईल" },
    },
    {
      id: "tattoos",
      icon: "🖋️",
      label: { en: "Tattoos & Ink", hi: "टैटू डिज़ाइन", mr: "टॅटू डिझाईन" },
    },
    {
      id: "caps",
      icon: "🧢",
      label: { en: "Trendy Caps", hi: "ट्रेंडी कैप्स", mr: "ट्रेंडी कॅप्स" },
    },
    {
      id: "goggles",
      icon: "🕶️",
      label: { en: "Goggles", hi: "गॉगल्स", mr: "गॉगल्स" },
    },
    {
      id: "chains-rings",
      icon: "⛓️",
      label: { en: "Chains & Rings", hi: "चेन और रिंग्स", mr: "चेन व रिंग्स" },
    },
    {
      id: "balis-piercing",
      icon: "💎",
      label: { en: "Balis & Studs", hi: "बाली और स्टड्स", mr: "बाळी व स्टड्स" },
    },
    {
      id: "perfumes-gifts",
      icon: "🎁",
      label: { en: "Perfumes & Gifts", hi: "परफ्यूम व गिफ्ट्स", mr: "परफ्यूम व गिफ्ट्स" },
    },
  ],

  translations: {
    en: {
      topBarStatus: "Since 2007 • Kolsewadi, Kalyan (E)",
      topBarTrust: "20 Years Trust",
      nav: {
        styles: "Gallery",
        services: "Services",
        about: "Abhijeet Bhai",
        book: "Book Visit",
        visit: "Shop Map",
      },
      ctaCall: "Call",
      ctaWhatsapp: "WhatsApp",
      ctaInsta: "Instagram",
      ctaBookShort: "Book Visit",

      heroBadge: "Kalyan's OG Style & Tattoo Hub • Since 2007",
      heroTitleLine1: "KADAK STYLE.",
      heroTitleLine2: "REAL INK.",
      heroTitleLine3: "FULL ATTITUDE.",
      heroSubtitle:
        "From permanent custom tattoos & hygienic piercing to viral caps, branded goggles, heavy chains, balis & perfumes — best rates in Kalyan East.",
      heroPrimaryBtn: "Ask Price on WhatsApp",
      heroSecondaryBtn: "Book Tattoo / Shop Visit",
      heroInstaBtn: "Follow @fancy_gallery_kalyan",
      heroStats: [
        { value: "20+ Yrs", label: "Kalyan Trust (Est. 2007)" },
        { value: "100%", label: "New Sealed Needles" },
        { value: "4.8 ★", label: "Local Rated Favourite" },
      ],
      heroTagInk: "Custom Ink",
      heroTagDrip: "OG Cap",
      heroTagChain: "Heavy Chain",

      marqueeItems: [
        "PERMANENT TATTOOS",
        "TRENDY CAPS",
        "STYLISH GOGGLES",
        "SILVER & GOLD CHAINS",
        "EAR PIERCING & BALIS",
        "KADA & RINGS",
        "POCKET PERFUMES",
        "BIKER GLOVES & GIFTS",
        "SINCE 2007 • KALYAN EAST",
      ],

      spotlightKicker: "Two Worlds Under One Roof",
      spotlightTitle: "Look Sharp. Get Inked. Own The Street.",
      spotlightCards: [
        {
          id: "ink",
          badge: "Hygienic Tattoo Studio",
          title: "Permanent Tattoos & Ear Piercing",
          desc: "Shivaji Maharaj portraits, Mahadev Trishul, custom name scripts, couple ink & clean ear piercing. Fresh sealed needle for every single customer.",
          points: [
            "100% New Sealed Needle & Sterile Ink",
            "Custom Size & Design Consultation",
            "Budget-Friendly Rates for Students & Youth",
          ],
          ctaText: "See Tattoo Designs",
          actionType: "filter",
          target: "tattoos",
        },
        {
          id: "drip",
          badge: "Daily Fresh Stock",
          title: "Caps, Goggles, Chains, Balis & Gifts",
          desc: "Walk in with friends and upgrade your full look in 10 minutes — Instagram viral caps, smart glasses, Cuban chains, Zirconia balis, belts, wallets & perfumes.",
          points: [
            "Latest Reels & Streetwear Trends Every Week",
            "Heavy Chains, Kadas, Rings & Ear Studs",
            "Gift-Ready Rose Boxes, Wallets & Perfumes",
          ],
          ctaText: "Explore All Items",
          actionType: "filter",
          target: "all",
        },
      ],

      galleryKicker: "Curated Showcase",
      galleryTitle: "Pick Your Style & Ask Rate Directly",
      gallerySubtitle:
        "Tap any design or accessory to zoom in, or message Abhijeet Bhai on WhatsApp in one tap for today's price & stock.",
      galleryEmpty: "No items found in this category yet.",
      galleryShowMore: "Show More Items",
      galleryShowLess: "Show Less",
      cardZoomLabel: "Zoom",
      cardAskBtn: "Ask Price",

      aboutKicker: "Meet The Man Behind The Brand",
      aboutTitle: "Abhijeet Kadam — 20 Years of Kalyan Style",
      aboutQuote:
        '"Style should make you feel like a king without burning your pocket. Since 2007, our shop has grown with Kalyan’s youth."',
      aboutBody:
        "Started in 2007 in Kolsewadi, Kalyan East, Abhijeet Kadam built Fancy Gallery from a small passion counter into Kalyan’s go-to stop for permanent tattoos, ear piercing, and bold fashion accessories. Every cap, chain, goggle, and tattoo design is personally handpicked for maximum swag and honest pricing.",
      aboutHighlights: [
        { num: "2007", text: "Serving Kalyan East for 20 years" },
        { num: "25,000+", text: "Happy walk-in customers & repeat regulars" },
        { num: "100%", text: "Honest pricing & fresh needle hygiene" },
      ],
      aboutCta: "Chat With Abhijeet Bhai",

      trustKicker: "Why Kalyan Chooses Us",
      trustTitle: "No Fake Hype. Only Real Value.",
      trustCards: [
        {
          title: "Safe & Clean Tattoo Ink",
          desc: "Single-use sealed needles opened in front of you, clean gloves, and skin-safe dark ink that stays sharp for years.",
        },
        {
          title: "Sabse Kam Daam, Top Quality",
          desc: "College-friendly rates on caps, goggles, chains, rings & perfumes so you can rock a fresh look every weekend.",
        },
        {
          title: "Custom Design & Fast Service",
          desc: "Bring any photo or Instagram reel from your phone — we match the vibe in tattoos or accessories immediately.",
        },
      ],

      bookingKicker: "Fast & Simple",
      bookingTitle: "Book Your Tattoo or Shop Visit",
      bookingSubtitle:
        "No long forms! Just pick what you want, drop your name & number, and send directly on WhatsApp.",
      bookingStep1: "1. What do you want today?",
      bookingChips: [
        { id: "tattoo", label: "🔥 Permanent Tattoo" },
        { id: "piercing", label: "💎 Ear Piercing / Bali" },
        { id: "caps-goggles", label: "🧢 Caps & Goggles" },
        { id: "chains-rings", label: "⛓️ Chains, Rings & Kada" },
        { id: "gifts-perfume", label: "🎁 Perfumes, Wallets & Gifts" },
      ],
      bookingStep2: "2. When are you coming?",
      bookingSlots: [
        { id: "today-evening", label: "Today Evening" },
        { id: "tomorrow", label: "Tomorrow" },
        { id: "weekend", label: "This Weekend" },
        { id: "custom-date", label: "Pick Date" },
      ],
      bookingDateLabel: "Choose Date",
      bookingNameLabel: "Your Name",
      bookingNamePlaceholder: "e.g. Rohan Patil",
      bookingPhoneLabel: "WhatsApp / Mobile Number",
      bookingPhonePlaceholder: "10-digit number (e.g. 98201XXXXX)",
      bookingNoteLabel: "Design Idea or Item Name (Optional)",
      bookingNotePlaceholder: "e.g. Shivaji Maharaj tattoo on arm / Black NY cap + chain",
      bookingSubmitBtn: "Confirm & Send on WhatsApp",
      bookingErrService: "Please tap at least one service or item above.",
      bookingErrName: "Please enter your name (at least 2 letters).",
      bookingErrPhone: "Please enter a valid 10-digit mobile number.",
      bookingErrDate: "Please select your visit date.",
      bookingSuccessTitle: "Visit Request Ready!",
      bookingSuccessDesc:
        "Your details are formatted cleanly. Tap below if WhatsApp didn't open automatically, or copy your pass.",
      bookingOpenWaBtn: "Open WhatsApp Now",
      bookingCopyBtn: "Copy Visit Pass",
      bookingCopiedBtn: "Copied!",
      bookingResetBtn: "Book Another",

      reviewsKicker: "Real Kalyan Love",
      reviewsTitle: "Loved Across Kolsewadi & Kalyan",
      reviewsList: [
        {
          name: "Omkar Shinde",
          area: "Kolsewadi, Kalyan E",
          tag: "Mahadev Tattoo",
          text: "Got my first Trishul tattoo from Abhijeet bhai. Super clean needle setup, zero pain tension, and awesome shading at a very fair rate.",
        },
        {
          name: "Sahil Gaikwad",
          area: "Vitthalwadi / Kalyan",
          tag: "Caps & Chains",
          text: "Best shop in Kalyan for trendy caps, dark goggles and heavy silver chains. Every week new Instagram viral stock comes here!",
        },
        {
          name: "Pratik Mhatre",
          area: "Kalyan West",
          tag: "Ear Bali + Kada",
          text: "I always buy my balis, rings and perfumes from Fancy Gallery. Abhijeet sir suggests the best style that suits your face.",
        },
      ],
      reviewBannerTitle: "Visited Fancy Gallery? Drop a 5-Star Google Review!",
      reviewBannerDesc:
        "Your one review helps our 20-year local Kalyan shop grow across Maharashtra.",
      reviewBannerBtn: "⭐ Give 5-Star Review on Google",

      instaKicker: "Daily Reels & Fresh Drops",
      instaTitle: "Follow @fancy_gallery_kalyan",
      instaDesc:
        "Watch live tattoo sessions, new cap unboxings, and latest accessory drops on Instagram. Scan the QR code or tap directly below!",
      instaBtn: "Open Instagram Profile",
      instaQrHint: "Tap QR to Zoom",

      visitKicker: "Walk In Today",
      visitTitle: "Find Fancy Gallery in Kalyan East",
      visitAddressLabel: "Shop Address",
      visitHoursLabel: "Shop Timings",
      visitPhoneLabel: "Call / WhatsApp",
      visitDirectionsBtn: "📍 Open Google Maps",
      visitCallBtn: "📞 Call 95940 87849",

      footerDesc:
        "Kalyan East's trusted destination since 2007 for custom permanent tattoos, hygienic ear piercing, trendy caps, goggles, heavy chains, balis & lifestyle gifts.",
      footerQuickLinks: "Quick Links",
      footerConnect: "Connect Directly",
      footerRights: "© 2026 Fancy Gallery Kalyan • Owned by Abhijeet Kadam • Since 2007",
      modalAskBtn: "Ask Price on WhatsApp",
      modalCloseLabel: "Close preview",
      dockCall: "Call",
      dockBook: "Book Visit",
      dockWhatsapp: "WhatsApp",
    },

    hi: {
      topBarStatus: "2007 से • कोळसेवाडी, कल्याण (पूर्व)",
      topBarTrust: "20 साल का भरोसा",
      nav: {
        styles: "गैलरी",
        services: "सर्विसेज",
        about: "अभिजीत भाई",
        book: "बुक विजिट",
        visit: "शॉप मैप",
      },
      ctaCall: "कॉल",
      ctaWhatsapp: "व्हाट्सएप",
      ctaInsta: "इंस्टाग्राम",
      ctaBookShort: "बुक करें",

      heroBadge: "कल्याण की #1 स्टाइल और टैटू शॉप • 2007 से",
      heroTitleLine1: "कड़क स्टाइल.",
      heroTitleLine2: "असली टैटू.",
      heroTitleLine3: "फुल एटीट्यूड.",
      heroSubtitle:
        "परमानेंट कस्टम टैटू और साफ पियर्सिंग से लेकर ट्रेंडी कैप्स, गॉगल्स, हैवी चेन, बाली और परफ्यूम तक — कल्याण ईस्ट में सबसे बढ़िया रेट।",
      heroPrimaryBtn: "व्हाट्सएप पर रेट पूछें",
      heroSecondaryBtn: "टैटू / शॉप विजिट बुक करें",
      heroInstaBtn: "फॉलो @fancy_gallery_kalyan",
      heroStats: [
        { value: "20+ साल", label: "कल्याण में भरोसा (2007 से)" },
        { value: "100%", label: "नई सील नीडल हाइजीन" },
        { value: "4.8 ★", label: "कस्टमर फेवरेट शॉप" },
      ],
      heroTagInk: "कस्टम टैटू",
      heroTagDrip: "सिग्नेचर कैप",
      heroTagChain: "हैवी चेन",

      marqueeItems: [
        "परमानेंट टैटू",
        "ट्रेंडी कैप्स",
        "स्टाइलिश गॉगल्स",
        "सिल्वर व गोल्ड चेन",
        "ईयर बाली व पियर्सिंग",
        "कड़ा और रिंग्स",
        "पॉकेट परफ्यूम",
        "बाइकर ग्लव्स व गिफ्ट्स",
        "2007 से • कल्याण ईस्ट",
      ],

      spotlightKicker: "एक ही छत के नीचे सब कुछ",
      spotlightTitle: "नया लुक. पक्का टैटू. सबसे अलग पहचान.",
      spotlightCards: [
        {
          id: "ink",
          badge: "हाइजीनिक टैटू स्टूडियो",
          title: "परमानेंट टैटू और ईयर पियर्सिंग",
          desc: "शिवाजी महाराज पोर्ट्रेट, महादेव त्रिशूल, नाम वाले कस्टम टैटू और सुरक्षित बाली पियर्सिंग। हर कस्टमर के लिए नई सील नीडल का इस्तेमाल।",
          points: [
            "100% नई सील नीडल और सुरक्षित इंक",
            "आपकी पसंद के हिसाब से कस्टम साइज",
            "स्टूडेंट्स और युवाओं के लिए सही बजट रेट",
          ],
          ctaText: "टैटू डिज़ाइन देखें",
          actionType: "filter",
          target: "tattoos",
        },
        {
          id: "drip",
          badge: "हर हफ्ते नया स्टॉक",
          title: "कैप्स, गॉगल्स, चेन, बाली और गिफ्ट्स",
          desc: "दोस्तों के साथ आएं और 10 मिनट में पूरा लुक अपग्रेड करें — वायरल कैप्स, स्मार्ट ग्लासेस, क्यूबन चेन, ज़िरकोनिया बाली, बेल्ट, वॉलेट और परफ्यूम।",
          points: [
            "इंस्टाग्राम रील्स वाले लेटेस्ट ट्रेंड्स",
            "हैवी चेन, कड़ा, सिग्नेट रिंग्स और स्टड्स",
            "बर्थडे व गिफ्ट के लिए रोज़ बॉक्स और परफ्यूम",
          ],
          ctaText: "सारा कलेक्शन देखें",
          actionType: "filter",
          target: "all",
        },
      ],

      galleryKicker: "हमारा खास कलेक्शन",
      galleryTitle: "अपना स्टाइल चुनें और सीधे रेट पूछें",
      gallerySubtitle:
        "ज़ूम करने के लिए किसी भी फोटो पर टैप करें, या आज का रेट और स्टॉक जानने के लिए सीधे अभिजीत भाई को व्हाट्सएप करें।",
      galleryEmpty: "इस कैटेगरी में अभी कोई आइटम नहीं है।",
      galleryShowMore: "और डिज़ाइन देखें",
      galleryShowLess: "कम दिखाएं",
      cardZoomLabel: "ज़ूम",
      cardAskBtn: "रेट पूछें",

      aboutKicker: "दुकान के मालिक से मिलें",
      aboutTitle: "अभिजीत कदम — कल्याण में 20 साल का भरोसा",
      aboutQuote:
        '"स्टाइल ऐसा होना चाहिए कि जेब पर भारी न पड़े और देखने वाला मुड़कर देखे। 2007 से हमारी शॉप कल्याण के युवाओं की पहली पसंद है।"',
      aboutBody:
        "2007 में कोळसेवाडी, कल्याण ईस्ट में शुरू हुई फैंसी गैलरी को अभिजीत कदम ने अपनी मेहनत और नए ट्रेंड्स की समझ से कल्याण की सबसे मशहूर टैटू और एक्सेसरीज शॉप बनाया है। हर कैप, चेन, गॉगल और टैटू डिज़ाइन खुद सिलेक्ट किया जाता है।",
      aboutHighlights: [
        { num: "2007", text: "20 सालों से कल्याण ईस्ट में सेवा" },
        { num: "25,000+", text: "खुश कस्टमर्स और रेगुलर ग्राहक" },
        { num: "100%", text: "सही दाम और साफ-सफाई की गारंटी" },
      ],
      aboutCta: "अभिजीत भाई से चैट करें",

      trustKicker: "कल्याण हमें क्यों चुनता है",
      trustTitle: "कोई दिखावा नहीं. सिर्फ असली क्वालिटी.",
      trustCards: [
        {
          title: "साफ और सुरक्षित टैटू इंक",
          desc: "आपके सामने नई सील वाली नीडल खोली जाती है। साफ ग्लव्स और बढ़िया इंक जिससे टैटू सालों तक चमकता रहे।",
        },
        {
          title: "सबसे कम दाम, टॉप क्वालिटी",
          desc: "कैप्स, गॉगल्स, चेन, रिंग्स और परफ्यूम पर कॉलेज-फ्रेंडली रेट्स ताकि हर हफ्ते आपका नया स्वैग दिखे।",
        },
        {
          title: "कस्टम डिज़ाइन व फास्ट सर्विस",
          desc: "फोन में कोई भी फोटो या रील लेकर आएं — वैसा ही टैटू या एक्सेसरी लुक तुरंत तैयार मिलेगा।",
        },
      ],

      bookingKicker: "आसान और तेज़",
      bookingTitle: "टैटू या शॉप विजिट बुक करें",
      bookingSubtitle:
        "बस अपनी पसंद चुनें, नाम और नंबर डालें और एक क्लिक में व्हाट्सएप पर भेज दें!",
      bookingStep1: "1. आज आपको क्या चाहिए?",
      bookingChips: [
        { id: "tattoo", label: "🔥 परमानेंट टैटू" },
        { id: "piercing", label: "💎 ईयर पियर्सिंग / बाली" },
        { id: "caps-goggles", label: "🧢 कैप्स व गॉगल्स" },
        { id: "chains-rings", label: "⛓️ चेन, रिंग्स व कड़ा" },
        { id: "gifts-perfume", label: "🎁 परफ्यूम, वॉलेट व गिफ्ट" },
      ],
      bookingStep2: "2. आप कब आने वाले हैं?",
      bookingSlots: [
        { id: "today-evening", label: "आज शाम" },
        { id: "tomorrow", label: "कल" },
        { id: "weekend", label: "इस वीकेंड" },
        { id: "custom-date", label: "तारीख चुनें" },
      ],
      bookingDateLabel: "तारीख चुनें",
      bookingNameLabel: "आपका नाम",
      bookingNamePlaceholder: "जैसे: रोहन पाटिल",
      bookingPhoneLabel: "व्हाट्सएप / मोबाइल नंबर",
      bookingPhonePlaceholder: "10 अंकों का नंबर डालें",
      bookingNoteLabel: "टैटू डिज़ाइन या आइटम का नाम (ऑप्शनल)",
      bookingNotePlaceholder: "जैसे: हाथ पर शिवाजी महाराज टैटू / ब्लैक कैप + चेन",
      bookingSubmitBtn: "कन्फर्म करें और व्हाट्सएप भेजें",
      bookingErrService: "कृपया ऊपर से कम से कम एक ऑप्शन चुनें।",
      bookingErrName: "कृपया अपना सही नाम लिखें।",
      bookingErrPhone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
      bookingErrDate: "कृपया आने की तारीख चुनें।",
      bookingSuccessTitle: "आपका विजिट पास तैयार है!",
      bookingSuccessDesc:
        "अगर व्हाट्सएप अपने आप नहीं खुला, तो नीचे दिए बटन पर टैप करके सीधे भेजें।",
      bookingOpenWaBtn: "अभी व्हाट्सएप खोलें",
      bookingCopyBtn: "डिटेल्स कॉपी करें",
      bookingCopiedBtn: "कॉपी हो गया!",
      bookingResetBtn: "नई बुकिंग करें",

      reviewsKicker: "कल्याण का प्यार",
      reviewsTitle: "ग्राहकों के असली रिव्यूज़",
      reviewsList: [
        {
          name: "ओंकार शिंदे",
          area: "कोळसेवाडी, कल्याण ईस्ट",
          tag: "महादेव टैटू",
          text: "अभिजीत भाई से पहला त्रिशूल टैटू बनवाया। बिल्कुल नई नीडल, साफ काम और रेट भी बहुत सही लगा।",
        },
        {
          name: "साहिल गायकवाड़",
          area: "विठ्ठलवाडी / कल्याण",
          tag: "कैप्स व चेन",
          text: "ट्रेंडी कैप्स, ब्लैक गॉगल्स और हैवी सिल्वर चेन के लिए कल्याण की बेस्ट शॉप। हर हफ्ते नया माल आता है!",
        },
        {
          name: "प्रतीक म्हात्रे",
          area: "कल्याण वेस्ट",
          tag: "ईयर बाली + कड़ा",
          text: "मेरी सारी बाली, रिंग्स और परफ्यूम यहीं से आती हैं। अभिजीत सर खुद बताते हैं कि चेहरे पर क्या सूट करेगा।",
        },
      ],
      reviewBannerTitle: "फैंसी गैलरी पसंद आई? Google पर 5-स्टार रिव्यू दें!",
      reviewBannerDesc:
        "आपका एक रिव्यू हमारे 20 साल पुराने कल्याण के बिज़नेस को आगे बढ़ाने में मदद करता है।",
      reviewBannerBtn: "⭐ Google पर 5-स्टार रिव्यू दें",

      instaKicker: "रोज़ नए रील्स और कलेक्शन",
      instaTitle: "फॉलो करें @fancy_gallery_kalyan",
      instaDesc:
        "लाइव टैटू वीडियो, नई कैप्स की अनबॉक्सिंग और ताज़ा स्टॉक देखने के लिए इंस्टाग्राम पर जुड़ें। QR स्कैन करें या नीचे टैप करें!",
      instaBtn: "इंस्टाग्राम प्रोफाइल खोलें",
      instaQrHint: "QR बड़ा देखें",

      visitKicker: "आज ही आएं",
      visitTitle: "कल्याण ईस्ट में फैंसी गैलरी का पता",
      visitAddressLabel: "दुकान का पता",
      visitHoursLabel: "खुलने का समय",
      visitPhoneLabel: "कॉल / व्हाट्सएप",
      visitDirectionsBtn: "📍 Google Map खोलें",
      visitCallBtn: "📞 कॉल करें 95940 87849",

      footerDesc:
        "2007 से कल्याण ईस्ट की भरोसेमंद शॉप — परमानेंट टैटू, ईयर पियर्सिंग, ट्रेंडी कैप्स, गॉगल्स, हैवी चेन, बाली और गिफ्ट्स।",
      footerQuickLinks: "जरूरी लिंक्स",
      footerConnect: "सीधे जुड़ें",
      footerRights: "© 2026 फैंसी गैलरी कल्याण • अभिजीत कदम • 2007 से",
      modalAskBtn: "व्हाट्सएप पर रेट पूछें",
      modalCloseLabel: "बंद करें",
      dockCall: "कॉल",
      dockBook: "बुक विजिट",
      dockWhatsapp: "व्हाट्सएप",
    },

    mr: {
      topBarStatus: "२००७ पासून • कोळसेवाडी, कल्याण (पूर्व)",
      topBarTrust: "२० वर्षांचा विश्वास",
      nav: {
        styles: "गॅलरी",
        services: "सेवा",
        about: "अभिजीत भाऊ",
        book: "भेट बुक करा",
        visit: "शॉप मॅप",
      },
      ctaCall: "कॉल",
      ctaWhatsapp: "व्हॉट्सॲप",
      ctaInsta: "इंस्टाग्राम",
      ctaBookShort: "बुक करा",

      heroBadge: "कल्याणची #1 स्टाईल आणि टॅटू शॉप • २००७ पासून",
      heroTitleLine1: "कडक स्टाईल.",
      heroTitleLine2: "खरा टॅटू.",
      heroTitleLine3: "फुल ॲटिट्यूड.",
      heroSubtitle:
        "पर्मनंट कस्टम टॅटू आणि सुरक्षित पियर्सिंगपासून ते ट्रेंडी कॅप्स, गॉगल्स, हेवी चेन, बाळी आणि परफ्यूमपर्यंत — कल्याण पूर्वेत सर्वात योग्य दर.",
      heroPrimaryBtn: "व्हॉट्सॲप वर रेट विचारा",
      heroSecondaryBtn: "टॅटू / शॉप भेट बुक करा",
      heroInstaBtn: "फॉलो @fancy_gallery_kalyan",
      heroStats: [
        { value: "२०+ वर्षे", label: "कल्याणचा विश्वास (२००७)" },
        { value: "१००%", label: "नवीन सीलबंद सुई स्वच्छता" },
        { value: "4.8 ★", label: "तरुणांची नंबर १ पसंती" },
      ],
      heroTagInk: "कस्टम टॅटू",
      heroTagDrip: "ओजी कॅप",
      heroTagChain: "हेवी चेन",

      marqueeItems: [
        "पर्मनंट टॅटू",
        "ट्रेंडी कॅप्स",
        "स्टायलिश गॉगल्स",
        "सिल्व्हर व गोल्ड चेन",
        "बाळी व पियर्सिंग",
        "कडा आणि रिंग्ज",
        "पॉकेट परफ्यूम",
        "बायकर ग्लोव्हज व गिफ्ट्स",
        "२००७ पासून • कल्याण पूर्व",
      ],

      spotlightKicker: "एकाच छताखाली सर्व काही",
      spotlightTitle: "नवा लूक. पक्का टॅटू. सर्वात भारी ओळख.",
      spotlightCards: [
        {
          id: "ink",
          badge: "स्वच्छ व सुरक्षित टॅटू स्टुडिओ",
          title: "पर्मनंट टॅटू आणि कान पियर्सिंग",
          desc: "छत्रपती शिवाजी महाराज पोर्ट्रेट, महादेव त्रिशूळ, नावाचे कस्टम टॅटू आणि सुरक्षित बाळी पियर्सिंग. प्रत्येक ग्राहकासाठी नवीन सीलबंद सुई.",
          points: [
            "१००% नवीन सीलबंद सुई आणि सुरक्षित इंक",
            "तुमच्या आवडीनुसार कस्टम साईझ व डिझाईन",
            "कॉलेज व तरुणांसाठी अगदी परवडणारे दर",
          ],
          ctaText: "टॅटू डिझाईन्स पहा",
          actionType: "filter",
          target: "tattoos",
        },
        {
          id: "drip",
          badge: "दर आठवड्याला नवीन स्टॉक",
          title: "कॅप्स, गॉगल्स, चेन, बाळी आणि गिफ्ट्स",
          desc: "मित्रांसोबत या आणि १० मिनिटांत पूर्ण लूक बदला — व्हायरल कॅप्स, स्मार्ट ग्लासेस, क्युबन चेन, झिर्कोनिया बाळी, बेल्ट, वॉलेट आणि परफ्यूम.",
          points: [
            "इंस्टाग्राम रील्समधील लेटेस्ट ट्रेंड्स",
            "हेवी चेन, कडा, सिग्नेट रिंग्ज आणि स्टड्स",
            "वाढदिवस व गिफ्टसाठी खास रोझ बॉक्स व परफ्यूम",
          ],
          ctaText: "सर्व कलेक्शन पहा",
          actionType: "filter",
          target: "all",
        },
      ],

      galleryKicker: "खास कलेक्शन",
      galleryTitle: "तुमची स्टाईल निवडा आणि थेट रेट विचारा",
      gallerySubtitle:
        "मोठ्या फोटोसाठी कोणत्याही आयटमवर टॅप करा किंवा आजचा रेट आणि स्टॉक विचारण्यासाठी थेट अभिजीत भाऊंना व्हॉट्सॲप करा.",
      galleryEmpty: "या विभागात सध्या कोणताही आयटम नाही.",
      galleryShowMore: "अजून डिझाईन्स पहा",
      galleryShowLess: "कमी दाखवा",
      cardZoomLabel: "झूम",
      cardAskBtn: "रेट विचारा",

      aboutKicker: "शॉपचे मालक भेटा",
      aboutTitle: "अभिजीत कदम — कल्याणमधील २० वर्षांचा विश्वास",
      aboutQuote:
        '"स्टाईल अशी असावी की खिशावर ताण येऊ नये आणि बघणाऱ्याची नजर वळावी. २००७ पासून आमचं दुकान कल्याणच्या तरुणांची शान आहे."',
      aboutBody:
        "२००७ मध्ये कोळसेवाडी, कल्याण पूर्व येथे सुरू झालेल्या फॅन्सी गॅलरीला अभिजीत कदम यांनी आपल्या मेहनतीने कल्याणमधील सर्वात विश्वासार्ह टॅटू आणि ॲक्सेसरीज स्टुडिओ बनवले आहे. प्रत्येक कॅप, चेन, गॉगल आणि टॅटू स्वतः निवडला जातो.",
      aboutHighlights: [
        { num: "२००७", text: "२० वर्षांपासून कल्याण पूर्वेत सेवा" },
        { num: "२५,०००+", text: "समाधानी ग्राहक आणि नेहमीचे मित्र" },
        { num: "१००%", text: "योग्य दर आणि स्वच्छतेची हमी" },
      ],
      aboutCta: "अभिजीत भाऊंशी बोला",

      trustKicker: "कल्याण आमच्यावर का विश्वास ठेवते",
      trustTitle: "फक्त दिखावा नाही. खरी क्वालिटी.",
      trustCards: [
        {
          title: "स्वच्छ आणि सुरक्षित टॅटू इंक",
          desc: "तुमच्या समोर नवीन सीलबंद सुई उघडली जाते. स्वच्छ ग्लोव्हज आणि उत्तम इंकमुळे टॅटू वर्षानुवर्षे उठून दिसतो.",
        },
        {
          title: "कमी दरात बेस्ट क्वालिटी",
          desc: "कॅप्स, गॉगल्स, चेन, रिंग्ज आणि परफ्यूमवर तरुणांना परवडणारे दर, जेणेकरून दर आठवड्याला नवा स्वॅग मिळेल.",
        },
        {
          title: "कस्टम डिझाईन व झटपट सेवा",
          desc: "फोनमधील कोणताही फोटो किंवा रील घेऊन या — तसाच टॅटू किंवा स्टाईल लूक लगेच तयार मिळेल.",
        },
      ],

      bookingKicker: "सोपे आणि झटपट",
      bookingTitle: "तुमची टॅटू किंवा शॉप भेट बुक करा",
      bookingSubtitle:
        "फक्त तुम्हाला काय हवं ते निवडा, नाव व नंबर टाका आणि एका क्लिकवर व्हॉट्सॲपवर पाठवा!",
      bookingStep1: "१. आज तुम्हाला काय हवे आहे?",
      bookingChips: [
        { id: "tattoo", label: "🔥 पर्मनंट टॅटू" },
        { id: "piercing", label: "💎 कान पियर्सिंग / बाळी" },
        { id: "caps-goggles", label: "🧢 कॅप्स व गॉगल्स" },
        { id: "chains-rings", label: "⛓️ चेन, रिंग्ज व कडा" },
        { id: "gifts-perfume", label: "🎁 परफ्यूम, वॉलेट व गिफ्ट" },
      ],
      bookingStep2: "२. तुम्ही कधी येणार आहात?",
      bookingSlots: [
        { id: "today-evening", label: "आज संध्याकाळी" },
        { id: "tomorrow", label: "उद्या" },
        { id: "weekend", label: "या वीकेंडला" },
        { id: "custom-date", label: "तारीख निवडा" },
      ],
      bookingDateLabel: "तारीख निवडा",
      bookingNameLabel: "तुमचे नाव",
      bookingNamePlaceholder: "उदा. रोहन पाटील",
      bookingPhoneLabel: "व्हॉट्सॲप / मोबाईल नंबर",
      bookingPhonePlaceholder: "१० अंकी नंबर टाका",
      bookingNoteLabel: "टॅटू डिझाईन किंवा वस्तूचे नाव (ऐच्छिक)",
      bookingNotePlaceholder: "उदा. हातावर शिवाजी महाराज टॅटू / ब्लॅक कॅप + चेन",
      bookingSubmitBtn: "कन्फर्म करा आणि व्हॉट्सॲप पाठवा",
      bookingErrService: "कृपया वरीलपैकी किमान एक पर्याय निवडा.",
      bookingErrName: "कृपया तुमचे योग्य नाव लिहा.",
      bookingErrPhone: "कृपया १० अंकी वैध मोबाईल नंबर टाका.",
      bookingErrDate: "कृपया येण्याची तारीख निवडा.",
      bookingSuccessTitle: "तुमचा व्हिजिट पास तयार आहे!",
      bookingSuccessDesc:
        "जर व्हॉट्सॲप आपोआप उघडले नसेल, तर खालील बटणावर टॅप करून थेट मेसेज पाठवा.",
      bookingOpenWaBtn: "आता व्हॉट्सॲप उघडा",
      bookingCopyBtn: "माहिती कॉपी करा",
      bookingCopiedBtn: "कॉपी झाले!",
      bookingResetBtn: "नवीन बुकिंग करा",

      reviewsKicker: "कल्याणकरांचे प्रेम",
      reviewsTitle: "कोळसेवाडी आणि कल्याणमधील रिव्ह्यूज",
      reviewsList: [
        {
          name: "ओंकार शिंदे",
          area: "कोळसेवाडी, कल्याण पूर्व",
          tag: "महादेव टॅटू",
          text: "अभिजीत भाऊंकडून माझा पहिला त्रिशूळ टॅटू काढला. अगदी नवीन सुई, स्वच्छ काम आणि खूप योग्य दरात भारी शेडिंग मिळाली.",
        },
        {
          name: "साहिल गायकवाड",
          area: "विठ्ठलवाडी / कल्याण",
          tag: "कॅप्स व चेन",
          text: "ट्रेंडी कॅप्स, ब्लॅक गॉगल्स आणि हेवी सिल्व्हर चेनसाठी कल्याणमधील बेस्ट शॉप. दर आठवड्याला नवीन इंस्टाग्राम स्टॉक येतो!",
        },
        {
          name: "प्रतीक म्हात्रे",
          area: "कल्याण पश्चिम",
          tag: "बाळी + कडा",
          text: "माझ्या सगळ्या बाळ्या, रिंग्ज आणि परफ्यूम फॅन्सी गॅलरीतूनच घेतो. चेहऱ्यावर कोणती स्टाईल सूट होईल हे अभिजीत सर स्वतः सांगतात.",
        },
      ],
      reviewBannerTitle: "फॅन्सी गॅलरी आवडली? Google वर 5-स्टार रिव्ह्यू द्या!",
      reviewBannerDesc:
        "तुमचा एक रिव्ह्यू आमच्या २० वर्षे जुन्या कल्याणमधील व्यवसायाला पुढे नेण्यास मदत करतो.",
      reviewBannerBtn: "⭐ Google वर 5-स्टार रिव्ह्यू द्या",

      instaKicker: "दररोज नवीन रील्स व स्टॉक",
      instaTitle: "फॉलो करा @fancy_gallery_kalyan",
      instaDesc:
        "लाईव्ह टॅटू व्हिडिओ, नवीन कॅप्स आणि लेटेस्ट स्टाईल अपडेट्स पाहण्यासाठी इंस्टाग्रामवर फॉलो करा. QR स्कॅन करा किंवा खाली टॅप करा!",
      instaBtn: "इंस्टाग्राम प्रोफाइल उघडा",
      instaQrHint: "QR मोठा पहा",

      visitKicker: "आजच भेट द्या",
      visitTitle: "कल्याण पूर्वेत फॅन्सी गॅलरीचा पत्ता",
      visitAddressLabel: "दुकानाचा पत्ता",
      visitHoursLabel: "वेळ",
      visitPhoneLabel: "कॉल / व्हॉट्सॲप",
      visitDirectionsBtn: "📍 Google Map उघडा",
      visitCallBtn: "📞 कॉल करा 95940 87849",

      footerDesc:
        "२००७ पासून कल्याण पूर्वेतील विश्वासार्ह ठिकाण — कस्टम पर्मनंट टॅटू, कान पियर्सिंग, ट्रेंडी कॅप्स, गॉगल्स, हेवी चेन, बाळी आणि गिफ्ट्स.",
      footerQuickLinks: "महत्त्वाच्या लिंक्स",
      footerConnect: "थेट संपर्क साधा",
      footerRights: "© २०२६ फॅन्सी गॅलरी कल्याण • अभिजीत कदम • २००७ पासून",
      modalAskBtn: "व्हॉट्सॲप वर रेट विचारा",
      modalCloseLabel: "बंद करा",
      dockCall: "कॉल",
      dockBook: "भेट बुक करा",
      dockWhatsapp: "व्हॉट्सॲप",
    },
  },

  /**
   * GALLERY ITEMS (Ordered intentionally: Top featured Tattoos + Signature Best-Sellers first!)
   * To add a new item: upload image to `assets/<folder>/...` and copy-paste one object below.
   */
  gallery: [
    // --- FEATURED TATTOOS ---
    {
      id: "tattoo-shivaji",
      category: "tattoos",
      featured: true,
      image: "assets/tattoos/tattoo-shivaji-maharaj-maratha-arm.jpg",
      tag: { en: "👑 Kalyan Fav", hi: "👑 कल्याण फेवरेट", mr: "👑 कल्याण स्पेशल" },
      title: {
        en: "Chhatrapati Shivaji Maharaj Maratha Forearm Tattoo",
        hi: "छत्रपति शिवाजी महाराज 'मराठा' फोरआर्म टैटू",
        mr: "छत्रपती शिवाजी महाराज 'मराठा' फोरआर्म टॅटू",
      },
    },
    {
      id: "tattoo-mahadev",
      category: "tattoos",
      featured: true,
      image: "assets/tattoos/tattoo-mahadev-trishul-om-forearm.jpg",
      tag: { en: "🔥 Trending", hi: "🔥 ट्रेंडिंग", mr: "🔥 ट्रेंडिंग" },
      title: {
        en: "Mahadev Trishul, Damru & Sacred Om Arm Ink",
        hi: "महादेव त्रिशूल, डमरू और ओम फोरआर्म टैटू",
        mr: "महादेव त्रिशूळ, डमरू व ओम टॅटू",
      },
    },
    {
      id: "tattoo-crown",
      category: "tattoos",
      featured: true,
      image: "assets/tattoos/tattoo-king-crown-custom-script-wrist.jpg",
      tag: { en: "✨ Custom Script", hi: "✨ कस्टम नाम", mr: "✨ कस्टम नाव" },
      title: {
        en: "Royal King Crown & Custom Name Script Wrist Tattoo",
        hi: "रॉयल किंग क्राउन और कस्टम नाम रिस्ट टैटू",
        mr: "रॉयल किंग क्राऊन आणि कस्टम नाव टॅटू",
      },
    },
    {
      id: "tattoo-feather",
      category: "tattoos",
      featured: false,
      image: "assets/tattoos/tattoo-feather-flying-birds-wrist.jpg",
      tag: { en: "✨ Fine Line", hi: "✨ फाइन लाइन", mr: "✨ फाईन लाईन" },
      title: {
        en: "Freedom Feather & Flying Birds Wrist Tattoo",
        hi: "फ्रीडम फेदर और उड़ते पंछी रिस्ट टैटू",
        mr: "पीस व उडणारे पक्षी रिस्ट टॅटू",
      },
    },
    {
      id: "tattoo-ship",
      category: "tattoos",
      featured: false,
      image: "assets/tattoos/tattoo-vintage-ship-compass-bicep.jpg",
      tag: { en: "⚓ Realism", hi: "⚓ रियलिज्म", mr: "⚓ रिअॅलिझम" },
      title: {
        en: "Black & Grey Sailing Ship & Compass Sleeve Ink",
        hi: "ब्लैक एंड ग्रे शिप और कम्पास बाइसेप टैटू",
        mr: "ब्लॅक अँड ग्रे जहाज व होकायंत्र टॅटू",
      },
    },
    {
      id: "tattoo-buddha",
      category: "tattoos",
      featured: false,
      image: "assets/tattoos/tattoo-serene-buddha-dotwork-arm.jpg",
      tag: { en: "🕊️ Detailed", hi: "🕊️ डिटेल्ड", mr: "🕊️ डिटेल्ड" },
      title: {
        en: "Gautam Buddha Portrait & Mandala Shading Tattoo",
        hi: "गौतम बुद्ध पोर्ट्रेट और मंडला शेडिंग टैटू",
        mr: "गौतम बुद्ध पोर्ट्रेट व मंडला शेडिंग टॅटू",
      },
    },

    // --- TRENDY CAPS ---
    {
      id: "cap-signature",
      category: "caps",
      featured: true,
      image: "assets/brand/fancy-gallery-signature-cap.jpg",
      tag: { en: "👑 OG Edition", hi: "👑 ओजी एडिशन", mr: "👑 ओजी एडिशन" },
      title: {
        en: "Fancy Gallery Signature Embroidered Script Cap",
        hi: "फैंसी गैलरी सिग्नेचर एम्ब्रॉयडर्ड कैप",
        mr: "फॅन्सी गॅलरी सिग्नेचर एम्ब्रॉयडर्ड कॅप",
      },
    },
    {
      id: "cap-street-grid",
      category: "caps",
      featured: true,
      image: "assets/caps/caps-streetwear-blue-white-grid.jpg",
      tag: { en: "🔥 Best Seller", hi: "🔥 बेस्ट सेलर", mr: "🔥 बेस्ट सेलर" },
      title: {
        en: "NY, LA, CK & Sports Streetwear Caps Collection",
        hi: "NY, LA, CK और स्पोर्ट्स स्ट्रीटवेयर कैप्स कलेक्शन",
        mr: "NY, LA, CK व स्पोर्ट्स स्ट्रीटवेअर कॅप्स कलेक्शन",
      },
    },
    {
      id: "cap-black-gold",
      category: "caps",
      featured: false,
      image: "assets/caps/caps-designer-black-gold-circle.jpg",
      tag: { en: "⚡ Swag Pick", hi: "⚡ स्वैग पिक", mr: "⚡ स्वॅग पिक" },
      title: {
        en: "Black & Gold Designer Monogram Caps Pack",
        hi: "ब्लैक एंड गोल्ड डिज़ाइनर मोनोग्राम कैप्स",
        mr: "ब्लॅक अँड गोल्ड डिझायनर मोनोग्राम कॅप्स",
      },
    },
    {
      id: "cap-rebel",
      category: "caps",
      featured: false,
      image: "assets/caps/cap-black-rebel-distressed-denim.jpg",
      tag: { en: "🎸 Vintage", hi: "🎸 विंटेज", mr: "🎸 विंटेज" },
      title: {
        en: "Black Rebel Washed & Distressed Denim Cap",
        hi: "ब्लैक रेबेल वॉश्ड डेनिम कैप",
        mr: "ब्लॅक रेबेल वॉश्ड डेनिम कॅप",
      },
    },
    {
      id: "cap-cr7",
      category: "caps",
      featured: false,
      image: "assets/caps/cap-cr7-red-black-street.jpg",
      tag: { en: "⚽ CR7 Fan", hi: "⚽ CR7 स्पेशल", mr: "⚽ CR7 स्पेशल" },
      title: {
        en: "CR7 Crimson Red & Black Street Snapback",
        hi: "CR7 रेड एंड ब्लैक स्ट्रीट कैप",
        mr: "CR7 रेड अँड ब्लॅक स्ट्रीट कॅप",
      },
    },
    {
      id: "cap-vr46",
      category: "caps",
      featured: false,
      image: "assets/caps/caps-vr46-neon-racing-edition.jpg",
      tag: { en: "🏍️ Rider Fav", hi: "🏍️ राइडर फेवरेट", mr: "🏍️ रायडर फेवरेट" },
      title: {
        en: "VR46 Neon Lime & Racing Orange Biker Caps",
        hi: "VR46 नियॉन ग्रीन और ऑरेंज बाइकर कैप्स",
        mr: "VR46 निऑन ग्रीन व ऑरेंज बायकर कॅप्स",
      },
    },
    {
      id: "cap-urban-lineup",
      category: "caps",
      featured: false,
      image: "assets/caps/caps-urban-monogram-lineup.jpg",
      tag: { en: "✨ Clean Fit", hi: "✨ क्लीन फिट", mr: "✨ क्लीन फिट" },
      title: {
        en: "Earthy & Matte Black Curved Brim Baseball Caps",
        hi: "मैट ब्लैक और क्लासिक बेसबॉल कैप्स",
        mr: "मॅट ब्लॅक व क्लासिक बेसबॉल कॅप्स",
      },
    },

    // --- GOGGLES & SMART GLASSES ---
    {
      id: "goggle-tower",
      category: "goggles",
      featured: true,
      image: "assets/goggles/goggles-aviator-wayfarer-tower.jpg",
      tag: { en: "🕶️ Huge Variety", hi: "🕶️ ढेर सारी रेंज", mr: "🕶️ भरपूर व्हरायटी" },
      title: {
        en: "Polarized Aviators, Tinted & Retro Square Goggles",
        hi: "एविएटर, टिंटेड और रेट्रो स्क्वायर गॉगल्स",
        mr: "एव्हिएटर, टिंटेड आणि रेट्रो स्क्वेअर गॉगल्स",
      },
    },
    {
      id: "goggle-wayfarer",
      category: "goggles",
      featured: false,
      image: "assets/goggles/goggles-classic-dark-wayfarer.jpg",
      tag: { en: "🔥 Classic", hi: "🔥 क्लासिक", mr: "🔥 क्लासिक" },
      title: {
        en: "Matte Black UV-Protect Classic Wayfarer Shades",
        hi: "मैट ब्लैक क्लासिक वेफेरर गॉगल्स",
        mr: "मॅट ब्लॅक क्लासिक वेफेरर गॉगल्स",
      },
    },
    {
      id: "goggle-transparent",
      category: "goggles",
      featured: false,
      image: "assets/goggles/goggles-transparent-square-frames.jpg",
      tag: { en: "✨ Trending", hi: "✨ ट्रेंडिंग", mr: "✨ ट्रेंडिंग" },
      title: {
        en: "Clear-Lens & Bold Black Square Luxury Frames",
        hi: "क्लियर लेंस और बोल्ड ब्लैक स्क्वायर फ्रेम",
        mr: "क्लिअर लेन्स व बोल्ड ब्लॅक स्क्वेअर फ्रेम",
      },
    },
    {
      id: "goggle-smart",
      category: "goggles",
      featured: true,
      image: "assets/goggles/goggles-audio-smart-glasses.jpg",
      tag: { en: "🎧 Smart Tech", hi: "🎧 स्मार्ट ग्लास", mr: "🎧 स्मार्ट ग्लास" },
      title: {
        en: "Bluetooth Audio Smart Glasses (Call & Music)",
        hi: "ब्लूटूथ ऑडियो स्मार्ट ग्लासेस (कॉल व म्यूज़िक)",
        mr: "ब्लूटूथ ऑडिओ स्मार्ट ग्लासेस (कॉल व म्युझिक)",
      },
    },

    // --- CHAINS, BRACELETS, KADA & RINGS ---
    {
      id: "chain-cuban",
      category: "chains-rings",
      featured: true,
      image: "assets/chains-rings/chain-heavy-silver-cuban-wrist.jpg",
      tag: { en: "⛓️ Heavy Drip", hi: "⛓️ हैवी लुक", mr: "⛓️ हेवी लूक" },
      title: {
        en: "Stainless Steel Heavy Cuban Link Wrist & Neck Chain",
        hi: "स्टेनलेस स्टील हैवी क्यूबन लिंक चेन व ब्रेसलेट",
        mr: "स्टेनलेस स्टील हेवी क्युबन लिंक चेन व ब्रेसलेट",
      },
    },
    {
      id: "chain-herringbone",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/chain-silver-herringbone-layered.jpg",
      tag: { en: "✨ Sleek", hi: "✨ स्लीक", mr: "✨ स्लीक" },
      title: {
        en: "Flat Mirror-Shine Silver Herringbone Layered Chains",
        hi: "मिरर-शाइन सिल्वर हेरिंगबोन लेयर्ड चेन",
        mr: "मिरर-शाईन सिल्व्हर हेरिंगबोन चेन",
      },
    },
    {
      id: "chain-gold-rope",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/chain-gold-twisted-rope.jpg",
      tag: { en: "👑 Royal Gold", hi: "👑 रॉयल गोल्ड", mr: "👑 रॉयल गोल्ड" },
      title: {
        en: "24K Tone Heavy Twisted Gold Rope Chain",
        hi: "गोल्डन टोन हैवी ट्विस्टेड रोप चेन",
        mr: "गोल्डन टोन हेवी ट्विस्टेड रोप चेन",
      },
    },
    {
      id: "chain-biker-pocket",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/chain-biker-jeans-pocket-cross.jpg",
      tag: { en: "🔥 Streetwear", hi: "🔥 स्ट्रीटवेयर", mr: "🔥 स्ट्रीटवेअर" },
      title: {
        en: "Double-Layer Denim Pocket Cross Hip-Hop Chain",
        hi: "डबल-लेयर जींस पॉकेट क्रॉस हिप-हॉप चेन",
        mr: "डबल-लेयर जीन्स पॉकेट क्रॉस हिप-हॉप चेन",
      },
    },
    {
      id: "bracelet-skull",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/bracelet-silver-double-skull-clasp.jpg",
      tag: { en: "💀 Biker Steel", hi: "💀 बाइकर स्टील", mr: "💀 बायकर स्टील" },
      title: {
        en: "Heavy Braided Steel Double-Skull Clasp Bracelet",
        hi: "हैवी ब्रेडेड स्टील डबल-स्कल ब्रेसलेट",
        mr: "हेवी ब्रेडेड स्टील डबल-स्कल ब्रेसलेट",
      },
    },
    {
      id: "bracelet-clover",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/bracelet-gold-black-clover-charm.jpg",
      tag: { en: "✨ Couple / Gift", hi: "✨ कपल / गिफ्ट", mr: "✨ कपल / गिफ्ट" },
      title: {
        en: "Gold & Onyx Black Four-Leaf Clover Bracelet",
        hi: "गोल्ड व ब्लैक क्लोवर चार्म ब्रेसलेट",
        mr: "गोल्ड व ब्लॅक क्लोव्हर चार्म ब्रेसलेट",
      },
    },
    {
      id: "bracelet-beads",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/bracelet-matte-black-white-beads.jpg",
      tag: { en: "⚡ Daily Wear", hi: "⚡ डेली वियर", mr: "⚡ डेली वेअर" },
      title: {
        en: "Matte Lava & Marble Stone Duo Beads Bracelets",
        hi: "मैट ब्लैक और व्हाइट स्टोन बीड्स ब्रेसलेट",
        mr: "मॅट ब्लॅक व व्हाईट स्टोन बीड्स ब्रेसलेट",
      },
    },
    {
      id: "kada-steel",
      category: "chains-rings",
      featured: true,
      image: "assets/chains-rings/kada-heavy-steel-mens-collection.jpg",
      tag: { en: "💪 Punjabi / Sikh", hi: "💪 दमदार कड़ा", mr: "💪 दमदार कडा" },
      title: {
        en: "Solid Stainless Steel Heavy Men's Kada Collection",
        hi: "सॉलिड स्टेनलेस स्टील हैवी जेंट्स कड़ा कलेक्शन",
        mr: "सॉलिड स्टेनलेस स्टील हेवी जेंट्स कडा कलेक्शन",
      },
    },
    {
      id: "rings-tray",
      category: "chains-rings",
      featured: true,
      image: "assets/chains-rings/rings-gold-black-signet-tray.jpg",
      tag: { en: "🦁 Lion & Black", hi: "🦁 लायन व ब्लैक", mr: "🦁 लायन व ब्लॅक" },
      title: {
        en: "Lion Head, Matte Black & Gold Signet Rings Tray",
        hi: "लायन हेड, मैट ब्लैक और गोल्ड रिंग्स कलेक्शन",
        mr: "लायन हेड, मॅट ब्लॅक व गोल्ड रिंग्ज कलेक्शन",
      },
    },

    // --- BALIS & EAR PIERCING ---
    {
      id: "bali-diamond",
      category: "balis-piercing",
      featured: true,
      image: "assets/balis-piercing/bali-diamond-crystal-barbell-studs.jpg",
      tag: { en: "💎 Iced Shine", hi: "💎 डायमंड शाइन", mr: "💎 डायमंड शाईन" },
      title: {
        en: "Solitaire Crystal Screw-Back Men's Ear Studs",
        hi: "सॉलिटेयर क्रिस्टल स्क्रू-बैक जेंट्स ईयर स्टड्स",
        mr: "सॉलिटेअर क्रिस्टल स्क्रू-बॅक जेंट्स स्टड्स",
      },
    },
    {
      id: "bali-hoops",
      category: "balis-piercing",
      featured: false,
      image: "assets/balis-piercing/bali-stainless-silver-hoop-set.jpg",
      tag: { en: "✨ Anti-Rust", hi: "✨ रस्ट-फ्री", mr: "✨ रस्ट-फ्री" },
      title: {
        en: "Surgical Steel Silver Clicker Hoop Balis (All Sizes)",
        hi: "सर्जिकल स्टील सिल्वर क्लिकर बाली (सभी साइज)",
        mr: "सर्जिकल स्टील सिल्व्हर क्लिकर बाळी (सर्व साईझ)",
      },
    },
    {
      id: "bali-gold-look",
      category: "balis-piercing",
      featured: false,
      image: "assets/balis-piercing/bali-gold-ear-hoop-piercing-look.jpg",
      tag: { en: "🔥 Piercing Done", hi: "🔥 पियर्सिंग उपलब्ध", mr: "🔥 पियर्सिंग उपलब्ध" },
      title: {
        en: "Classic Gold Finish Ear Hoop & Clean Ear Piercing",
        hi: "क्लासिक गोल्ड फिनिश बाली व साफ ईयर पियर्सिंग",
        mr: "क्लासिक गोल्ड फिनिश बाळी व सुरक्षित पियर्सिंग",
      },
    },
    {
      id: "bali-zirconia",
      category: "balis-piercing",
      featured: false,
      image: "assets/balis-piercing/bali-black-zirconia-studs-display.jpg",
      tag: { en: "✨ Zirconia", hi: "✨ ज़िरकोनिया", mr: "✨ झिर्कोनिया" },
      title: {
        en: "Square & Round Zirconia Diamond Studs Showcase",
        hi: "स्क्वायर और राउंड ज़िरकोनिया डायमंड स्टड्स",
        mr: "स्क्वेअर व राऊंड झिर्कोनिया डायमंड स्टड्स",
      },
    },

    // --- PERFUMES, GIFTS & RIDING ---
    {
      id: "perfume-rack",
      category: "perfumes-gifts",
      featured: true,
      image: "assets/perfumes-gifts/perfume-pocket-luxury-fragrance-rack.jpg",
      tag: { en: "🌬️ Long Lasting", hi: "🌬️ लॉन्ग लास्टिंग", mr: "🌬️ लॉंग लास्टिंग" },
      title: {
        en: "Bella Vita, Denver, Fogg & Patel Pocket Perfumes",
        hi: "बेला विटा, डेनवर, फॉग और पटेल परफ्यूम्स",
        mr: "बेला विटा, डेनवर, फॉग व पटेल परफ्यूम्स",
      },
    },
    {
      id: "gift-rose",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/gift-romantic-red-rose-keepsake.jpg",
      tag: { en: "🌹 Best Gift", hi: "🌹 बेस्ट गिफ्ट", mr: "🌹 बेस्ट गिफ्ट" },
      title: {
        en: "Red Rose & Heart Crystal Couple Gift Boxes",
        hi: "रेड रोज़ और हार्ट क्रिस्टल स्पेशल गिफ्ट बॉक्स",
        mr: "रेड रोझ व हार्ट क्रिस्टल स्पेशल गिफ्ट बॉक्स",
      },
    },
    {
      id: "wallets-box",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/wallets-branded-gift-box-set.jpg",
      tag: { en: "💼 Gift Ready", hi: "💼 गिफ्ट पैक", mr: "💼 गिफ्ट पॅक" },
      title: {
        en: "Signature Boxed Leather Men's Wallets Collection",
        hi: "प्रीमियम बॉक्स लेदर जेंट्स वॉलेट्स कलेक्शन",
        mr: "प्रीमियम बॉक्स लेदर जेंट्स वॉलेट्स कलेक्शन",
      },
    },
    {
      id: "belts-row",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/belts-designer-buckle-leather-row.jpg",
      tag: { en: "🔥 Strong Buckles", hi: "🔥 दमदार बकल", mr: "🔥 दमदार बकल" },
      title: {
        en: "Designer Buckle, Braided & Classic Leather Belts",
        hi: "डिज़ाइनर बकल और क्लासिक लेदर बेल्ट्स",
        mr: "डिझायनर बकल व क्लासिक लेदर बेल्ट्स",
      },
    },
    {
      id: "earbuds-nirvana",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/earbuds-wireless-nirvana-bass.jpg",
      tag: { en: "🎵 Heavy Bass", hi: "🎵 हैवी बास", mr: "🎵 हेवी बास" },
      title: {
        en: "boAt Nirvana ANC & Wireless Bass Earbuds",
        hi: "boAt निर्वाणा ANC और वायरलेस ईयरबड्स",
        mr: "boAt निर्वाणा ANC आणि वायरलेस इअरबड्स",
      },
    },
    {
      id: "biker-gloves",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/biker-monster-gloves-riding-gear.jpg",
      tag: { en: "🏍️ Biker Gear", hi: "🏍️ बाइकर्स के लिए", mr: "🏍️ बायकर गिअर" },
      title: {
        en: "Monster Neon Protection Biker Riding Gloves",
        hi: "मॉन्स्टर नियॉन प्रोटेक्शन बाइकर राइडिंग ग्लव्स",
        mr: "मॉन्स्टर निऑन प्रोटेक्शन बायकर रायडिंग ग्लोव्हज",
      },
    },
    {
      id: "keychain-re",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/keychain-royal-enfield-rider-strap.jpg",
      tag: { en: "🔑 Bullet Fan", hi: "🔑 बुलेट स्पेशल", mr: "🔑 बुलेट स्पेशल" },
      title: {
        en: "Royal Enfield & Metal Rider Keychains",
        hi: "रॉयल एनफील्ड और मेटल राइडर कीचेन",
        mr: "रॉयल एनफील्ड आणि मेटल रायडर कीचेन",
      },
    },
    {
      id: "chain-evil-eye",
      category: "chains-rings",
      featured: false,
      image: "assets/chains-rings/chain-evil-eye-black-cord-pendant.jpg",
      tag: { en: "🧿 Protection", hi: "🧿 ईविल आई", mr: "🧿 ईव्हिल आय" },
      title: {
        en: "Evil Eye Nazar Battu Black Cord Pendant",
        hi: "ईविल आई नज़र बट्टू ब्लैक कॉर्ड पेंडेंट",
        mr: "ईव्हिल आय नजर बट्टू ब्लॅक कॉर्ड पेंडंट",
      },
    },
    {
      id: "wallet-motrix",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/wallet-motrix-original-leather.jpg",
      tag: { en: "💼 Pure Leather", hi: "💼 असली लेदर", mr: "💼 ओरिजिनल लेदर" },
      title: {
        en: "Motrix Original Genuine Leather Men's Wallets",
        hi: "मोट्रिक्स ओरिजिनल जेनुइन लेदर जेंट्स वॉलेट",
        mr: "मोट्रिक्स ओरिजिनल जेन्युईन लेदर वॉलेट",
      },
    },
    {
      id: "bandana-paisley",
      category: "perfumes-gifts",
      featured: false,
      image: "assets/perfumes-gifts/bandana-paisley-street-rumal.jpg",
      tag: { en: "🧣 Street Swag", hi: "🧣 बाइकर रूमाल", mr: "🧣 स्टाईल रुमाल" },
      title: {
        en: "Paisley & Star Print Biker Bandanas / Rumal",
        hi: "पैसली और स्टार प्रिंट बाइकर बंडाना व रूमाल",
        mr: "पेसली व स्टार प्रिंट बायकर बंदाना आणि रुमाल",
      },
    },
  ],
};
