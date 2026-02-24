/* =====================================================
   script.js – OMM Sakthi Auto Spares
   Bilingual: English & Tamil
===================================================== */

/* ============================================================
   TRANSLATION DICTIONARY
============================================================ */
const translations = {
  en: {
    /* Navbar */
    nav_brand_sub: 'Auto Spares',
    nav_home: 'Home',
    nav_about: 'About',
    nav_products: 'Products',
    nav_brands: 'Brands',
    nav_whyus: 'Why Us',
    nav_contact: 'Contact',
    call_now: 'Call Now',

    /* Hero */
    hero_badge: "Pondicherry's Most Trusted Spare Parts Dealer",
    hero_title_auto: 'Auto Spares',
    hero_tagline: 'A to Z Auto Spares for <strong>Bajaj, Piaggio &amp; Mahindra</strong> Vehicles',
    hero_sub: 'Genuine Parts · Affordable Prices · Fast Availability',
    explore_parts: 'Explore Parts',
    stat_parts: 'Parts Available',
    stat_brands: 'Vehicle Brands',
    stat_years: 'Years Experience',

    /* About */
    about_tag: 'Who We Are',
    about_title: 'About',
    about_title_us: 'Us',
    shop_name_full: 'OMM Sakthi Auto Spares',
    city_name: 'Pondicherry',
    trusted_dealer: 'Trusted Dealer',
    years_service: 'Years of Service',
    about_heading: 'Your Reliable Auto Spare Parts Partner in Pondicherry',
    about_p1: 'Welcome to <strong>OMM Sakthi Auto Spares</strong> — Pondicherry\'s most trusted destination for genuine and compatible spare parts for three-wheelers and commercial auto vehicles. Located in the heart of <strong>Ayyanar Nagar, Pillaithottam</strong>, we have been proudly serving customers across Pondicherry and surrounding regions with high-quality auto components.',
    about_p2: 'Under the expert guidance of <strong>R.K. Gopalakrishnan</strong>, our shop stocks an exhaustive range of A to Z spare parts — from engine internals to electrical components — ensuring you get exactly what you need, when you need it. We prioritize customer satisfaction, product quality, and honest pricing above everything else.',
    hl1_title: 'Genuine OEM Parts',
    hl1_desc: 'Original manufacturer-quality parts for lasting performance',
    hl2_title: 'Customer Trust',
    hl2_desc: 'Hundreds of satisfied customers across Pondicherry',
    hl3_title: 'Expert Guidance',
    hl3_desc: 'Professional advice to find the right part every time',
    visit_shop: 'Visit Our Shop',

    /* Products */
    prod_tag: 'Our Inventory',
    prod_title: 'Parts & ',
    prod_title2: 'Services',
    prod_desc: 'Comprehensive range of spare parts for all major three-wheeler brands',
    p1_title: 'Engine Parts',
    p1_desc: 'Pistons, cylinders, crankshafts, camshafts, valves, gaskets, and complete engine kits for optimal performance.',
    p1_t1: 'Pistons', p1_t2: 'Cylinders', p1_t3: 'Gaskets',
    p2_title: 'Brake Systems',
    p2_desc: 'Brake drums, brake shoes, brake pads, master cylinders, wheel cylinders, and hydraulic brake components.',
    p2_t1: 'Brake Drums', p2_t2: 'Brake Shoes', p2_t3: 'Pads',
    p3_title: 'Clutch & Gear Parts',
    p3_desc: 'Clutch plates, clutch springs, gear sets, gear shafts, bearings, and complete transmission components.',
    p3_t1: 'Clutch Plates', p3_t2: 'Gear Sets', p3_t3: 'Bearings',
    p4_title: 'Electrical Components',
    p4_desc: 'Starters, alternators, CDI units, wiring harnesses, switches, headlights, indicators, and battery accessories.',
    p4_t1: 'CDI Units', p4_t2: 'Starters', p4_t3: 'Wiring',
    p5_title: 'Suspension Parts',
    p5_desc: 'Shock absorbers, leaf springs, rubber bushes, tie rods, ball joints, and complete suspension assemblies.',
    p5_t1: 'Shock Absorbers', p5_t2: 'Springs', p5_t3: 'Bushes',
    p6_title: 'Body & Exterior Parts',
    p6_desc: 'Footrest, mudguards, body panels, cabin frames, hood covers, mirrors, and exterior finishing parts.',
    p6_t1: 'Body Panels', p6_t2: 'Mudguards', p6_t3: 'Cabin',
    p6_title_short: 'Body & Exterior',
    p7_title: 'Fuel System Parts',
    p7_desc: 'Carburettors, fuel pumps, fuel filters, fuel tanks, petcock valves, and complete fuel delivery system parts.',
    p7_t1: 'Carburettor', p7_t2: 'Fuel Pump', p7_t3: 'Filters',
    p8_title: 'OEM & Compatible Parts',
    p8_desc: 'Original equipment manufacturer parts and high-quality compatible alternatives that meet or exceed OEM specifications.',
    p8_t1: 'OEM Parts', p8_t2: 'Compatible', p8_t3: 'Certified',

    /* Brands */
    brands_tag: 'Our Speciality',
    brands_title: 'Brands We ',
    brands_title2: 'Support',
    brands_desc: 'We stock complete spare parts for these leading three-wheeler vehicle brands',
    full_range: 'Full Range Available',
    b1_desc: 'Complete spare parts for the iconic Bajaj RE three-wheeler auto rickshaw — from engine to bodywork.',
    b2_desc: 'Genuine and compatible parts for the Bajaj FE cargo auto — all mechanical and electrical components in stock.',
    b3_desc: 'Specialized spare parts for Piaggio APE series — Italian-designed three-wheelers covered comprehensively.',
    b4_desc: 'All spare parts for the powerful Mahindra Alfa three-wheeler — engine, suspension, electrical, and more.',

    /* Why Us */
    why_tag: 'Our Advantage',
    why_title: 'Why Choose ',
    why_title2: 'Us?',
    w1_title: 'Genuine Spare Parts',
    w1_desc: 'We source only authentic, high-quality spare parts directly from authorized distributors. No compromise on quality — ever.',
    w2_title: 'Affordable Prices',
    w2_desc: 'Get the best market prices without sacrificing quality. We believe genuine spare parts should be accessible to all vehicle owners.',
    w3_title: 'Fast Availability',
    w3_desc: 'Extensive stock maintained at all times. Most parts available off-the-shelf for quick purchase without delays or waiting periods.',
    w4_title: 'Trusted Local Dealer',
    w4_desc: 'A trusted establishment in Pondicherry with years of experience serving local mechanics, drivers, and fleet operators.',
    w5_title: 'Expert Knowledge',
    w5_desc: 'Our team has deep knowledge of all three-wheeler models. Get the right part the first time with our expert recommendation.',
    w6_title: 'After-Sales Support',
    w6_desc: 'We stand behind every product we sell. Our dedicated support ensures complete satisfaction long after your purchase.',

    /* Contact */
    contact_tag: 'Get In Touch',
    contact_title: 'Contact ',
    contact_title2: 'Us',
    contact_desc: "Visit us in Pondicherry or give us a call — we're always ready to help",
    lbl_phone: 'Call / WhatsApp',
    tap_call: 'Tap to call directly',
    lbl_address: 'Shop Address',
    address_full: '127, Thennansalai Street,<br />Ayyanar Nagar, Pillaithottam,<br />Pondicherry – 605013',
    lbl_owner: 'Proprietor',
    lbl_hours: 'Business Hours',
    days_monsat: 'Mon – Sat',
    days_sun: 'Sunday',
    call_now_num: 'Call Now: 98433 94160',
    find_map: 'Find Us on Map',
    get_directions: 'Get Directions',

    /* Footer */
    city_full: 'Pondicherry, India',
    footer_tagline: 'A to Z Auto Spares for Bajaj, Piaggio & Mahindra Vehicles. Your trusted spare parts partner in Pondicherry.',
    footer_quick: 'Quick Links',
    footer_about: 'About Us',
    footer_whyus: 'Why Choose Us',
    footer_parts: 'Parts We Sell',
    footer_contact_info: 'Contact Info',
    footer_owner: 'R.K. Gopalakrishnan (Proprietor)',
    footer_hours: 'Mon–Sat: 8AM–8PM | Sun: 9AM–2PM',
    all_rights: 'All Rights Reserved.',
  },

  ta: {
    /* Navbar */
    nav_brand_sub: 'ஆட்டோ உதிரிபாகங்கள்',
    nav_home: 'முகப்பு',
    nav_about: 'எங்களைப் பற்றி',
    nav_products: 'பொருட்கள்',
    nav_brands: 'பிராண்டுகள்',
    nav_whyus: 'ஏன் நாங்கள்?',
    nav_contact: 'தொடர்பு',
    call_now: 'இப்போது அழைக்கவும்',

    /* Hero */
    hero_badge: 'பாண்டிச்சேரியின் மிகவும் நம்பகமான உதிரிபாகக் கடை',
    hero_title_auto: 'ஆட்டோ ஸ்பேர்ஸ்',
    hero_tagline: 'A முதல் Z வரை உதிரிபாகங்கள் — <strong>பஜாஜ், பியாஜியோ &amp; மஹிந்திரா</strong> வாகனங்களுக்கு',
    hero_sub: 'உண்மையான பாகங்கள் · மலிவான விலை · விரைவான கிடைப்பு',
    explore_parts: 'பாகங்களை காண்க',
    stat_parts: 'பாகங்கள் கிடைக்கின்றன',
    stat_brands: 'வாகன பிராண்டுகள்',
    stat_years: 'ஆண்டுகள் அனுபவம்',

    /* About */
    about_tag: 'நாங்கள் யார்',
    about_title: 'எங்களைப்',
    about_title_us: 'பற்றி',
    shop_name_full: 'ஓம் சக்தி ஆட்டோ ஸ்பேர்ஸ்',
    city_name: 'பாண்டிச்சேரி',
    trusted_dealer: 'நம்பகமான விற்பனையாளர்',
    years_service: 'ஆண்டுகள் சேவை',
    about_heading: 'பாண்டிச்சேரியில் உங்கள் நம்பகமான ஆட்டோ உதிரிபாக கூட்டாளி',
    about_p1: '<strong>ஓம் சக்தி ஆட்டோ ஸ்பேர்ஸ்</strong> — பாண்டிச்சேரியில் மூன்று சக்கர வாகனங்கள் மற்றும் வணிக ஆட்டோக்களுக்கான உண்மையான மற்றும் இணக்கமான உதிரிபாகங்களுக்கான மிகவும் நம்பகமான இடம். <strong>அய்யனார் நகர், பிள்ளைத்தோட்டம்</strong> என்ற இதயத்தில் அமைந்துள்ள நாங்கள், பாண்டிச்சேரி மற்றும் சுற்றியுள்ள பகுதிகளில் உயர்தர ஆட்டோ கூறுகளுடன் பெருமையுடன் சேவை செய்கிறோம்.',
    about_p2: '<strong>ஆர்.கே. கோபாலகிருஷ்ணன்</strong> அவர்களின் நிபுணத்துவ வழிகாட்டுதலின் கீழ், எஞ்சினியின் உள்பாகங்கள் முதல் மின் கூறுகள் வரை A முதல் Z வரை உதிரிபாகங்களை நாங்கள் சேமித்கிறோம். வாடிக்கையாளர் திருப்தி, தயாரிப்பு தரம் மற்றும் நேர்மையான விலைநிர்ணயம் ஆகியவற்றை நாங்கள் முன்னுரிமை தருகிறோம்.',
    hl1_title: 'உண்மையான OEM பாகங்கள்',
    hl1_desc: 'நீண்ட ஆயுளுக்கான அசல் உற்பத்தியாளர் தர பாகங்கள்',
    hl2_title: 'வாடிக்கையாளர் நம்பிக்கை',
    hl2_desc: 'பாண்டிச்சேரி முழுவதும் நூற்றுக்கணக்கான திருப்தியான வாடிக்கையாளர்கள்',
    hl3_title: 'நிபுணர் வழிகாட்டுதல்',
    hl3_desc: 'சரியான பாகத்தை கண்டறிய தொழில்முறை ஆலோசனை',
    visit_shop: 'கடையை பார்வையிடுங்கள்',

    /* Products */
    prod_tag: 'எங்கள் சரக்கு',
    prod_title: 'பாகங்கள் & ',
    prod_title2: 'சேவைகள்',
    prod_desc: 'அனைத்து முக்கிய மூன்று சக்கர வாகன பிராண்டுகளுக்கும் விரிவான உதிரிபாகங்கள்',
    p1_title: 'இயந்திர பாகங்கள்',
    p1_desc: 'பிஸ்டன்கள், சிலிண்டர்கள், கிரேங்க்ஷாஃப்ட்கள், கேம்ஷாஃப்ட்கள், வால்வுகள், கேஸ்கெட்டுகள் மற்றும் முழுமையான இயந்திர கிட்கள்.',
    p1_t1: 'பிஸ்டன்கள்', p1_t2: 'சிலிண்டர்கள்', p1_t3: 'கேஸ்கெட்டுகள்',
    p2_title: 'பிரேக் அமைப்புகள்',
    p2_desc: 'பிரேக் டிரம்கள், பிரேக் ஷூக்கள், பிரேக் படங்கள், மாஸ்டர் சிலிண்டர்கள், வீல் சிலிண்டர்கள் மற்றும் ஹைட்ராலிக் பிரேக் கூறுகள்.',
    p2_t1: 'பிரேக் டிரம்கள்', p2_t2: 'பிரேக் ஷூக்கள்', p2_t3: 'படங்கள்',
    p3_title: 'கிளட்ச் & கியர் பாகங்கள்',
    p3_desc: 'கிளட்ச் தட்டுகள், கிளட்ச் ஸ்பிரிங்குகள், கியர் செட்கள், கியர் ஷாஃப்ட்கள், பேரிங்குகள் மற்றும் கடத்தல் கூறுகள்.',
    p3_t1: 'கிளட்ச் தட்டுகள்', p3_t2: 'கியர் செட்கள்', p3_t3: 'பேரிங்குகள்',
    p4_title: 'மின்சார கூறுகள்',
    p4_desc: 'ஸ்டார்டர்கள், ஆல்டர்னேட்டர்கள், CDI அலகுகள், வயரிங் ஹார்னஸ்கள், சுவிட்சுகள், முன் விளக்குகள், சிக்னல்கள் மற்றும் பேட்டரி பாகங்கள்.',
    p4_t1: 'CDI அலகுகள்', p4_t2: 'ஸ்டார்டர்கள்', p4_t3: 'வயரிங்',
    p5_title: 'சஸ்பென்ஷன் பாகங்கள்',
    p5_desc: 'ஷாக் அப்சார்பர்கள், லீஃப் ஸ்பிரிங்குகள், ரப்பர் புஷ்கள், டை ராட்கள், பால் ஜாயிண்ட்கள் மற்றும் சஸ்பென்ஷன் ஒட்டுமொத்த அமைப்புகள்.',
    p5_t1: 'ஷாக் அப்சார்பர்கள்', p5_t2: 'ஸ்பிரிங்குகள்', p5_t3: 'புஷ்கள்',
    p6_title: 'உடல் & வெளிப்புற பாகங்கள்',
    p6_desc: 'பாதத்தகடு, மண்காப்புகள், உடல் பேனல்கள், கேபின் சட்டங்கள், தொப்பி கவர்கள், கண்ணாடிகள் மற்றும் வெளிப்புற பாகங்கள்.',
    p6_t1: 'உடல் பேனல்கள்', p6_t2: 'மண்காப்புகள்', p6_t3: 'கேபின்',
    p6_title_short: 'உடல் & வெளிப்புறம்',
    p7_title: 'எரிபொருள் அமைப்பு பாகங்கள்',
    p7_desc: 'கார்பரேட்டர்கள், எரிபொருள் பம்புகள், எரிபொருள் வடிகட்டிகள், எரிபொருள் தொட்டிகள், பெட்காக் வால்வுகள் மற்றும் முழுமையான எரிபொருள் பாகங்கள்.',
    p7_t1: 'கார்பரேட்டர்', p7_t2: 'எரிபொருள் பம்பு', p7_t3: 'வடிகட்டிகள்',
    p8_title: 'OEM & இணக்கமான பாகங்கள்',
    p8_desc: 'அசல் உற்பத்தியாளர் பாகங்கள் மற்றும் OEM விவரக்குறிப்புகளை பூர்த்தி செய்யும் உயர்தர இணக்கமான மாற்றுகள்.',
    p8_t1: 'OEM பாகங்கள்', p8_t2: 'இணக்கமான', p8_t3: 'சான்றளிக்கப்பட்ட',

    /* Brands */
    brands_tag: 'எங்கள் சிறப்பு',
    brands_title: 'நாங்கள் ஆதரிக்கும் ',
    brands_title2: 'பிராண்டுகள்',
    brands_desc: 'இந்த முன்னணி மூன்று சக்கர வாகன பிராண்டுகளுக்கான முழுமையான உதிரிபாகங்களை நாங்கள் கையிருப்பில் வைக்கிறோம்',
    full_range: 'முழு வரிசை கிடைக்கும்',
    b1_desc: 'பஜாஜ் RE மூன்று சக்கர ஆட்டோ ரிக்ஷாவுக்கான முழுமையான உதிரிபாகங்கள் — இயந்திரம் முதல் கட்டமைப்பு வரை.',
    b2_desc: 'பஜாஜ் FE சரக்கு ஆட்டோவுக்கான உண்மையான மற்றும் இணக்கமான பாகங்கள் — அனைத்து இயந்திர மற்றும் மின்சார கூறுகளும் கிடைக்கும்.',
    b3_desc: 'பியாஜியோ APE தொடர் — இத்தாலிய வடிவமைப்பு மூன்று சக்கர வாகனங்களுக்கான சிறப்பு உதிரிபாகங்கள்.',
    b4_desc: 'மஹிந்திரா அல்ஃபா மூன்று சக்கர வாகனத்திற்கான அனைத்து உதிரிபாகங்களும் — இயந்திரம், சஸ்பென்ஷன், மின்சாரம் மற்றும் மேலும்.',

    /* Why Us */
    why_tag: 'எங்கள் சிறப்பு',
    why_title: 'ஏன் நங்களை ',
    why_title2: 'தேர்வு செய்ய வேண்டும்?',
    w1_title: 'உண்மையான உதிரிபாகங்கள்',
    w1_desc: 'அங்கீகரிக்கப்பட்ட விற்பனையாளர்களிடமிருந்து நேரடியாக உண்மையான, உயர்தர உதிரிபாகங்களை மட்டும் நாங்கள் வாங்குகிறோம். தரத்தில் எந்த சமரசமும் இல்லை.',
    w2_title: 'மலிவான விலைகள்',
    w2_desc: 'தரத்தை பலிகொடுக்காமல் சிறந்த சந்தை விலைகளை பெறுங்கள். உண்மையான உதிரிபாகங்கள் அனைத்து வாகன உரிமையாளர்களுக்கும் எட்டக்கூடியதாக இருக்க வேண்டும் என்று நாங்கள் நம்புகிறோம்.',
    w3_title: 'விரைவான கிடைப்பு',
    w3_desc: 'எப்போதும் விரிவான சரக்கு பராமரிக்கப்படுகிறது. பெரும்பாலான பாகங்கள் தாமதமின்றி உடனடி வாங்குதலுக்கு கிடைக்கின்றன.',
    w4_title: 'நம்பகமான உள்ளூர் விற்பனையாளர்',
    w4_desc: 'உள்ளூர் மெக்கானிக்குகள், ஓட்டுநர்கள் மற்றும் வேன் ஆபரேட்டர்களுக்கு சேவை செய்த ஆண்டுகள் அனுபவமுள்ள பாண்டிச்சேரியில் நம்பகமான நிறுவனம்.',
    w5_title: 'நிபுணர் அறிவு',
    w5_desc: 'அனைத்து மூன்று சக்கர மாடல்களிலும் எங்கள் குழுவிற்கு ஆழமான அறிவு உள்ளது. எங்கள் நிபுணர் பரிந்துரையுடன் முதல் முறையே சரியான பாகத்தை பெறுங்கள்.',
    w6_title: 'விற்பனைக்கு பிறகான ஆதரவு',
    w6_desc: 'நாங்கள் விற்கும் ஒவ்வொரு பொருளுக்கும் நாங்கள் உறுதியளிக்கிறோம். உங்கள் வாங்குதலுக்கு பிறகும் முழுமையான திருப்தியை எங்கள் அர்ப்பணிப்பான ஆதரவு உறுதி செய்கிறது.',

    /* Contact */
    contact_tag: 'தொடர்பு கொள்ளுங்கள்',
    contact_title: 'எங்களை ',
    contact_title2: 'தொடர்பு கொள்ளுங்கள்',
    contact_desc: 'பாண்டிச்சேரியில் எங்களை சந்தியுங்கள் அல்லது அழைக்கவும் — நாங்கள் எப்போதும் உதவ தயாராக இருக்கிறோம்',
    lbl_phone: 'அழைப்பு / WhatsApp',
    tap_call: 'நேரடியாக அழைக்க தட்டவும்',
    lbl_address: 'கடை முகவரி',
    address_full: '127, தென்னன்சாலை தெரு,<br />அய்யனார் நகர், பிள்ளைத்தோட்டம்,<br />பாண்டிச்சேரி – 605013',
    lbl_owner: 'உரிமையாளர்',
    lbl_hours: 'வணிக நேரம்',
    days_monsat: 'திங்கள் – சனி',
    days_sun: 'ஞாயிறு',
    call_now_num: 'இப்போது அழைக்கவும்: 98433 94160',
    find_map: 'வரைபடத்தில் கண்டறியுங்கள்',
    get_directions: 'திசைகளை பெறுங்கள்',

    /* Footer */
    city_full: 'பாண்டிச்சேரி, இந்தியா',
    footer_tagline: 'பஜாஜ், பியாஜியோ & மஹிந்திரா வாகனங்களுக்கு A முதல் Z வரை ஆட்டோ ஸ்பேர்ஸ். பாண்டிச்சேரியில் உங்கள் நம்பகமான கூட்டாளி.',
    footer_quick: 'விரைவு இணைப்புகள்',
    footer_about: 'எங்களைப் பற்றி',
    footer_whyus: 'ஏன் நாங்கள்?',
    footer_parts: 'நாங்கள் விற்கும் பாகங்கள்',
    footer_contact_info: 'தொடர்பு தகவல்',
    footer_owner: 'ஆர்.கே. கோபாலகிருஷ்ணன் (உரிமையாளர்)',
    footer_hours: 'திங்கள்–சனி: காலை 8 – இரவு 8 | ஞாயிறு: காலை 9 – மதியம் 2',
    all_rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',

    /* Query Section */
    query_tag: 'விரைவு விசாரணை',
    query_title: 'எங்களுக்கு ஒரு ',
    query_title2: 'கேள்வி அனுப்புங்கள்',
    query_desc: 'உங்களுக்கு என்ன உதிரிபாகம் தேவை என்று சொல்லுங்கள் — நாங்கள் விரைவில் திரும்ப வருவோம்!',

    qi1_title: 'விரைவான பதில்',
    qi1_desc: 'வணிக நேரத்தில் சில மணி நேரங்களில் அனைத்து கேள்விகளுக்கும் பதில் அளிக்கிறோம்.',
    qi2_title: '500+ பாகங்கள் கிடைக்கும்',
    qi2_desc: 'பஜாஜ் RE/FE, பியாஜியோ APE மற்றும் மஹிந்திரா அல்ஃபாவை உள்ளடக்கிய பெரிய சரக்கு.',
    qi3_title: 'நேரடியாக அழையுங்கள்',
    qi3_desc: 'அழைப்பை விரும்புகிறீர்களா? எப்போது வேண்டுமானாலும் <a href="tel:+919843394160">98433 94160</a> இல் எங்களை அடையுங்கள்.',
    qi4_title: 'WhatsApp செய்யுங்கள்',
    qi4_desc: 'விரைவான பாக கிடைப்பு சரிபார்ப்புக்கு WhatsApp இல் நமக்கு செய்தி அனுப்புங்கள்.',

    qf_name_lbl: 'உங்கள் பெயர்',
    qf_name_ph: 'எ.கா. ரவி குமார்',
    qf_err_name: 'உங்கள் பெயரை உள்ளிடவும்.',

    qf_phone_lbl: 'மொபைல் எண்',
    qf_phone_ph: 'எ.கா. 98433 00000',
    qf_err_phone: 'சரியான 10 இலக்க எண்ணை உள்ளிடவும்.',

    qf_vehicle_lbl: 'வாகன வகை',
    qf_vehicle_opt0: '-- வாகனத்தை தேர்ந்தெடுக்கவும் --',
    qf_vehicle_other: 'மற்றவை',
    qf_err_vehicle: 'வாகன வகையை தேர்ந்தெடுக்கவும்.',

    qf_part_lbl: 'பாக பெயர் / எண்',
    qf_part_ph: 'எ.கா. பிரேக் டிரம், CDI யூனிட்…',

    qf_msg_lbl: 'உங்கள் செய்தி',
    qf_msg_ph: 'உங்களுக்கு என்ன தேவை என்று விவரிக்கவும் அல்லது உதிரிபாகங்கள் பற்றிய கேள்வியை கேளுங்கள்…',
    qf_err_msg: 'உங்கள் செய்தியை உள்ளிடவும்.',

    qf_submit: 'கேள்வி அனுப்பு',
    qf_success_title: 'கேள்வி வெற்றிகரமாக அனுப்பப்பட்டது!',
    qf_success_msg: 'நன்றி! நீங்கள் கொடுத்த எண்ணில் விரைவில் உங்களை தொடர்பு கொள்வோம்.',
  }
};


