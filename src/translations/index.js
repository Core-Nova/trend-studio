/** Replaces "{name}" placeholders in a translated string: fill('{n} services', { n: 8 }). */
export const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))

export const translations = {
  nav: {
    home: { en: 'Home', bg: 'Начало' },
    gallery: { en: 'Gallery', bg: 'Галерия' },
    about: { en: 'About', bg: 'За нас' },
    services: { en: 'Services', bg: 'Услуги' },
    reviews: { en: 'Reviews', bg: 'Отзиви' },
    contact: { en: 'Contact', bg: 'Контакти' }
  },

  hero: {
    subtitle: { en: 'Hair Boutique Studio', bg: 'Бутиково фризьорско студио' },
    tagline: { en: 'Where elegance meets artistry', bg: 'Където елегантността среща изкуството' },
    bookBtn: { en: 'Book Appointment', bg: 'Запази час' }
  },

  gallery: {
    sectionTag: { en: 'Our Work', bg: 'Нашата работа' },
    title: { en: 'Gallery', bg: 'Галерия' },
    followText: { en: 'Follow us for more inspiration', bg: 'Последвайте ни за още вдъхновение' },
    seeAllBtn: { en: 'View Full Gallery', bg: 'Вижте цялата галерия' },
    storiesLabel: { en: 'Gallery', bg: 'Галерия' },
    viewer: { en: 'Image viewer', bg: 'Преглед на снимки' },
    lightbox: { en: 'Image lightbox', bg: 'Увеличена снимка' },
    close: { en: 'Close', bg: 'Затвори' },
    prevImage: { en: 'Previous image', bg: 'Предишна снимка' },
    nextImage: { en: 'Next image', bg: 'Следваща снимка' },
    prevImages: { en: 'Previous images', bg: 'Предишни снимки' },
    nextImages: { en: 'Next images', bg: 'Следващи снимки' },
    goTo: { en: 'Go to image {n}', bg: 'Към снимка {n}' },
    followAria: { en: 'Follow {handle} on Instagram', bg: 'Последвайте {handle} в Instagram' }
  },

  instagram: {
    intro: {
      en: 'Our latest work, straight from our Instagram',
      bg: 'Най-новото от нашата работа — направо от нашия Instagram'
    },
    followBtn: { en: 'Follow on Instagram', bg: 'Последвайте ни в Instagram' },
    viewPost: { en: 'View on Instagram', bg: 'Вижте в Instagram' },
    openPost: { en: 'Open on Instagram', bg: 'Отворете в Instagram' },
    seeAll: { en: 'See all posts on Instagram', bg: 'Всички публикации в Instagram' },
    reel: { en: 'reel', bg: 'видео' },
    carousel: { en: 'carousel', bg: 'галерия' }
  },

  studio: {
    sectionTag: { en: 'Inside the studio', bg: 'Вътре в студиото' },
    title: { en: 'Our Studio', bg: 'Нашето студио' },
    intro: {
      en: 'A calm, elegant space in the heart of Sofia, at 8 Tsar Kaloyan St.',
      bg: 'Спокойно и елегантно пространство в сърцето на София, на ул. „Цар Калоян“ 8.'
    }
  },

  about: {
    sectionTag: { en: 'Welcome to', bg: 'Добре дошли в' },
    paragraph1: {
      en: 'Step into a world of baroque elegance and modern sophistication. At TREND Hair Boutique Studio, we believe that every client deserves a royal treatment. Our studio combines timeless beauty traditions with contemporary techniques to create looks that are uniquely yours.',
      bg: 'Стъпете в свят на барокова елегантност и модерна изтънченост. В TREND Hair Boutique Studio вярваме, че всеки клиент заслужава кралско отношение. Нашето студио съчетава вечни традиции в красотата със съвременни техники, за да създаде визия, която е уникално ваша.'
    },
    paragraph2: {
      en: 'We work exclusively with world-renowned professional brands — REDKEN, K18 Molecular Repair, ALTERNA Caviar, and KYDRA by Phyto — because your hair deserves nothing less. Our expert stylists bring years of experience and passion to ensure you leave feeling confident and beautiful.',
      bg: 'Работим изключително със световноизвестни професионални марки — REDKEN, K18 Molecular Repair, ALTERNA Caviar и KYDRA by Phyto — защото косата ви заслужава само най-доброто. Нашите експерт стилисти носят години опит и страст, за да се уверим, че си тръгвате уверени и красиви.'
    },
    feature1: { en: 'Expert Stylists', bg: 'Експерт стилисти' },
    feature2: { en: 'Premium Products', bg: 'Първокласни продукти' },
    feature3: { en: 'Luxurious Atmosphere', bg: 'Луксозна атмосфера' },
    productsTitle: { en: 'The Brands We Trust', bg: 'Марките, на които вярваме' },
    products: [
      {
        name: 'REDKEN',
        desc: {
          en: 'The #1 professional brand in the US, pioneering pH-balanced science since 1960. Redken\'s salon-exclusive formulas keep color vibrant and hair resilient between visits.',
          bg: 'Марка №1 сред професионалните брандове в САЩ, пионер в pH-балансираната наука от 1960 г. Салонните формули на Redken запазват цвета ярък и косата здрава между посещенията.'
        }
      },
      {
        name: 'K18',
        desc: {
          en: 'A biotech breakthrough — the patented K18Peptide™ reconnects broken keratin chains in just 4 minutes, reversing damage from bleach, color, and heat at a molecular level.',
          bg: 'Биотехнологичен пробив — патентованият K18Peptide™ възстановява разкъсаните кератинови вериги само за 4 минути, обръщайки щетите от обезцветяване, боядисване и топлина на молекулярно ниво.'
        }
      },
      {
        name: 'ALTERNA',
        desc: {
          en: 'Luxury clean haircare since 1997. Alterna\'s Caviar Anti-Aging line harnesses omega-3-rich caviar extract to restore shine, elasticity, and youthful vibrancy — all without sulfates or parabens.',
          bg: 'Луксозна чиста грижа за косата от 1997 г. Линията Caviar Anti-Aging на Alterna използва богат на омега-3 хайверен екстракт за възстановяване на блясъка, еластичността и младежката жизненост — без сулфати и парабени.'
        }
      },
      {
        name: 'KYDRA',
        desc: {
          en: 'Crafted in France by Phyto, Kydra\'s formulas are 80 % natural-origin — delivering rich, long-lasting salon color with minimal ammonia and maximum respect for the hair fiber.',
          bg: 'Създадена във Франция от Phyto, формулите на Kydra са 80 % от натурален произход — осигуряващи богат и дълготраен салонен цвят с минимален амоняк и максимално уважение към влакното на косата.'
        }
      }
    ],
    seeAllBtn: { en: 'Learn More About Us', bg: 'Научете повече за нас' }
  },

  services: {
    sectionTag: { en: 'What We Offer', bg: 'Какво предлагаме' },
    title: { en: 'Our Services', bg: 'Нашите услуги' },
    // "{n}" is replaced with the number (fill() in src/translations).
    count: { en: '{n} services', bg: '{n} услуги' },
    countOne: { en: '1 service', bg: '1 услуга' },
    more: { en: '+ more', bg: '+ още' },
    descriptions: [
      {
        en: 'Precision cuts, blow drying, flat iron and curling iron styling, and formal hairstyles tailored to your personal style.',
        bg: 'Прецизни подстригвания, сешоар, стилизиране с преса и маша, и официални прически, съобразени с вашия стил.'
      },
      {
        en: 'Premium coloring, highlights, balayage, and bonding care with top-class products.',
        bg: 'Премиум боядисване, кичури, балеаж и бондинг грижа с първокласни продукти.'
      },
      {
        en: 'Revitalizing treatments with ALTERNA, REDKEN, and exclusive formulas to restore and strengthen.',
        bg: 'Ревитализиращи терапии с ALTERNA, REDKEN и ексклузивни формули за възстановяване и укрепване.'
      }
    ],
    seeAllBtn: { en: 'See All Services & Prices', bg: 'Вижте всички услуги и цени' },
    consultCta: {
      title: { en: 'Not sure which service?', bg: 'Не сте сигурни коя услуга?' },
      body: {
        en: 'Message us on Viber with a photo of your hair — Tedi will recommend the right service for you. Free, no booking required.',
        bg: 'Пишете ни във Viber със снимка на косата си — Теди ще ви препоръча правилната услуга. Безплатно, без запазен час.'
      },
      ctaText: { en: 'Chat on Viber for a consultation', bg: 'Пишете във Viber за консултация' },
      handle: { en: '+359 888 599 590', bg: '+359 888 599 590' }
    }
  },

  reviews: {
    sectionTag: { en: 'Client Testimonials', bg: 'Отзиви от клиенти' },
    title: { en: 'What Our Clients Say', bg: 'Какво казват нашите клиенти' },
    googleBtn: { en: 'See All Google Reviews', bg: 'Вижте всички Google отзиви' },
    badge: { en: 'Reviews', bg: 'отзива' },
    prev: { en: 'Previous review', bg: 'Предишен отзив' },
    next: { en: 'Next review', bg: 'Следващ отзив' },
    goTo: { en: 'Go to review {n}', bg: 'Към отзив {n}' },
    note: {
      en: 'Reviews come from our Google Business Profile and are updated every week.',
      bg: 'Отзивите са от нашия профил в Google и се обновяват всяка седмица.'
    }
  },

  contact: {
    sectionTag: { en: 'Get in Touch', bg: 'Свържете се с нас' },
    title: { en: 'Contact Us', bg: 'Контакти' },
    address: { en: 'Address', bg: 'Адрес' },
    addressText: {
      en: '8 Tsar Kaloyan St.\n(former Central Korecom building, Mezzanine)\nSofia, Bulgaria',
      bg: 'ул. Цар Калоян 8\n(сградата на бившия централен Кореком, Мецанин)\nСофия, България'
    },
    phone: { en: 'Phone', bg: 'Телефон' },
    email: { en: 'Email', bg: 'Имейл' },
    hours: { en: 'Working Hours', bg: 'Работно време' },
    hoursText: {
      en: 'Mon, Wed, Fri: 09:00 - 19:30\nSat, Sun: 09:00 - 19:00\nTue, Thu: 10:00 - 19:00, by appointment only (book on our website or call)',
      bg: 'Пон, Сряда, Пет: 09:00 - 19:30\nСъб, Нед: 09:00 - 19:00\nВт, Чет: 10:00 - 19:00, само със запазен час (през сайта или по телефона)'
    },
    bookBtn: { en: 'Book via Studio24', bg: 'Резервирай в Studio24' },
    bookOnlineBtn: { en: 'Book Online', bg: 'Запазете час онлайн' },
    viber: { en: 'Chat on Viber', bg: 'Пишете ни във Viber' },
    callBtn: { en: 'Call Us', bg: 'Обадете се' },
    mapLink: { en: 'Open in Google Maps', bg: 'Отвори в Google Maps' },
    mapTitle: { en: 'Map: TREND Hair Boutique Studio, 8 Tsar Kaloyan St., Sofia', bg: 'Карта: TREND Бутиково фризьорско студио, ул. Цар Калоян 8, София' }
  },

  booking: {
    sectionTag: { en: 'Online Booking', bg: 'Онлайн резервация' },
    title: { en: 'Book an Appointment', bg: 'Запазете час' },
    stepServices: { en: 'Services', bg: 'Услуги' },
    stepTime: { en: 'Time', bg: 'Час' },
    stepDetails: { en: 'Details', bg: 'Данни' },
    servicesHint: {
      en: 'Choose one or more services — we\'ll find a slot long enough for everything.',
      bg: 'Изберете една или повече услуги — ще намерим достатъчно дълъг час за всичко.'
    },
    chooseOption: { en: 'Choose an option', bg: 'Изберете вариант' },
    total: { en: 'Total', bg: 'Общо' },
    hourShort: { en: 'h', bg: 'ч' },
    minShort: { en: 'min', bg: 'мин' },
    continueBtn: { en: 'Choose a Time', bg: 'Изберете час' },
    timeHint: { en: 'Pick a day and a starting time', bg: 'Изберете ден и начален час' },
    suggested: { en: 'Suggested time', bg: 'Предложен час' },
    today: { en: 'Today', bg: 'Днес' },
    tomorrow: { en: 'Tomorrow', bg: 'Утре' },
    loadingSlots: { en: 'Checking available times…', bg: 'Проверяваме свободните часове…' },
    redirecting: { en: 'Taking you to Studio24…', bg: 'Пренасочваме към Studio24…' },
    noSlots: {
      en: 'No free slots in the coming days. Call us and we\'ll find a time for you.',
      bg: 'Няма свободни часове в следващите дни. Обадете се и ще намерим час за вас.'
    },
    slotsError: {
      en: 'We couldn\'t load the available times. Please try again.',
      bg: 'Не успяхме да заредим свободните часове. Моля, опитайте отново.'
    },
    retryBtn: { en: 'Try Again', bg: 'Опитай отново' },
    detailsBtn: { en: 'Continue', bg: 'Продължи' },
    detailsHint: {
      en: 'The calendar invite will be sent to your email.',
      bg: 'Поканата за календара ще бъде изпратена на вашия имейл.'
    },
    nameLabel: { en: 'Your Name', bg: 'Вашето име' },
    emailLabel: { en: 'Email', bg: 'Имейл' },
    phoneLabel: { en: 'Phone', bg: 'Телефон' },
    namePlaceholder: { en: 'Maria Ivanova', bg: 'Мария Иванова' },
    emailPlaceholder: { en: 'you@example.com', bg: 'ime@primer.bg' },
    phonePlaceholder: { en: '0888 123 456', bg: '0888 123 456' },
    errName: { en: 'Please enter your name', bg: 'Моля, въведете името си' },
    errEmail: { en: 'Please enter a valid email address', bg: 'Моля, въведете валиден имейл адрес' },
    errPhone: { en: 'Please enter a valid phone number', bg: 'Моля, въведете валиден телефонен номер' },
    summaryTitle: { en: 'Your appointment', bg: 'Вашият час' },
    backBtn: { en: 'Back', bg: 'Назад' },
    confirmBtn: { en: 'Confirm Booking', bg: 'Потвърди часа' },
    submitting: { en: 'Booking…', bg: 'Запазване…' },
    successTitle: { en: 'Your appointment is booked!', bg: 'Часът е запазен!' },
    successInvite: { en: 'A calendar invite is on its way to', bg: 'Покана за календара пътува към' },
    successSpam: {
      en: 'If you don\'t see it in a few minutes, check your spam folder.',
      bg: 'Ако не я видите до няколко минути, проверете папка „Спам“.'
    },
    successHome: { en: 'Back to Home', bg: 'Към начало' },
    errorTitle: { en: 'The booking didn\'t go through', bg: 'Резервацията не бе успешна' },
    errSlotTaken: {
      en: 'That time was just taken — please pick another slot.',
      bg: 'Този час току-що беше зает — моля, изберете друг.'
    },
    errRateLimited: {
      en: 'Too many attempts from this email. Please try later or call us.',
      bg: 'Твърде много опити от този имейл. Опитайте по-късно или ни се обадете.'
    },
    errBusy: {
      en: 'Several people are booking right now. Please tap “Confirm Booking” again in a moment.',
      bg: 'В момента се правят няколко резервации. Моля, натиснете „Потвърди часа“ отново след малко.'
    },
    errNetwork: {
      en: 'We couldn\'t reach the booking system. Check your connection and tap “Confirm Booking” again — you won\'t be booked twice.',
      bg: 'Не успяхме да се свържем със системата за резервации. Проверете връзката си и натиснете „Потвърди часа“ отново — няма да бъдете записани два пъти.'
    },
    errGeneric: {
      en: 'Something went wrong. Please try again, or book by phone.',
      bg: 'Нещо се обърка. Опитайте отново или запазете час по телефона.'
    },
    pickAnotherBtn: { en: 'Pick Another Time', bg: 'Изберете друг час' },
    callBtn: { en: 'Call 0888 599 590', bg: 'Обадете се: 0888 599 590' },
    orStudio24: { en: 'or book via Studio24', bg: 'или резервирайте през Studio24' },
    unavailableTitle: {
      en: 'Online booking is not available right now',
      bg: 'Онлайн резервациите не са достъпни в момента'
    },
    unavailableBody: {
      en: 'Call us or book via Studio24 — we\'ll be happy to find you a time.',
      bg: 'Обадете се или резервирайте през Studio24 — с радост ще ви намерим час.'
    }
  },

  footer: {
    subtitle: { en: 'Hair Boutique Studio', bg: 'Бутиково фризьорско студио' },
    copyright: { en: 'All rights reserved.', bg: 'Всички права запазени.' }
  },

  seo: {
    // A plain factual summary — the static home body, the HairSalon JSON-LD
    // description and llms.txt all read it. AI answers lift sentences like
    // these verbatim, so keep it to facts: who, where, what, which brands.
    summary: {
      en: 'TREND Hair Boutique Studio ("TREND by Tedi") is a boutique hair salon in central Sofia, Bulgaria, at 8 Tsar Kaloyan St., 2 minutes from Serdika metro. It offers women\'s haircuts, blow dries, formal and bridal styling, premium coloring and balayage with KYDRA by Phyto, and hair treatments with REDKEN, ALTERNA Caviar and K18, with prices in euros listed on the website.',
      bg: 'TREND Бутиково фризьорско студио („TREND by Tedi“) е бутиков фризьорски салон в центъра на София, на ул. Цар Калоян 8, на 2 минути от метростанция Сердика. Предлага дамско подстригване, сешоар, официални и сватбени прически, премиум боядисване и балеаж с KYDRA by Phyto и терапии за коса с REDKEN, ALTERNA Caviar и K18, с цени в евро, публикувани на сайта.'
    },
    title: {
      en: 'TREND Hair Boutique Studio Sofia | Best Hairdresser & Hair Salon Near You',
      bg: 'TREND Бутиково фризьорско студио София | Най-добър фризьор и салон близо до вас'
    },
    description: {
      en: 'TREND Hair Boutique Studio — luxury hair salon at Tsar Kaloyan 8, central Sofia. Professional haircuts, balayage, hair coloring with KYDRA, REDKEN & ALTERNA treatments, eyelash extensions. Book your appointment online today.',
      bg: 'TREND Бутиково фризьорско студио — луксозен фризьорски салон на ул. Цар Калоян 8, център София. Професионално подстригване, балеаж, боядисване с KYDRA, терапии с REDKEN и ALTERNA, удължаване на мигли. Запазете час онлайн.'
    },
    galleryTitle: {
      en: 'Hair Styling Gallery | Balayage, Coloring & Haircuts Sofia — TREND Studio',
      bg: 'Галерия фризьорство | Балеаж, боядисване и подстригване София — TREND Студио'
    },
    galleryDescription: {
      en: 'See our latest hair transformations — balayage, hair coloring, blow dry styling, and haircuts at TREND Hair Boutique Studio in Sofia. Real results from our expert stylists.',
      bg: 'Вижте последните ни трансформации — балеаж, боядисване, оформяне със сешоар и подстригване в TREND Бутиково фризьорско студио, София. Реални резултати от нашите стилисти.'
    },
    servicesTitle: {
      en: 'Hair Services & Prices | Haircuts, Coloring, Treatments — TREND Sofia',
      bg: 'Фризьорски услуги и цени | Подстригване, боядисване, терапии — TREND София'
    },
    servicesDescription: {
      en: 'Full price list — women\'s haircuts, blow dry, balayage, premium hair coloring with KYDRA, REDKEN & ALTERNA hair treatments, eyelash extensions. Best hair salon in central Sofia.',
      bg: 'Пълен ценоразпис — дамско подстригване, сешоар, балеаж, премиум боядисване с KYDRA, терапии с REDKEN и ALTERNA, удължаване на мигли. Най-добрият салон в центъра на София.'
    },
    aboutTitle: {
      en: 'About TREND | Luxury Hair Salon in Central Sofia, Bulgaria',
      bg: 'За TREND | Луксозен фризьорски салон в центъра на София'
    },
    aboutDescription: {
      en: 'TREND Hair Boutique Studio — expert stylists, premium brands (ALTERNA, REDKEN, KYDRA), baroque-inspired atmosphere. The best hairdresser experience in Sofia.',
      bg: 'TREND Бутиково фризьорско студио — експерт стилисти, премиум марки (ALTERNA, REDKEN, KYDRA), барокова атмосфера. Най-доброто фризьорско изживяване в София.'
    },
    contactTitle: {
      en: 'Contact & Book Appointment | TREND Hair Salon — Tsar Kaloyan 8, Sofia',
      bg: 'Контакти и запази час | TREND Фризьорски салон — Цар Калоян 8, София'
    },
    contactDescription: {
      en: 'Book your appointment at TREND Hair Boutique Studio — 8 Tsar Kaloyan St., central Sofia. Call, Viber, or book online. Open Mon–Sun.',
      bg: 'Запазете час в TREND Бутиково фризьорско студио — ул. Цар Калоян 8, центъра на София. Обадете се, пишете във Viber или резервирайте онлайн. Отворено Пон–Нед.'
    },
    bookingTitle: {
      en: 'Book an Appointment Online | TREND Hair Boutique Studio Sofia',
      bg: 'Запазете час онлайн | TREND Бутиково фризьорско студио София'
    },
    bookingDescription: {
      en: 'Pick your services, see live availability, and book your visit at TREND Hair Boutique Studio — 8 Tsar Kaloyan St., Sofia. Instant calendar invite to your email.',
      bg: 'Изберете услуги, вижте свободните часове в реално време и запазете посещение в TREND Бутиково фризьорско студио — ул. Цар Калоян 8, София. Незабавна покана в календара на имейла ви.'
    },
    notFoundTitle: {
      en: 'Page Not Found | TREND Hair Boutique Studio Sofia',
      bg: 'Страницата не е намерена | TREND Фризьорско студио София'
    },
    notFoundDescription: {
      en: 'The page you are looking for does not exist. Visit our homepage to explore TREND Hair Boutique Studio services.',
      bg: 'Страницата, която търсите, не съществува. Посетете началната ни страница за услугите на TREND Бутиково фризьорско студио.'
    }
  },

  notFound: {
    heading: { en: 'Page Not Found', bg: 'Страницата не е намерена' },
    message: { en: 'The page you are looking for does not exist.', bg: 'Страницата, която търсите, не съществува.' },
    backBtn: { en: 'Back to Home', bg: 'Към начало' }
  },

  // Rendered on /about (FAQ component) and, from the same items, as that
  // page's FAQPage JSON-LD and in llms.txt (scripts/structured-data.mjs).
  // Answers name the salon and the city on purpose: AI answers quote one
  // answer out of context. Every "N EUR" here must be a price in
  // services.json — src/__tests__/structuredData.test.js checks it.
  faq: {
    sectionTag: { en: 'FAQ', bg: 'Често задавани' },
    title: { en: 'Good to know', bg: 'Полезно да знаете' },
    items: [
      {
        q: { en: 'Where is TREND Hair Boutique Studio?', bg: 'Къде се намира TREND Бутиково фризьорско студио?' },
        a: {
          en: 'In central Sofia: 8 Tsar Kaloyan St., Mezzanine (the former Central Korecom building), 2 minutes on foot from Serdika metro station.',
          bg: 'В центъра на София: ул. Цар Калоян 8, мецанин (сградата на бившия централен Кореком), на 2 минути пеша от метростанция Сердика.'
        }
      },
      {
        q: { en: 'What services does TREND offer?', bg: 'Какви услуги предлага TREND?' },
        a: {
          en: 'Women\'s haircuts, blow dries, flat-iron and curling styling, formal and bridal hairstyles, premium coloring with KYDRA by Phyto, highlights, balayage, toning, bond repair and hair treatments with REDKEN, ALTERNA Caviar and K18, and eyelash extensions.',
          bg: 'Дамско подстригване, сешоар, стилизиране с преса и маша, официални и сватбени прически, премиум боядисване с KYDRA by Phyto, кичури, балеаж, тониране, бонд възстановяване и терапии с REDKEN, ALTERNA Caviar и K18, както и удължаване на мигли.'
        }
      },
      {
        q: { en: 'What products do you use?', bg: 'Какви продукти използвате?' },
        a: {
          en: 'Only salon-exclusive professional brands: REDKEN for daily care and styling, K18 Molecular Repair for deep keratin restoration, ALTERNA Caviar for luxury anti-aging treatments, and KYDRA by Phyto for gentle, long-lasting color.',
          bg: 'Само салонни професионални марки: REDKEN за ежедневна грижа и стилизиране, K18 Molecular Repair за дълбоко кератиново възстановяване, ALTERNA Caviar за луксозни anti-aging терапии и KYDRA by Phyto за нежно и дълготрайно боядисване.'
        }
      },
      {
        q: { en: 'How much is a haircut at TREND in Sofia?', bg: 'Колко струва подстригване в TREND София?' },
        a: {
          en: 'A women\'s haircut starts at 17.90 EUR, a blow dry at 16.87 EUR, a haircut with blow dry at 31.70 EUR, coloring at 23.01 EUR and hair treatments at 17.90 EUR. The exact price depends on hair length and the care you choose; the full price list is on the Services page.',
          bg: 'Дамското подстригване е от 17.90 EUR, сешоарът от 16.87 EUR, подстригване със сешоар от 31.70 EUR, боядисването от 23.01 EUR, а терапиите за коса от 17.90 EUR. Точната цена зависи от дължината на косата и избраната грижа; пълният ценоразпис е на страница Услуги.'
        }
      },
      {
        q: { en: 'Do you do balayage and highlights?', bg: 'Правите ли балеаж и кичури?' },
        a: {
          en: 'Yes. Balayage, highlights and contouring are done with KYDRA by Phyto color and can be finished with bond-repair care. Because the price depends on length and technique, it is set after a short consultation.',
          bg: 'Да. Балеаж, кичури и контуринг правим с боите KYDRA by Phyto и можем да ги завършим с бонд грижа. Цената зависи от дължината и техниката, затова се определя след кратка консултация.'
        }
      },
      {
        q: { en: 'What are the opening hours?', bg: 'Какво е работното време?' },
        a: {
          en: 'Monday, Wednesday and Friday 09:00–19:30; Saturday and Sunday 09:00–19:00. On Tuesday and Thursday (10:00–19:00) the studio works by appointment only — book through our website or call +359 888 599 590.',
          bg: 'Понеделник, сряда и петък 09:00–19:30; събота и неделя 09:00–19:00. Във вторник и четвъртък (10:00–19:00) студиото работи само със запазен час — през сайта ни или на +359 888 599 590.'
        }
      },
      {
        q: { en: 'Do you do bridal and special-occasion hair?', bg: 'Правите ли сватбени и официални прически?' },
        a: {
          en: 'Yes. Formal updos start at 46.02 EUR, and a trial hairstyle before the big day is 30.68 EUR.',
          bg: 'Да. Официалните прически са от 46.02 EUR, а пробна прическа преди големия ден е 30.68 EUR.'
        }
      },
      {
        q: { en: 'Can I get advice before booking?', bg: 'Мога ли да получа съвет, преди да запазя час?' },
        a: {
          en: 'Yes — message us on Viber with a photo of your hair and Tedi will recommend the right service. It is free and needs no appointment.',
          bg: 'Да — пишете ни във Viber със снимка на косата си и Теди ще ви препоръча правилната услуга. Безплатно е и не изисква запазен час.'
        }
      },
      {
        q: { en: 'Do you speak English?', bg: 'Говорите ли английски?' },
        a: {
          en: 'The studio works mainly in Bulgarian; English-speaking clients are welcome and we communicate with the help of translation software.',
          bg: 'Студиото работи основно на български; клиентите, говорещи английски, са добре дошли — общуваме с помощта на софтуер за превод.'
        }
      },
      {
        q: { en: 'How do I book an appointment?', bg: 'Как да запазя час?' },
        a: {
          en: 'Book online via Studio24, call +359 888 599 590, or message us on Viber. Tuesday and Thursday appointments are available through our website or by phone.',
          bg: 'Запазете час онлайн през Studio24, на +359 888 599 590 или във Viber. Часове във вторник и четвъртък се запазват през сайта ни или по телефона.'
        }
      }
    ]
  },

  // Screen-reader labels of the site chrome (navbar, footer, back-to-top).
  a11y: {
    skip: { en: 'Skip to content', bg: 'Към съдържанието' },
    home: { en: 'TREND Hair Boutique Studio — home', bg: 'TREND Бутиково фризьорско студио — начало' },
    menu: { en: 'Toggle menu', bg: 'Отвори или затвори менюто' },
    language: { en: 'Language', bg: 'Език' },
    instagram: { en: 'Follow @trendbytedi on Instagram', bg: 'Последвайте @trendbytedi в Instagram' },
    call: { en: 'Call TREND Studio', bg: 'Обадете се на TREND' },
    map: { en: 'Find us on Google Maps', bg: 'Намерете ни в Google Maps' },
    backToTop: { en: 'Back to top', bg: 'Към началото на страницата' }
  },

  mobile: {
    back: { en: 'Back', bg: 'Назад' },
    seeMore: { en: 'See More', bg: 'Вижте повече' },
    previewGallery: { en: 'Our latest work', bg: 'Последните ни творби' },
    previewServices: { en: 'Haircuts, coloring, treatments and more', bg: 'Подстригване, боядисване, терапии и други' },
    previewAbout: { en: 'Where elegance meets artistry', bg: 'Където елегантността среща изкуството' },
    previewContact: { en: 'Visit us or book an appointment', bg: 'Посетете ни или запазете час' }
  }
}
