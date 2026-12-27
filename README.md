# KIKWETE HEALTH CARE - Tovuti Rasmi / Official Website

Tovuti hii ni ya **Kikwete Health Care**, biashara ya elimu ya afya, uelewa wa lishe na
taarifa za virutubisho lishe, iliyo Mwanza, Tanzania. Tovuti ni ya lugha mbili:
**Kiswahili (msingi) na Kiingereza**, imejengwa kwa HTML, CSS na JavaScript pekee, hivyo
inafanya kazi bila malipo yoyote, bila huduma za nje na bila seva.

This is the official website of **Kikwete Health Care**, a health education, nutrition
awareness and nutritional supplement information business in Mwanza, Tanzania. The site
is bilingual (Kiswahili default, English second) and is built with plain HTML, CSS and
JavaScript, so it runs locally, offline, with no paid services or external APIs.

## Miundo ya faili / File structure

```
kikwete digital solution/
├── index.html        Nyumbani / Home
├── about.html        Kuhusu Sisi / About Us
├── products.html     Bidhaa za Afya / Health Products (katalogu ya OQATA)
├── education.html    Elimu ya Afya / Health Education (maktaba ya mada)
├── services.html     Huduma Zetu / Our Services
├── articles.html     Makala za Afya / Health Articles (orodha + utafutaji)
├── article.html      Ukurasa wa kusoma makala moja (unatumia ?id=...)
├── contact.html      Wasiliana Nasi / Contact Us
├── portfolio.html    Elekezo ya zamani kwenda products.html (usibrishe)
├── css/style.css     Mtindo wote: rangi, mipangilio, simu na kompyuta
├── js/data.js        Maudhui yote: bidhaa, maktaba ya elimu, makala (SW + EN)
├── js/lang.js        Mfumo wa lugha (Kiswahili / English)
├── js/main.js        Uchoraji wa maudhui, utafutaji, vitufe vya WhatsApp, fomu
└── README.md         Mwongozo huu
```

## Jinsi ya kuifungua / How to open

1. Fungua folda hii kwenye File Explorer.
2. Bonyeza mara mbili `index.html`; inafunguka kwenye kivinjari (browser).
3. Tumia menyu kusafiri kurasa zote. Hakuna seva au usakinishaji unaohitajika.

## Kubadilisha lugha / Language switching

- Kuna kitufe cha **KISWAHILI | ENGLISH** juu ya kila ukurasa.
- Lugha inachaguliwa inahifadhiwa kwenye kivinjari (localStorage), hivyo
  inabaki ile ile unapohama ukurasa hadi ukurasa.
- Maudhui ya bidhaa, elimu na makala yanabadilika wote pamoja.

## Maelezo ya lazima kuhusu maudhui / Important content notes

- Taarifa za afya ni elimu kwa jamii; hazichukui nafasi ya uchunguzi, ushauri
  au matibabu ya mtaalamu wa afya. Kila makala na footer zina tangazo hilo.
- Vitufe vya WhatsApp na vya bidhaa vinatumia namba rasmi:
  **+255 790 430 953** (wa.me/255790430953).
- Barua pepe rasmi: **kikweteboniphace4@gmail.com**; Mahali: **Mwanza, Tanzania**.
- Bidhaa za OQATA hazina bei, viini au vyeti vya uwongo kwenye tovuti; mteja
  aulize kupitia WhatsApp kupata taarifa kamili.
- Tumia neno "virutubisho lishe", si "dawa", kwa bidhaa za OQATA.

## Jinsi ya kuhariri / How to edit

### 1. Kubadilisha maandishi ya kurasa (static text)

Kila kipande cha maandishi kina sifa mbili: `data-sw="..."` na `data-en="..."`.
Badilisha maandishi yote mawili ili lugha zote mbili zibadilike pamoja.

```html
<h2 data-sw="Kusudi letu" data-en="Our mission">Kusudi letu</h2>
```