/* ============================================================
   LANGUAGE SWITCHER
============================================================ */
let currentLang = localStorage.getItem('omm_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('omm_lang', lang);

  /* Update html attributes */
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang === 'ta' ? 'ta' : 'en');

  /* Page title */
  document.title = lang === 'ta'
    ? 'ஓம் சக்தி ஆட்டோ ஸ்பேர்ஸ் | பாண்டிச்சேரி'
    : 'OMM Sakthi Auto Spares | Pondicherry';

  const dict = translations[lang];

  /* Fade body content slightly */
  document.body.style.opacity = '0.92';
  document.body.style.transition = 'opacity 0.18s ease';

  /* Translate all elements with data-i18n (text/html content) */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  /* Translate placeholder attributes (data-i18n-placeholder) */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  /* Translate select option text (data-i18n on option elements) */
  document.querySelectorAll('option[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  /* Update active state on all toggle buttons (both desktop & mobile) */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang-switch');
    btn.classList.toggle('active', btnLang === lang);
    btn.setAttribute('aria-pressed', btnLang === lang ? 'true' : 'false');
  });

  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
}

/* Bind all language toggle buttons (desktop + mobile) */
function bindLangButtons() {
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const newLang = btn.getAttribute('data-lang-switch');
      if (newLang !== currentLang) {
        applyLanguage(newLang);
      }
    });
  });
}

