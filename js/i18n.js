/* =================================================================
   I18N — English / Italian language switch.
   The page is written in English. This script swaps visible text,
   placeholders and aria-labels to Italian using the dictionary below
   (keys are the English text with whitespace collapsed), and keeps
   watching the DOM so text that main.js changes later is translated
   too. The choice is remembered in localStorage.
   ================================================================= */
(() => {
  'use strict';

  const IT = {
    // ---- Meta / nav / global
    'KSDWEB — Modern websites, custom software & smart in-store tools': 'KSDWEB — Siti web moderni, software su misura e strumenti smart per il negozio',
    'Fast, responsive websites, Shopify stores, custom software, SEO, NFC counter stands and Apple Wallet loyalty cards for local shops and newly opened stores.': 'Siti web veloci e responsive, negozi Shopify, software su misura, SEO, espositori NFC da banco e carte fedeltà Apple Wallet per negozi locali e attività appena aperte.',
    'Skip to content': 'Vai al contenuto',
    'KSDWEB home': 'Home di KSDWEB',
    'Primary': 'Principale',
    'Mobile': 'Mobile',
    'Footer': 'Piè di pagina',
    'Open menu': 'Apri il menu',
    'Close menu': 'Chiudi il menu',
    'Services': 'Servizi',
    'Starter Pack': 'Pacchetto Avvio',
    'Smart Add-Ons': 'Extra Smart',
    'Before & After': 'Prima e Dopo',
    'Pricing': 'Prezzi',
    'Contact': 'Contatti',
    'Get a Free Preview': 'Anteprima gratuita',

    // ---- Hero
    'Web · Software · In-store': 'Web · Software · In negozio',
    'Modern websites, custom software': 'Siti web moderni, software su misura',
    '& smart in-store tools.': 'e strumenti smart per il negozio.',
    "Whether you're upgrading an outdated shop website or opening a brand-new store, we build fast, responsive websites, custom software, NFC counter stands, and Apple Wallet loyalty cards that bring customers back.": 'Che tu voglia rinnovare il vecchio sito del tuo negozio o stia aprendo una nuova attività, realizziamo siti web veloci e responsive, software su misura, espositori NFC da banco e carte fedeltà Apple Wallet che fanno tornare i clienti.',
    'Explore Services': 'Scopri i servizi',
    'Get a Free Homepage Preview': 'Ricevi un’anteprima gratuita della homepage',
    'Preview of a modern storefront website and booking app': 'Anteprima di un sito vetrina moderno e di un’app di prenotazione',

    // ---- Hero device mockups
    'Menu': 'Menu',
    'Shop': 'Shop',
    'Visit': 'Vieni a trovarci',
    'Rewards': 'Premi',
    'Order ahead': 'Ordina in anticipo',
    'Open now · until 7pm': 'Aperto ora · fino alle 19',
    'Small-batch coffee, roasted down the street.': 'Caffè artigianale, tostato a due passi da qui.',
    'Order ahead, book a table, and earn a free drink every 10 visits with your Wallet card.': 'Ordina in anticipo, prenota un tavolo e ricevi una bevanda gratis ogni 10 visite con la tua carta Wallet.',
    'Book a table': 'Prenota un tavolo',
    '4.9 · 312 reviews': '4,9 · 312 recensioni',
    'House Espresso': 'Espresso della casa',
    'Add': 'Aggiungi',
    'Cold Brew 6-pack': 'Cold Brew (6 bottiglie)',
    'Gift Card': 'Carta regalo',
    'Mon': 'Lun',
    'Tue': 'Mar',
    'Wed': 'Mer',
    'Thu': 'Gio',
    'Fri': 'Ven',
    'Party size': 'Numero di persone',
    'Rewards card': 'Carta fedeltà',
    '7 of 10 stamps': '7 timbri su 10',
    'Confirm · Tue 10:30': 'Conferma · Mar 10:30',
    '98 performance': '98 prestazioni',
    'Core Web Vitals passed': 'Core Web Vitals superati',
    'New booking': 'Nuova prenotazione',
    'Tue 10:30 · table for 2': 'Mar 10:30 · tavolo per 2',

    // ---- Starter pack
    'Featured · For newly opened stores': 'In evidenza · Per le nuove attività',
    'New Store Starter Pack.': 'Pacchetto Avvio Nuovo Negozio.',
    'One bundle, one team. Everything a brand-new store needs to get online, get found on Google and start taking customers — in days, not months.': 'Un pacchetto, un unico team. Tutto ciò che serve a un nuovo negozio per andare online, farsi trovare su Google e iniziare ad accogliere clienti — in giorni, non mesi.',
    'Best for New Stores': 'Ideale per nuovi negozi',
    'Open your doors online & in-store — on day one.': 'Apri le porte online e in negozio — dal primo giorno.',
    'An all-in-one launch bundle that connects your website, bookings, loyalty and Google presence into a single, polished system.': 'Un pacchetto di lancio tutto-in-uno che collega sito web, prenotazioni, fidelizzazione e presenza su Google in un unico sistema curato.',
    'Custom Responsive Website or Shopify Store': 'Sito responsive su misura o negozio Shopify',
    'Mobile-first design, menus, products and payments': 'Design mobile-first, menu, prodotti e pagamenti',
    'Included': 'Incluso',
    'Booking / Loyalty Software': 'Software prenotazioni / fedeltà',
    'Appointments, reservations and repeat-visit rewards': 'Appuntamenti, prenotazioni e premi per chi ritorna',
    'Google Local SEO Setup': 'Configurazione SEO locale su Google',
    'Business Profile, Maps listing, local keywords & schema': 'Profilo dell’attività, scheda su Maps, parole chiave locali e schema',
    'Smart NFC Counter Stand': 'Espositore NFC smart da banco',
    'Tap-to-review, book, view menu or collect a stamp': 'Un tocco per recensire, prenotare, vedere il menu o raccogliere un timbro',
    'Optional': 'Opzionale',
    'Apple Wallet Loyalty Pass': 'Pass fedeltà Apple Wallet',
    'Branded digital stamp card with push offers': 'Tessera timbri digitale personalizzata con offerte push',
    'Launch my store': 'Lancia il mio negozio',
    "See what's included": 'Scopri cosa è incluso',
    'Typical launch timeline': 'Tempistiche tipiche di lancio',
    'Your launch week': 'La tua settimana di lancio',
    'Typical timeline': 'Tempistiche tipiche',
    'Day 1': 'Giorno 1',
    'Free concept preview': 'Anteprima gratuita del concept',
    'See your homepage before you commit.': 'Vedi la tua homepage prima di impegnarti.',
    'Day 2–4': 'Giorni 2–4',
    'Website & booking built': 'Sito e prenotazioni pronti',
    'Store, menu, products and booking go live.': 'Negozio, menu, prodotti e prenotazioni vanno online.',
    'Day 5': 'Giorno 5',
    'Google profile & SEO': 'Profilo Google e SEO',
    'Maps, reviews and local search configured.': 'Maps, recensioni e ricerca locale configurati.',
    'Launch': 'Lancio',
    'First customers tap in': 'I primi clienti fanno tap',
    'NFC stand on the counter, passes in wallets.': 'Espositore NFC sul banco, pass nei wallet.',
    'Days, not months.': 'Giorni, non mesi.',
    'Online and taking customers fast.': 'Online e operativo in fretta.',

    // ---- Services
    'Four core services.': 'Quattro servizi principali.',
    'One studio.': 'Un solo studio.',
    'From your first website to the custom software that runs your day — designed, built and cared for by the same team.': 'Dal tuo primo sito web al software su misura che gestisce la tua giornata — progettati, realizzati e curati dallo stesso team.',
    'Web development services': 'Servizi di sviluppo web',
    'Web Development': 'Sviluppo web',
    'Business & Brand': 'Aziende e brand',
    'Shopify': 'Shopify',
    'Custom Plugins': 'Plugin su misura',
    'Custom Web Apps': 'Web app su misura',
    'Business & Brand Websites': 'Siti per aziende e brand',
    'Modern, responsive company websites, landing pages, blogs, and portfolio websites tailored to your business goals.': 'Siti aziendali moderni e responsive, landing page, blog e portfolio pensati per gli obiettivi della tua attività.',
    'Mobile-first, lightning-fast pages': 'Pagine mobile-first e velocissime',
    'Click-to-call, maps & contact flows': 'Chiamata con un clic, mappe e moduli di contatto',
    'Easy-to-edit content & blog': 'Contenuti e blog facili da modificare',
    'Get in touch': 'Contattaci',
    'Shopify Websites': 'Siti Shopify',
    'Full e-commerce stores with product management, secure payments, shipping setup, and conversion-focused design.': 'Negozi e-commerce completi con gestione prodotti, pagamenti sicuri, configurazione delle spedizioni e un design pensato per vendere.',
    'Product catalog & inventory setup': 'Catalogo prodotti e gestione magazzino',
    'Secure checkout & express payments': 'Checkout sicuro e pagamenti rapidi',
    'Shipping, pickup & tax rules': 'Spedizioni, ritiro in negozio e regole fiscali',
    'Serum': 'Siero',
    'Cleanser': 'Detergente',
    'Gift set': 'Set regalo',
    'Cart · 2 items · $62': 'Carrello · 2 articoli · 62 €',
    'Checkout': 'Paga ora',
    'Custom Plugin Development': 'Sviluppo di plugin su misura',
    'Custom WordPress plugins and tailored features built for your specific business workflows.': 'Plugin WordPress personalizzati e funzionalità su misura, costruiti sui processi specifici della tua attività.',
    'Booking, quote & order widgets': 'Widget per prenotazioni, preventivi e ordini',
    'Integrations with your existing tools': 'Integrazioni con gli strumenti che già usi',
    'Clean, update-safe code': 'Codice pulito e sicuro negli aggiornamenti',
    'Studio Booking Plugin': 'Plugin prenotazioni dello studio',
    'Online booking widget': 'Widget di prenotazione online',
    'SMS reminders': 'Promemoria via SMS',
    'Deposit payments': 'Pagamento di acconti',
    'Save settings': 'Salva impostazioni',
    'Custom Website Development': 'Sviluppo di siti su misura',
    "Fully custom-coded web applications when standard WordPress or Shopify templates aren't enough.": 'Applicazioni web interamente programmate su misura, quando i template standard di WordPress o Shopify non bastano.',
    'Bespoke front-end & back-end': 'Front-end e back-end su misura',
    'Accounts, portals & dashboards': 'Account, portali e dashboard',
    'Scales as your business grows': 'Cresce insieme alla tua attività',
    'Deploy': 'Pubblica',
    'Custom Software Solutions': 'Soluzioni software su misura',
    'Bespoke business software engineered around your exact operational workflows.': 'Software gestionale su misura, progettato attorno ai tuoi processi operativi.',
    'Management systems': 'Sistemi gestionali',
    'Booking systems': 'Sistemi di prenotazione',
    'CRM platforms': 'Piattaforme CRM',
    'Customer portals': 'Portali clienti',
    'Analytics dashboards': 'Dashboard di analisi',
    'Loyalty systems': 'Sistemi fedeltà',
    'Custom business apps': 'App aziendali su misura',
    'Bookings': 'Prenotazioni',
    'Returning': 'Clienti di ritorno',
    'SEO (Search Engine Optimization)': 'SEO (ottimizzazione per i motori di ricerca)',
    'Complete visibility optimization for Google and search engines — covering': 'Ottimizzazione completa della visibilità su Google e sui motori di ricerca — con',
    'on-page SEO, technical SEO, keyword strategy, Core Web Vitals performance tuning, and content optimization': 'SEO on-page, SEO tecnica, strategia delle parole chiave, ottimizzazione dei Core Web Vitals e dei contenuti',
    'to drive organic traffic.': 'per aumentare il traffico organico.',
    'Oak & Ember — Best Coffee Near You': 'Oak & Ember — Il miglior caffè vicino a te',
    '★★★★★ 4.9 (312) · Open now · Order ahead online': '★★★★★ 4,9 (312) · Aperto ora · Ordina online',
    'Website Maintenance & Support': 'Manutenzione e assistenza del sito',
    'Peace-of-mind ongoing care —': 'Assistenza continua, in tutta tranquillità —',
    'regular updates, bug fixes, security checks, content updates, speed improvements, and dedicated technical support': 'aggiornamenti regolari, correzione di bug, controlli di sicurezza, aggiornamento dei contenuti, miglioramenti della velocità e supporto tecnico dedicato',
    'Example maintenance activity': 'Esempio di attività di manutenzione',
    'Core & plugins updated': 'Core e plugin aggiornati',
    'Today': 'Oggi',
    'Security scan passed': 'Controllo di sicurezza superato',
    'Holiday hours & menu updated': 'Orari festivi e menu aggiornati',
    'Yesterday': 'Ieri',
    'Speed score improved to 98': 'Punteggio di velocità salito a 98',
    'This week': 'Questa settimana',
    'Support request resolved': 'Richiesta di assistenza risolta',

    // ---- Add-ons
    'In-Store & Smart': 'In negozio e smart',
    'Loyalty Add-Ons.': 'Extra per la fidelizzazione.',
    'Physical-to-digital tools that plug into any website or software package — so the customer at your counter becomes the customer who comes back.': 'Strumenti che uniscono fisico e digitale e si collegano a qualsiasi sito o software — così il cliente al tuo banco diventa un cliente che ritorna.',
    'Preview what a tap opens': 'Guarda cosa si apre con un tocco',
    'Tap your phone': 'Avvicina il telefono',
    'Menu · Book · Review': 'Menu · Prenota · Recensisci',
    'Loyalty stamps': 'Timbri fedeltà',
    'Tuesday 14': 'Martedì 14',
    'Rate Oak & Ember': 'Valuta Oak & Ember',
    '★★★★★ on Google — 1 tap': '★★★★★ su Google — 1 tocco',
    'No app · No camera · Just tap': 'Niente app · Niente fotocamera · Basta un tocco',
    'Add-On 01': 'Extra 01',
    'A minimalist matte-black and frosted-acrylic stand for your counter. Customers simply tap their phone at checkout — no app or camera scanning required.': 'Un espositore minimal in nero opaco e acrilico satinato per il tuo banco. Al momento di pagare, i clienti avvicinano il telefono — senza app né scansioni con la fotocamera.',
    'Digital menu': 'Menu digitale',
    'Book next visit': 'Prenota la prossima visita',
    '5-star review': 'Recensione a 5 stelle',
    'Loyalty stamp': 'Timbro fedeltà',
    'Instantly open your digital menu, booking page or Google review form.': 'Apre all’istante il menu digitale, la pagina di prenotazione o il modulo di recensione Google.',
    'Claim a loyalty stamp in one tap — synced to your dashboard.': 'Un timbro fedeltà con un solo tocco — sincronizzato con la tua dashboard.',
    'Custom-branded with your logo; reprogram the link anytime.': 'Personalizzato con il tuo logo; puoi cambiare il link quando vuoi.',
    'Double stamps this Friday — show your pass at the counter.': 'Timbri doppi questo venerdì — mostra il tuo pass alla cassa.',
    'Oak & Ember — Menu': 'Oak & Ember — Menu',
    'Opened instantly. No app, no camera.': 'Aperto all’istante. Niente app, niente fotocamera.',
    'Book your next visit': 'Prenota la tua prossima visita',
    'Tue 14 · 10:30 is available': 'Mar 14 · disponibile alle 10:30',
    'Stamp collected': 'Timbro raccolto',
    '8 of 10 · free drink is close': '8 su 10 · la bevanda gratis è vicina',
    'Example Apple Wallet loyalty pass for Oak and Ember Coffee': 'Esempio di pass fedeltà Apple Wallet per Oak and Ember Coffee',
    'now': 'ora',
    'Points': 'Punti',
    'Member': 'Cliente',
    'Tier': 'Livello',
    'Gold': 'Oro',
    'Tap or scan at counter': 'Tocca o scansiona alla cassa',
    'Add-On 02': 'Extra 02',
    'Apple Wallet Loyalty Card': 'Carta fedeltà Apple Wallet',
    'Customers save your branded loyalty card directly inside': 'I clienti salvano la tua carta fedeltà personalizzata direttamente in',
    '(and Google Wallet) in one tap. It syncs with your custom loyalty dashboard to track visits, reward repeat customers and send lock-screen push notifications for special offers.': '(e in Google Wallet) con un solo tocco. Si sincronizza con la tua dashboard fedeltà per tenere traccia delle visite, premiare i clienti abituali e inviare notifiche push sulla schermata di blocco per le offerte speciali.',
    'Preview adding the pass to Apple Wallet': 'Anteprima: aggiungi il pass ad Apple Wallet',
    'Preview adding the pass to Google Wallet': 'Anteprima: aggiungi il pass a Google Wallet',
    'Add to': 'Aggiungi a',
    'Simulate a visit': 'Simula una visita',
    'Digital stamps & points update live — no lost paper cards.': 'Timbri e punti digitali aggiornati in tempo reale — niente più tessere di carta perse.',
    'Lock-screen push notifications for offers and rewards.': 'Notifiche push sulla schermata di blocco per offerte e premi.',
    'Works with your NFC stand for tap-to-collect stamps.': 'Funziona con il tuo espositore NFC per raccogliere i timbri con un tocco.',
    'Free drink unlocked!': 'Bevanda gratis sbloccata!',
    'Reward unlocked': 'Premio sbloccato',
    'Your free drink is waiting — show your pass at the counter.': 'La tua bevanda gratis ti aspetta — mostra il pass alla cassa.',
    'Oak & Ember: double stamps this Friday — see you soon.': 'Oak & Ember: timbri doppi questo venerdì — a presto.',

    // ---- Before & After
    'Drag to see the difference.': 'Trascina per vedere la differenza.',
    'From a cramped, non-mobile 2012 website to a sleek, mobile-first redesign with one-tap calling, menus, booking and Apple Wallet rewards.': 'Da un sito del 2012 affollato e non adatto ai cellulari a un restyling elegante e mobile-first, con chiamata in un tocco, menu, prenotazioni e premi su Apple Wallet.',
    'Before and after examples': 'Esempi prima e dopo',
    'Before and after comparison position': 'Posizione del confronto prima/dopo',
    'Outdated Local Shop': 'Negozio con sito datato',
    'New Store Launch': 'Apertura nuovo negozio',
    'Custom Booking & Loyalty': 'Prenotazioni e fedeltà su misura',
    'BEFORE · 2012': 'PRIMA · 2012',
    '*** GRAND RE-OPENING SALE!!! 10% OFF ALL CAKES *** CALL NOW *** WE ARE ON THE WEB ***': '*** GRANDE RIAPERTURA!!! 10% DI SCONTO SU TUTTE LE TORTE *** CHIAMA ORA *** SIAMO SUL WEB ***',
    "~ Tony's Bakery & Café ~": '~ Panetteria & Caffè da Tony ~',
    'Home': 'Home',
    'About Us': 'Chi siamo',
    'Our Menu (PDF 4MB)': 'Il nostro menu (PDF 4MB)',
    'Directions': 'Come raggiungerci',
    'Guestbook': 'Libro degli ospiti',
    'LINKS': 'LINK',
    'Sign our guestbook!': 'Firma il nostro libro degli ospiti!',
    'Photo gallery': 'Galleria foto',
    'Email us': 'Scrivici',
    'Our hours': 'I nostri orari',
    'Cool links!!': 'Link fighi!!',
    'Visitors:': 'Visitatori:',
    '[image not found]': '[immagine non trovata]',
    'Welcome to our website!!!': 'Benvenuti nel nostro sito!!!',
    "Tony's Bakery has been serving the community with fresh breads, cakes and pastries. Please download our menu (PDF) to see todays specials. For orders please call us during business hours. We do not take orders by email.": 'La panetteria di Tony serve la comunità con pane fresco, torte e pasticcini. Scarica il nostro menu (PDF) per vedere le specialità del giorno. Per gli ordini chiamaci in orario di apertura. Non accettiamo ordini via email.',
    'Phone: (555) 014-2290 Fax: (555) 014-2291': 'Tel: (555) 014-2290 Fax: (555) 014-2291',
    'TODAYS SPECIALS': 'SPECIALITÀ DEL GIORNO',
    'PRICE': 'PREZZO',
    'Rye bread (whole)': 'Pane di segale (intero)',
    'Cannoli (please call ahead)': 'Cannoli (chiamare prima)',
    'Birthday cakes - see PDF': 'Torte di compleanno - vedi PDF',
    'call': 'chiama',
    'Click here to download Adobe Reader': 'Clicca qui per scaricare Adobe Reader',
    'to view our menu.': 'per vedere il nostro menu.',
    'This site is best viewed in Internet Explorer at 1024x768 resolution.': 'Questo sito si visualizza al meglio con Internet Explorer a 1024x768.',
    "© 2012 Tony's Bakery · Last updated: 03/14/2012 · Webmaster": '© 2012 Panetteria Tony · Ultimo aggiornamento: 14/03/2012 · Webmaster',
    'Website under construction!!': 'Sito in costruzione!!',
    'Our new website is coming soon. For now please find us on social media.': 'Il nostro nuovo sito arriverà presto. Per ora trovaci sui social.',
    'To book an appointment send us a message or email': 'Per prenotare un appuntamento mandaci un messaggio o una email',
    'Payment: cash only · No online shop yet · Not on Google Maps': 'Pagamento: solo contanti · Nessun negozio online · Non presenti su Google Maps',
    'Appointment Book — December': 'Agenda appuntamenti — Dicembre',
    '10:00 Maria (haircut)': '10:00 Maria (taglio)',
    'cancelled??': 'annullato??',
    "10:30 ??? called, didn't leave name": '10:30 ??? ha chiamato, non ha lasciato il nome',
    '→ moved to Thurs?': '→ spostato a giovedì?',
    '12:15 double booked — call back!': '12:15 doppia prenotazione — richiamare!',
    '2:00 walk-in': '14:00 senza appuntamento',
    'LOYALTY CARD': 'TESSERA FEDELTÀ',
    'Buy 10, get 1 free': 'Compra 10, 1 è in omaggio',
    'Call to book:': 'Chiama per prenotare:',
    'Mon–Fri 9–5 only': 'Solo lun–ven 9–17',
    'Lost your card? Start again :(': 'Hai perso la tessera? Ricomincia :(',
    'AFTER · TODAY': 'DOPO · OGGI',
    'Baked fresh at 6am, every day.': 'Sfornato fresco alle 6, ogni giorno.',
    'Sourdough, pastries & coffee on Main Street. Order ahead or grab a table.': 'Pane a lievitazione naturale, pasticcini e caffè in Via Roma. Ordina in anticipo o siediti al tavolo.',
    'Call': 'Chiama',
    'Book': 'Prenota',
    '4.9 · 312 Google reviews': '4,9 · 312 recensioni Google',
    'Wallet rewards · 7/10': 'Premi Wallet · 7/10',
    'Treatments': 'Trattamenti',
    'Cart (2)': 'Carrello (2)',
    'Now open on Elm Street.': 'Ora aperti in Via dei Tigli.',
    'Book your first facial online — 20% off launch week.': 'Prenota online il tuo primo trattamento viso — 20% di sconto nella settimana di apertura.',
    'Book now': 'Prenota ora',
    'Hydra Serum': 'Siero idratante',
    'Add to cart': 'Aggiungi al carrello',
    'Barrier Cream': 'Crema barriera',
    'Glow Facial': 'Trattamento viso illuminante',
    'Secure checkout': 'Pagamento sicuro',
    'Local pickup': 'Ritiro in negozio',
    'Express pay': 'Pagamento rapido',
    'On Google Maps': 'Su Google Maps',
    'Today · Tue 14': 'Oggi · Mar 14',
    'Bookings this week': 'Prenotazioni della settimana',
    '86 booked · 0 double-booked': '86 prenotazioni · 0 doppie',
    'Loyalty members': 'Clienti fedeltà',
    'Reward!': 'Premio!',
    'Push sent: "Double stamps Friday" — 412 delivered': 'Push inviata: "Timbri doppi venerdì" — 412 consegnate',
    'Before:': 'Prima:',
    'After:': 'Dopo:',
    "Tiny text, a 4MB PDF menu, a phone number you can't tap, and nothing that works on a phone.": 'Testo minuscolo, un menu PDF da 4MB, un numero di telefono che non si può toccare e niente che funzioni sul cellulare.',
    'One-tap call, live menu, online booking, Google reviews and an Apple Wallet rewards card — built mobile-first.': 'Chiamata con un tocco, menu aggiornato, prenotazioni online, recensioni Google e una carta premi Apple Wallet — tutto pensato prima per il cellulare.',
    'A brand-new store with an "under construction" page, email-only bookings, cash only and no Google Maps listing.': 'Un negozio appena aperto con una pagina "in costruzione", prenotazioni solo via email, solo contanti e nessuna scheda su Google Maps.',
    'A launch-ready Shopify store with online booking, secure checkout, local pickup and a verified Google profile.': 'Un negozio Shopify pronto al lancio con prenotazioni online, pagamento sicuro, ritiro in negozio e profilo Google verificato.',
    'A paper appointment book, double bookings, phone-only scheduling and punch cards that get lost.': 'Un’agenda di carta, doppie prenotazioni, appuntamenti solo al telefono e tessere a timbri che si perdono.',
    'A custom booking & loyalty dashboard: zero double bookings, digital stamps in Apple Wallet and push offers.': 'Una dashboard su misura per prenotazioni e fedeltà: zero doppie prenotazioni, timbri digitali in Apple Wallet e offerte push.',

    // ---- How it works / pricing
    'How it works': 'Come funziona',
    'Three simple steps.': 'Tre semplici passi.',
    'Flexible packages.': 'Pacchetti flessibili.',
    'You see your new homepage before you spend a cent. Then we build, launch and look after it.': 'Vedi la tua nuova homepage prima di spendere un centesimo. Poi noi la realizziamo, la lanciamo e ce ne prendiamo cura.',
    'Free Concept Preview': 'Anteprima gratuita del concept',
    'We design a custom homepage concept for your shop or new store — free, with no obligation.': 'Progettiamo un concept di homepage su misura per il tuo negozio o la tua nuova attività — gratis e senza impegno.',
    'Custom Build & Smart Setup': 'Realizzazione su misura e configurazione smart',
    'We build your website, store or software, connect booking & loyalty, and configure NFC stands and Wallet passes.': 'Realizziamo il tuo sito, negozio online o software, colleghiamo prenotazioni e fedeltà e configuriamo espositori NFC e pass Wallet.',
    'Launch, SEO & Ongoing Care': 'Lancio, SEO e assistenza continua',
    'We launch, set up Google Business Profile and technical SEO, then keep everything fast, secure and up to date.': 'Lanciamo il sito, configuriamo il Profilo dell’attività su Google e la SEO tecnica, poi manteniamo tutto veloce, sicuro e aggiornato.',
    'Website Refresh': 'Restyling del sito',
    'For outdated sites needing a fast, modern responsive upgrade.': 'Per siti datati che hanno bisogno di un aggiornamento rapido, moderno e responsive.',
    '[PRICE]': '[PREZZO]',
    'starting, one-time': 'a partire da, una tantum',
    'Modern, mobile-first responsive redesign': 'Restyling moderno, responsive e mobile-first',
    'Click-to-call, maps, menu & booking links': 'Chiamata con un clic, mappe, link a menu e prenotazioni',
    'On-page SEO & speed optimization': 'SEO on-page e ottimizzazione della velocità',
    'Content migrated from your old site': 'Contenuti trasferiti dal vecchio sito',
    'Free homepage concept preview': 'Anteprima gratuita del concept della homepage',
    'Start my refresh': 'Inizia il mio restyling',
    'New Store Starter Pack': 'Pacchetto Avvio Nuovo Negozio',
    'The complete launch bundle for newly opened stores.': 'Il pacchetto di lancio completo per le attività appena aperte.',
    'Complete website or Shopify store': 'Sito web completo o negozio Shopify',
    'Booking / loyalty system': 'Sistema di prenotazioni / fedeltà',
    'Technical SEO + Google Business Profile setup': 'SEO tecnica + configurazione del Profilo dell’attività su Google',
    'Launch support & staff walkthrough': 'Supporto al lancio e formazione del personale',
    'Optional NFC stand & Wallet loyalty pass': 'Espositore NFC e pass fedeltà Wallet opzionali',
    'Custom Software & Scale': 'Software su misura e crescita',
    'For growing businesses with unique workflows.': 'Per attività in crescita con processi unici.',
    'Custom': 'Su misura',
    'quote after scoping': 'preventivo dopo l’analisi',
    'Tailored CRM or management dashboard': 'CRM o dashboard gestionale su misura',
    'Customer portals & booking platforms': 'Portali clienti e piattaforme di prenotazione',
    'Custom WordPress plugins or full-stack platforms': 'Plugin WordPress su misura o piattaforme full-stack',
    'Analytics, integrations & automations': 'Analisi, integrazioni e automazioni',
    'Dedicated maintenance & support': 'Manutenzione e assistenza dedicate',
    'Scope my project': 'Valuta il mio progetto',
    'Available add-ons': 'Extra disponibili',
    'NFC Counter Stands': 'Espositori NFC da banco',
    'Tap to review, book, view menu or earn': 'Un tocco per recensire, prenotare, vedere il menu o accumulare punti',
    'Apple Wallet Loyalty Cards': 'Carte fedeltà Apple Wallet',
    'Branded passes with push offers': 'Pass personalizzati con offerte push',
    'Add to any plan': 'Aggiungibili a qualsiasi piano',
    'All services and add-ons are available individually or combined depending on your business requirements.': 'Tutti i servizi e gli extra sono disponibili singolarmente o combinati, in base alle esigenze della tua attività.',

    // ---- Contact form
    'Free homepage preview': 'Anteprima gratuita della homepage',
    "Let's see your store, reimagined.": 'Guardiamo il tuo negozio, reinventato.',
    "Tell us a little about your business. We'll come back with a custom homepage concept and a clear plan — before you commit to anything.": 'Raccontaci qualcosa della tua attività. Ti risponderemo con un concept di homepage su misura e un piano chiaro — prima che tu ti impegni in qualsiasi cosa.',
    'of your new homepage.': 'della tua nuova homepage.',
    'Plain-English plan': 'Un piano chiaro e semplice',
    'covering website, software, SEO and add-ons.': 'che copre sito, software, SEO ed extra.',
    'No obligation': 'Nessun impegno',
    '— mix and match only what you need.': '— scegli e combina solo ciò che ti serve.',
    'Business / Store Name': 'Nome dell’attività / negozio',
    'e.g. Oak & Ember Coffee': 'es. Caffè Oak & Ember',
    'Please tell us your business or store name.': 'Indicaci il nome della tua attività o del tuo negozio.',
    'Stage': 'Fase',
    'Upgrading an Existing Site': 'Rinnovare un sito esistente',
    'Opening a New Store': 'Aprire un nuovo negozio',
    'Custom Software or SEO': 'Software su misura o SEO',
    'Please choose the option that fits best.': 'Scegli l’opzione più adatta.',
    'Services & Add-Ons Needed': 'Servizi ed extra richiesti',
    '(select any)': '(scegli quelli che vuoi)',
    'Website / Shopify': 'Sito web / Shopify',
    'Custom Software': 'Software su misura',
    'SEO': 'SEO',
    'Maintenance & Support': 'Manutenzione e assistenza',
    'NFC Counter Stand': 'Espositore NFC da banco',
    'Email or Phone': 'Email o telefono',
    'you@store.com or (555) 123-4567': 'tu@negozio.it o 333 123 4567',
    'Please enter a valid email address or phone number.': 'Inserisci un indirizzo email o un numero di telefono valido.',
    'Get My Free Preview': 'Ricevi la mia anteprima gratuita',
    'Sending…': 'Invio in corso…',
    "No spam, no obligation. We'll reply with next steps.": 'Niente spam, nessun impegno. Ti risponderemo con i prossimi passi.',
    "You're on the list.": 'Sei in lista.',
    "We've received your request and will be in touch with your free homepage preview.": 'Abbiamo ricevuto la tua richiesta e ti contatteremo con l’anteprima gratuita della tua homepage.',
    'Send another request': 'Invia un’altra richiesta',
    'Stage:': 'Fase:',
    'Interested in:': 'Interessato a:',
    "Not sure yet — we'll recommend": 'Non lo so ancora — ci consigliate voi',
    "We'll reply to:": 'Risponderemo a:',
    'Something went wrong sending your request. Please try again or contact us directly.': 'Si è verificato un errore durante l’invio della richiesta. Riprova o contattaci direttamente.',

    // ---- Footer
    'Websites, custom software & smart in-store tools for local businesses.': 'Siti web, software su misura e strumenti smart per il negozio, per le attività locali.',
    'KSDWEB. All rights reserved. Apple Wallet is a trademark of Apple Inc. Google Wallet is a trademark of Google LLC.': 'KSDWEB. Tutti i diritti riservati. Apple Wallet è un marchio di Apple Inc. Google Wallet è un marchio di Google LLC.'
  };

  // Text built at runtime by main.js (contains numbers or names)
  const PATTERNS = [
    [/^(\d+) of (\d+) stamps$/, (m) => `${m[1]} timbri su ${m[2]}`],
    [/^(\d+) to go$/, (m) => `ancora ${m[1]}`],
    [/^Thanks, (.+)!$/, (m) => `Grazie, ${m[1]}!`],
    [/^Added to (.+)$/, (m) => `Aggiunto a ${m[1]}`]
  ];

  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const STORE_KEY = 'site-lang';
  const norm = (s) => s.replace(/\s+/g, ' ').trim();

  const translate = (english) => {
    const key = norm(english);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(IT, key)) return IT[key];
    for (const [re, fn] of PATTERNS) { const m = key.match(re); if (m) return fn(m); }
    // Comma-separated lists of known labels (form success summary)
    if (key.includes(', ')) {
      const parts = key.split(', ').map((p) => IT[p]);
      if (parts.every(Boolean)) return parts.join(', ');
    }
    return null;
  };

  // English originals, so we can switch back without reloading
  const textOrig = new WeakMap();       // Text node -> English string
  const attrOrig = new WeakMap();       // Element -> { attr: English }
  let lang = 'en';
  let applying = false;

  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA']);

  function setText(node) {
    if (!textOrig.has(node)) textOrig.set(node, node.nodeValue);
    const en = textOrig.get(node);
    let next = en;
    if (lang === 'it') {
      const it = translate(en);
      if (it != null) {
        const lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
        next = lead + it + trail;
      }
    }
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function setAttrs(el) {
    let saved = attrOrig.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      if (!saved) { saved = {}; attrOrig.set(el, saved); }
      if (!(a in saved)) saved[a] = el.getAttribute(a);
      const en = saved[a];
      const next = lang === 'it' ? (translate(en) ?? en) : en;
      if (el.getAttribute(a) !== next) el.setAttribute(a, next);
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { if (!SKIP.has(root.parentNode?.nodeName)) setText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.nodeName) || root.closest('[data-no-i18n]')) return;
    setAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeType === 1 && (SKIP.has(n.nodeName) || n.hasAttribute('data-no-i18n')))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) setText(n); else setAttrs(n);
    }
  }

  function applyMeta() {
    document.documentElement.lang = lang;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (!metaDesc.dataset.en) metaDesc.dataset.en = metaDesc.content;
      metaDesc.content = lang === 'it' ? (translate(metaDesc.dataset.en) ?? metaDesc.dataset.en) : metaDesc.dataset.en;
    }
    if (!document.documentElement.dataset.titleEn) document.documentElement.dataset.titleEn = document.title;
    const tEn = document.documentElement.dataset.titleEn;
    document.title = lang === 'it' ? (translate(tEn) ?? tEn) : tEn;
  }

  function updateSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      const on = b.dataset.langBtn === lang;
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('is-active', on);
    });
  }

  function setLang(next) {
    lang = next === 'it' ? 'it' : 'en';
    try { localStorage.setItem(STORE_KEY, lang); } catch (_) {}
    applying = true;
    applyMeta();
    walk(document.body);
    observer.takeRecords();
    applying = false;
    updateSwitch();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  // Translate text that main.js changes after load
  const observer = new MutationObserver((records) => {
    if (applying) return;
    applying = true;
    for (const r of records) {
      if (r.type === 'characterData') {
        const node = r.target;
        // New English value written by the page: remember it, then translate
        if (node.nodeValue !== (lang === 'it' ? null : textOrig.get(node))) textOrig.set(node, node.nodeValue);
        setText(node);
      } else if (r.type === 'childList') {
        r.addedNodes.forEach((n) => {
          if (n.nodeType === 3) textOrig.delete(n);
          walk(n);
        });
      } else if (r.type === 'attributes' && ATTRS.includes(r.attributeName)) {
        const saved = attrOrig.get(r.target) || {};
        saved[r.attributeName] = r.target.getAttribute(r.attributeName);
        attrOrig.set(r.target, saved);
        setAttrs(r.target);
      }
    }
    observer.takeRecords();
    applying = false;
  });

  function init() {
    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      b.addEventListener('click', () => setLang(b.dataset.langBtn));
    });
    let start = 'en';
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) start = saved;
      else if ((navigator.language || '').toLowerCase().startsWith('it')) start = 'it';
    } catch (_) {}
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    setLang(start);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
