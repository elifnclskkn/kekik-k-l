# Kekik & Kül: Restaurant Website & Brand Case Study

*By Elif Nazlı Çalışkan, Management Information Systems, Kadir Has University*

> A bilingual (TR/EN) website for a **fictional** restaurant in Karaköy, Istanbul that cooks Anatolian food over oak embers. I built it to show how marketing strategy turns into a working digital product.

**Live site:** https://elifnclskkn.github.io/kekik-k-l/
**English version:** https://elifnclskkn.github.io/kekik-k-l/?lang=en

<!-- TODO (Elif): after publishing, add a desktop and a mobile screenshot here -->

---

## 1. The brief

Many restaurant websites look nice but fail to **convert**: the menu is a PDF, booking means a phone call, and the owner has no idea which Instagram post brought a guest in. I designed this site so that every section has a business job:

| Business goal | How the site supports it |
|---|---|
| Fill tables on weekday evenings | Booking is one tap away from every section (and a sticky button on mobile) |
| Grow Sunday lunch, usually the slowest service | A dedicated "Sunday table" section whose button pre-fills the form |
| Reach tourists | A full English version, with a `?lang=en` link for English-language ads |
| Build an owned audience | A newsletter signup: "Hear when the menu changes" |
| Measure what works | Event tracking and UTM attribution, ready for GA4 |

## 2. Brand & design decisions

**Positioning:** a serious kitchen with a neighbourhood feel. The brand story lives in a few concrete details (an old print shop, a fire lit at 4 a.m., named producers), not in slogans.

**Design idea: a printed menu and a food magazine.** My first version used gradients, icons, cards and badges, and it looked like every template. For the final version I studied how high-end restaurants present themselves and went the other way:

- **Photography carries the colour.** The interface is almost black and stone white (`#151311`, `#F1EDE6`), so the food and the fire stand out.
- **Editorial typography.** *Bodoni Moda*, a high-contrast serif seen on menus and in magazines, for headings, and *Schibsted Grotesk*, a quiet newspaper sans, for body text. Both support Turkish characters.
- **Asymmetric grid.** The intro text and photo are deliberately offset, and the photo strip uses three different sizes, as a magazine spread would.
- **Restraint.** No shadows, rounded corners, emojis or countdown timers. Square buttons, thin rules and plenty of white space.
- **Human microcopy.** "Bilmemiz gereken bir şey var mı?" instead of "Not (isteğe bağlı)"; error messages that sound like a person talking.

## 3. Target audience

| Persona | Who | What they need from the site |
|---|---|---|
| **Selin, 29**, Istanbul professional | Plans dinners on her phone, finds places on Instagram | Atmosphere at a glance, fast mobile booking, "is it open now?" |
| **Sarah, 38**, visiting from London | Searches "best restaurant Karaköy" in English | An English menu with prices, a clear location, a way to book |
| **The Kaya family** | Weekend lunches for 6–10 people | A group offer (the Sunday table), a place to note allergies or a high chair |

## 4. Conversion design

- **One primary action.** "Book a table" appears in the header, the hero, the Sunday section and the sticky mobile bar.
- **Low friction.** Only three required fields, inline error messages and a clear cancellation policy.
- **Familiar confirmation.** After submitting, the guest can confirm on WhatsApp with a pre-written message, which is how many Turkish restaurants already work.
- **Pre-filled Sunday booking.** "Book for Sunday" sets next Sunday at 13:00 automatically.

## 5. SEO & discoverability

- Semantic HTML (`header`, `nav`, `main`, `section`, `figure`, `footer`) and a single `h1`
- A keyword-led `<title>` and meta description (Karaköy, odun ateşi, Anadolu mutfağı)
- **Schema.org `Restaurant` structured data** (cuisine, hours, price range, reservations) for Google rich results
- **Open Graph** tags, so a link shared on WhatsApp or LinkedIn shows a photo card
- Turkish is the default language in the HTML, so search engines index the local market first
- `robots.txt`, `sitemap.xml` and a canonical URL
- Responsive images (`srcset`) and lazy loading below the fold

## 6. Analytics-ready tracking

Key actions are pushed to `window.dataLayer`, which **Google Tag Manager** and **GA4** read:

| Event | Fired when | Why it matters |
|---|---|---|
| `cta_click` (+ `label`) | Any booking button is clicked | Shows which placement drives bookings |
| `reservation_start` | The visitor starts filling the form | Middle of the funnel |
| `reservation_submit` | A request is sent | **The main conversion** (party size, time, UTM source) |
| `reservation_error` | Validation fails | Shows friction in the form |
| `whatsapp_click`, `phone_click`, `directions_click` | Offline-intent actions | Real-world visit intent |
| `newsletter_signup`, `language_switch` | Engagement | Audience interest and language mix |

**UTM attribution:** a visitor arriving from `?utm_source=instagram&utm_campaign=sunday_table` keeps that source for the session, and it is attached to the booking event. That answers the question every marketer gets asked: *"Which campaign actually brought customers?"*

**Privacy:** names and phone numbers are **never** sent to analytics (in line with KVKK/GDPR principles).

## 7. Accessibility & responsive design

- Mobile-first, with breakpoints at 1000px and 760px and a full-screen menu on phones
- A skip link, visible focus states, real `label`s and `aria-live` messages
- Respects `prefers-reduced-motion`

## 8. Tech stack & structure

Plain **HTML, CSS and JavaScript**, with no frameworks or build step, hosted free on **GitHub Pages**.

```
kekik-k-l/
├── index.html        # structure, SEO meta, structured data
├── css/style.css     # design tokens (colours, fonts), layout, responsive rules
├── js/i18n.js        # English translations
├── js/main.js        # language switch, navigation, form, tracking
├── assets/           # logo & favicon
└── robots.txt / sitemap.xml
```

**Language switch:** the Turkish text lives in the HTML. Each translatable element has a `data-i18n` key, and `main.js` swaps in the English text from `i18n.js`. The visitor's choice is remembered.

## 9. What I'd do next with a real client

- Connect the form to a real booking system (e.g. Formspree, or OpenTable)
- A/B test the main call to action ("Masa ayırtın" vs "Yerinizi ayırtın")
- Replace the stock photos with a real shoot of the restaurant
- Build a GA4 funnel report and a Looker Studio dashboard for the owner
- Set up a Google Business Profile and gather real reviews

---

### Türkçe özet

Kekik & Kül, Karaköy'de meşe közünde Anadolu mutfağı sunan **kurgusal** bir restoran için tasarladığım iki dilli bir web sitesi. Amacım pazarlama stratejisini (marka konumlandırma, hedef kitle, kampanya, SEO ve dönüşüm ölçümü) çalışan bir dijital ürüne dönüştürmekti.

---

**Credits:** Photos from [Unsplash](https://unsplash.com) (Unsplash License) by Sebastian Alvarado Rojas, Juan Gomez, Vitaly Mazur, Joanie Simon, Anya Chernykh and Romain Gal.
*Kekik & Kül is a fictional brand created for portfolio purposes. The phone number, chef and address details are placeholders.*