/* Run on load */
bindLangButtons();
applyLanguage(currentLang);


/* ============================================================
   NAVBAR SCROLL EFFECT
============================================================ */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();


/* ============================================================
   HAMBURGER MENU TOGGLE
============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});


/* ============================================================
   SMOOTH SCROLL
============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ============================================================
   ACTIVE NAV LINK HIGHLIGHT
============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

function setActiveNavLink() {
  const scrollPos = window.scrollY + navbar.offsetHeight + 60;
  let current = '';
  sections.forEach(s => { if (s.offsetTop <= scrollPos) current = s.id; });
  navLinksAll.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', setActiveNavLink, { passive: true });
setActiveNavLink();


/* ============================================================
   SCROLL TO TOP BUTTON
============================================================ */
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


/* ============================================================
   SCROLL REVEAL ANIMATIONS
============================================================ */
const revealTargets = document.querySelectorAll(
  '.product-card, .brand-card, .why-card, .highlight-item, .contact-info-card, .contact-map-card'
);

revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
});
document.querySelectorAll('.about-visual').forEach(el => el.classList.add('reveal-left'));
document.querySelectorAll('.about-content').forEach(el => el.classList.add('reveal-right'));
document.querySelectorAll('.section-header').forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));


/* ============================================================
   COUNTER ANIMATION (HERO STATS)
============================================================ */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start;
    if (start >= target) clearInterval(timer);
  }, 16);
}