### 2. Kuongeza au kubadilisha bidhaa (js/data.js)

Bidhaa zote (OQATA) zimo kwenye orodha ya `KHC.products`. Kunakili kipande
kimoja kilichopo na kubadilisha `id`, `name`, `icon`, `desc` na `more`
(kwa Kiswahili `sw` na Kiingereza `en`). Usiandike bei, viini au madai ya kutibu.

### 3. Kuongeza mada mpya ya elimu (js/data.js)

Mada za afya zimegawanywa kwenye `KHC.eduCats`. Kila jamii (mfumo wa mwili)
ina `conds` (orodha ya magonjwa/mada). Ongeza kipande kama:

```js
{ sw: "Jina la Kiswahili", en: "English name" }
```

### 4. Kuandika makala mpya (js/data.js)

Makala zimo kwenye `KHC.articles`. Kila makala ina `id`, `cat` (id ya jamii
kwenye `KHC.eduCats`), `title`, `summary` na `paras` (paragrafu tisa, kwa
mpangilio wa vichwa vya `KHC.artHeadings`). Hakikisha `paras` ina sehemu tisa.

Kisha fungua `KHC.eduCats`, tafuta mada husika na ongeza `art: "id-ya-makala"`
ili mada hiyo ionekane kama kiungo kinachofungua makala.

### 5. Kubadilisha rangi au mtindo (css/style.css)

Rangi za msingi ziko juu ya faili chini ya `:root`:

```css
--g900: #07301f;  /* kijani kuzimu / dark green */
--g600: #128058;  /* kijani / green */
--g100: #e7f5ec;  /* kijani hafifu / light green */
--gold: #c9a227;  /* dhahabu / gold accent */
```

### 6. Kubadilisha namba ya WhatsApp au barua pepe

Namba ipo mahali pakuu pawili tu:

1. `js/data.js` - mistari ya `KHC.wa`, `KHC.phone` na `KHC.email` (vitufe vya
   bidhaa na makala vinaundwa na JavaScript).
2. HTML ya kila ukurasa - viungo vilivyoandikwa moja kwa moja
   (`https://wa.me/255790430953`, `tel:+255790430953`,
   `mailto:kikweteboniphace4@gmail.com`).

## Kuchapisha tovuti / Publishing (bure / free)

- **Netlify Drop**: fungua https://app.netlify.com/drop na buruta folda yote
  ya mradi kwenye ukurasa; unapata kiungo cha bure kwa sekunde.
- **GitHub Pages**: tengeneza akiba (repository) ya bure ya GitHub, pakia
  faili hizi, kisha washa Pages kwenye mipangilio ya akiba hiyo.

Kabla ya kuchapisha: hakikisha kila kiungo kinafanya kazi, hakuna namba za
zamani (mfano 255712345678) zilizobaki, na hakuna bei au madai ya kitabibu.

## Uchunguzi / Checklist kabla ya kuchapisha

- [ ] Fungua kila ukurasa: index, about, products, education, services, articles, article (?id=hypertension), contact.
- [ ] Bonyeza KISWAHILI na ENGLISH kwenye kila ukurasa; hakikisha maandishi yanabadilika.
- [ ] Sakinisha lugha, hamia ukurasa mwingine; lugha inapaswa kubaki.
- [ ] Bonyeza kitufe cha WhatsApp (kona ya chini) kwenye kila ukurasa.
- [ ] Bonyeza kitufe cha "Ulizia kwa WhatsApp" kwenye bidhaa mbili tofauti; ujumbe unataja jina la bidhaa.
- [ ] Tafuta kwenye ukurasa wa bidhaa (mfano "Omega") na wa makala (mfano "malaria").
- [ ] Funguka makala moja; hakikisha sehemu tisa na tangazo la uwajibikaji vipo.
- [ ] Pakua ukurasa kwa simu (au finye dirisha la kivinjari) na uhakiki menyu ya simu.
