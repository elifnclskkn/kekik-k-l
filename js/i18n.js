/* =========================================================
   Translations
   Turkish is written directly in the HTML so search engines
   index it by default. English lives here and is swapped in
   by each element's data-i18n key.
   ========================================================= */

const I18N = {
  en: {
    skip: "Skip to content",
    navMenu: "Menu", navSunday: "Sunday", navVisit: "Visit", navBook: "Reservations",
    heroTitle: "Anatolian cooking<br><em>over oak embers</em>",
    heroSub: "Karaköy, Istanbul. Tuesday to Sunday.",
    ctaReserve: "Book a table",

    lede: "We're on the ground floor of an old print shop, on a back street in Karaköy. There's no gas in the kitchen. Everything cooks over oak embers from a fire we light at four in the morning.",
    intro1: "We rewrite the menu every week around whatever arrives. Thyme from Ayvalık, butter from Kars, flour from a mill in Çorum. Most dishes start from our grandmothers' recipes, but none of them end up quite the way they made them.",
    signature: "Kerem Aydın, chef and founder",
    cap1: "The kitchen stove dates from the 1950s.",

    menuTitle: "This week's menu",
    menuNote: "The menu changes every Tuesday.",
    gStart: "To start", gFire: "From the fire", gSweet: "Sweet",
    d1: "Ember-roasted aubergine", d1d: "strained yoghurt, pomegranate molasses, smoked butter",
    d2: "Sourdough pide", d2d: "village cheese, thyme oil, chilli flakes",
    d3: "Ash-baked beetroot", d3d: "goat cheese, hazelnut, grape molasses",
    d4: "Olives and bread", d4d: "Ayvalık olives, loaf baked this morning",
    d5: "Lamb shank", d5d: "twelve hours in the embers, bulgur, charred tomato",
    d6: "Adana", d6d: "hand-minced lamb, sumac onions, lavash",
    d7: "Ember-grilled sea bass", d7d: "samphire, lemon",
    d8: "Oven-baked mantı", d8d: "courgette, garlic yoghurt, smoked chilli butter (vegetarian)",
    d9: "Ember-roasted quince", d9d: "clotted cream, walnut",
    d10: "Künefe", d10d: "baked in the ashes, pistachio",
    menuFoot: "Prices are in Turkish lira. Please tell us about any allergies.",

    sunKicker: "Every Sunday, 12.00–16.00",
    sunTitle: "Sunday table",
    sunText: "On Sunday afternoons we push the tables together. Whatever the kitchen has cooked comes out to share, five plates in all. Bring a crowd and take your time.",
    sunPrice: "1,450 TL per person",
    sunCta: "Book for Sunday",

    resTitle: "Reservations",
    resText: "We open tables 30 days ahead. If you can't make it, let us know a day before so we can give your seat to someone on the waiting list.",
    resGroup: "For groups larger than eight, <a href=\"tel:+902120000000\" data-track=\"phone_click\">give us a call</a>.",
    fName: "Name", fPhone: "Phone", fDate: "Date", fTime: "Time", fGuests: "Guests",
    fNote: "Anything we should know?", fNotePh: "Allergies, birthday, high chair",
    eName: "Could you add your name?", ePhone: "This number looks incomplete.", eDate: "Please pick today or later.",
    fSubmit: "Send request",
    fHint: "Demo form. No real booking is made.",
    okTitle: "Thank you.", okWhatsapp: "Confirm on WhatsApp",

    fAddrT: "Address", fAddr: "Kemankeş Mah., Karaköy<br>Beyoğlu, Istanbul", fDir: "Directions",
    fHoursT: "Hours", fHours: "Tuesday–Saturday 18.00–24.00<br>Sunday 12.00–22.00<br>Closed Mondays",
    fContactT: "Contact",
    nlLabel: "Hear when the menu changes", nlBtn: "Sign up",
    footNote: "Kekik &amp; Kül is a fictional brand. A portfolio project by Elif Nazlı Çalışkan.",
    credits: "Photos: Unsplash"
  }
};

/* Strings created from JavaScript, in both languages */
const MSG = {
  tr: {
    openNow: "Şu an açık", closedNow: "Şu an kapalı",
    summary: (d) => `${d.name}, ${d.date} saat ${d.time} için ${d.guests} kişilik talebinizi aldık. Kısa süre içinde sizi arayacağız.`,
    wa: (d) => `Merhaba, ${d.date} saat ${d.time} için ${d.guests} kişilik masa rica ediyorum. İsim: ${d.name}`,
    nlOk: "Teşekkürler, listeye eklendiniz.", nlErr: "E-posta adresini kontrol eder misiniz?",
    langBtn: "EN", langAria: "Switch to English", menuOpen: "Menüyü aç", menuClose: "Menüyü kapat"
  },
  en: {
    openNow: "Open now", closedNow: "Closed now",
    summary: (d) => `${d.name}, we've received your request for ${d.guests} on ${d.date} at ${d.time}. We'll call you shortly.`,
    wa: (d) => `Hello, I'd like a table for ${d.guests} on ${d.date} at ${d.time}. Name: ${d.name}`,
    nlOk: "Thank you, you're on the list.", nlErr: "Could you check that email address?",
    langBtn: "TR", langAria: "Türkçeye geç", menuOpen: "Open menu", menuClose: "Close menu"
  }
};