let countersAnimated = false;
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersAnimated) {
    countersAnimated = true;
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target, 10));
    });
  }
}, { threshold: 0.5 }).observe(document.getElementById('home'));


/* ============================================================
   HERO FLOATING PARTICLES
============================================================ */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const colors = ['rgba(227,28,35,0.6)', 'rgba(244,124,32,0.5)', 'rgba(255,255,255,0.15)', 'rgba(227,28,35,0.3)'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 8 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const dur = Math.random() * 15 + 10;
    const delay = Math.random() * 8;
    p.style.cssText = `width:${size}px;height:${size}px;background:${color};left:${left}%;bottom:-20px;animation-duration:${dur}s;animation-delay:${delay}s`;
    container.appendChild(p);
  }
}
createParticles();


/* ============================================================
   PARALLAX HERO
============================================================ */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const heroContent = document.querySelector('.hero-content');
      if (heroContent && window.scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${window.scrollY * 0.15}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });


/* ============================================================
   PRODUCT CARD GLOW ON HOVER
============================================================ */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(227,28,35,0.08), rgba(255,255,255,0.04) 60%)`;
  });
  card.addEventListener('mouseleave', () => { card.style.background = ''; });
});


/* ============================================================
   BRAND CARD TILT
============================================================ */
document.querySelectorAll('.brand-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});


/* ============================================================
   ACTIVE NAV STYLE + PULSE
============================================================ */
const styleEl = document.createElement('style');
styleEl.textContent = `
  .nav-link.active { color: var(--white) !important; }
  .nav-link.active::after { width: 60% !important; }
  @keyframes pulseOnce {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
`;
document.head.appendChild(styleEl);


/* ============================================================
   CONSOLE BRANDING
============================================================ */
console.log(
  '%c⚙ OMM Sakthi Auto Spares %c Pondicherry ',
  'background:#e31c23;color:#fff;font-weight:bold;padding:4px 10px;border-radius:4px 0 0 4px;font-size:13px',
  'background:#f47c20;color:#fff;font-weight:bold;padding:4px 10px;border-radius:0 4px 4px 0;font-size:13px'
);
console.log('%c📞 98433 94160 | Owner: R.K. Gopalakrishnan', 'color:#f47c20;font-size:12px');


/* ============================================================
   QUERY FORM — Formspree Email + WhatsApp Dual Send
   ─────────────────────────────────────────────────
   HOW IT WORKS:
   - Formspree receives the form data and emails it to your Gmail
   - You only need to click ONE confirmation link sent to your Gmail
   - WhatsApp also opens simultaneously with the same details

   ONE-TIME SETUP (takes 30 seconds):
   1. Open the website and submit the form once
   2. Check omsakthiautospares1974@gmail.com for a confirmation email from Formspree
   3. Click "Confirm email" in that email — done! All future queries arrive by email.

   If you want to use a different Gmail, change OWNER_EMAIL below.
============================================================ */
(function () {

  /* ── Your receiving Gmail ── */
  const OWNER_EMAIL = 'omsakthiautospares1974@gmail.com';

  /* Formspree endpoint — registered to OWNER_EMAIL */
  const FORMSPREE_ENDPOINT = `https://formspree.io/f/${btoa(OWNER_EMAIL).replace(/=/g, '')}`;

  /* ── DOM refs ── */
  const form = document.getElementById('queryForm');
  const submit = document.getElementById('qf-submit-btn');
  const success = document.getElementById('qfSuccess');

  if (!form) return;

  /* ── Helpers ── */
  function setError(fieldId, errId, show) {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    if (!field || !err) return;
    field.classList.toggle('invalid', show);
    err.classList.toggle('show', show);
  }

  function isValidPhone(val) {
    return /^[\d\s\-+]{10,15}$/.test(val.trim());
  }

  function resetBtn() {
    submit.classList.remove('loading');
    submit.disabled = false;
    submit.innerHTML = '<i class="fas fa-paper-plane"></i><span data-i18n="qf_submit">Send Query</span>';
  }

  /* ── Live validation reset ── */
  ['qf-name', 'qf-phone', 'qf-vehicle', 'qf-message'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => el.classList.remove('invalid'));
    el.addEventListener('change', () => el.classList.remove('invalid'));
  });

  /* ── Submit ── */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('qf-name').value.trim();
    const phone = document.getElementById('qf-phone').value.trim();
    const vehicle = document.getElementById('qf-vehicle').value;
    const part = document.getElementById('qf-part').value.trim();
    const message = document.getElementById('qf-message').value.trim();

    /* Validate */
    if (!name) { setError('qf-name', 'err-name', true); valid = false; }
    else { setError('qf-name', 'err-name', false); }
    if (!isValidPhone(phone)) { setError('qf-phone', 'err-phone', true); valid = false; }
    else { setError('qf-phone', 'err-phone', false); }
    if (!vehicle) { setError('qf-vehicle', 'err-vehicle', true); valid = false; }
    else { setError('qf-vehicle', 'err-vehicle', false); }
    if (!message) { setError('qf-message', 'err-message', true); valid = false; }
    else { setError('qf-message', 'err-message', false); }

    if (!valid) return;

    /* Loading */
    submit.classList.add('loading');
    submit.disabled = true;
    submit.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Sending…</span>';

    /* ── 1. Send email via Formsubmit.co (zero-config, goes to Gmail) ── */
    try {
      const response = await fetch('https://formsubmit.co/ajax/omsakthiautospares1974@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `New Spare Parts Enquiry from ${name}`,
          _template: 'table',
          _captcha: 'false',
          'Customer Name': name,
          'Phone Number': phone,
          'Vehicle Type': vehicle,
          'Part Required': part || 'Not specified',
          'Message': message,
        })
      });
      const result = await response.json();
      if (result.success !== 'true' && result.success !== true) {
        console.warn('Formsubmit response:', result);
      }
    } catch (err) {
      console.warn('Email send error (WhatsApp will still open):', err);
    }

    /* ── 2. Open WhatsApp simultaneously ── */
    const waText = encodeURIComponent(
      `*New Enquiry – OMM Sakthi Auto Spares*\n\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `🚗 Vehicle: ${vehicle}\n` +
      `🔧 Part: ${part || 'Not specified'}\n` +
      `💬 Message: ${message}`
    );
    window.open(`https://wa.me/918610428823?text=${waText}`, '_blank');

    /* Show success & reset */
    form.reset();
    success.classList.add('show');
    resetBtn();
    setTimeout(() => success.classList.remove('show'), 8000);
  });

})();




