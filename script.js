const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰';
}));
document.querySelectorAll('.menu-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.menu-tab').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected','false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected','true');
  const filter = tab.dataset.filter;
  document.querySelectorAll('.price-panel').forEach(panel => { panel.hidden = filter !== 'all' && panel.dataset.category !== filter; });
}));
document.getElementById('year').textContent = new Date().getFullYear();


// Theme switcher: remembers the visitor's choice on this device.
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('brewchews-theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.innerHTML = (dark ? '☀' : '◐') + ' <span>' + (dark ? 'Light' : 'Dark') + '</span>';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  if (dark) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  localStorage.setItem('brewchews-theme', dark ? 'dark' : 'light');
  updateThemeButton();
});

// English/Hindi switch. Menu item names and brand names remain recognisable.
const translations = {
  'OPEN EVERY EVENING':'हर शाम खुला',
  'GOOD FOOD, GOOD MOOD':'अच्छा खाना, अच्छा मूड',
  'The menu':'मेन्यू','The spot':'हमारी जगह','Find us':'हमें खोजें',
  'Chat on WhatsApp':'व्हाट्सऐप पर बात करें',
  'KHARADI, PUNE':'खराड़ी, पुणे',
  'A little bite.':'छोटी-सी बाइट।','A big':'बड़ी-सी','happy.':'खुशी।',
  'Momos to munch, waffles to share, fries to finish and coolers to sip. Your evening cravings have a new favourite corner.':'मोमोज़, वॉफल्स, फ्राइज़ और ठंडे ड्रिंक्स — शाम की भूख के लिए आपकी नई पसंदीदा जगह।',
  'Explore the menu':'मेन्यू देखें','Order or enquire on WhatsApp ↗':'व्हाट्सऐप पर ऑर्डर या पूछताछ ↗',
  'Made for your':'आपकी शाम की','evening cravings.':'क्रेविंग्स के लिए।',
  'SCROLL TO GET HUNGRY':'भूख बढ़ाने के लिए नीचे जाएँ',
  'STEAMED MOMOS':'स्टीम्ड मोमोज़','CRISPY FRIES':'क्रिस्पी फ्राइज़','WAFFLE MOMENTS':'वॉफल का मज़ा','COOL MOJITOS':'ठंडे मॉकटेल',
  'MADE FRESH. PRICED FAIR.':'ताज़ा बना, सही दाम।',
  'The Brewchews':'ब्रूच्यूज़ का','menu board.':'मेन्यू।',
  'Street-food favourites, sweet waffle moments and chilled drinks. Pick your craving.':'स्ट्रीट-फूड के पसंदीदा स्वाद, मीठे वॉफल्स और ठंडे ड्रिंक्स। अपनी पसंद चुनें।',
  'All items':'सभी आइटम','Beverages':'ड्रिंक्स','Waffles':'वॉफल्स','Momos':'मोमोज़','Fries':'फ्राइज़',
  'COLD, COLOURFUL & REFRESHING':'ठंडे, रंगीन और ताज़गीभरे','Cool down with a Brewchews favourite.':'ब्रूच्यूज़ के पसंदीदा ड्रिंक के साथ तरोताज़ा हों।',
  'A LITTLE SWEET MOMENT':'थोड़ा मीठा हो जाए','Warm waffle slices for the sweet tooth.':'मीठे के शौकीनों के लिए गरमागरम वॉफल स्लाइस।',
  'GO ON, MAKE IT A DESSERT':'इसे डेज़र्ट बनाइए',
  'STEAMED, FRIED & TANDOORI':'स्टीम्ड, फ्राइड और तंदूरी','Little parcels. Big cravings.':'छोटे-छोटे मोमोज़, बड़ी क्रेविंग्स।',
  'VEG MOMOS':'वेज मोमोज़','NON-VEG MOMOS':'नॉन-वेज मोमोज़',
  'CRISPY, SALTY, LOADED':'क्रिस्पी, नमकीन और लोडेड','For sharing. Or absolutely not.':'शेयर करने के लिए… या बिल्कुल नहीं।',
  'Prices transcribed from the menu-board photos you shared. Please confirm any hard-to-read item names before publishing.':'दिए गए मेन्यू बोर्ड की तस्वीरों से कीमतें लिखी गई हैं। प्रकाशित करने से पहले अस्पष्ट नाम और कीमतें जाँच लें।',
  'Order on WhatsApp':'व्हाट्सऐप पर ऑर्डर करें',
  'YOUR EVENING HANGOUT':'आपकी शाम का ठिकाना','YOUR NEXT CRAVING IS CLOSER THAN YOU THINK':'आपकी अगली क्रेविंग पास ही है',
  'Meet you':'मिलते हैं','after six.':'शाम छह बजे के बाद।',
  'That post-work bite. A quick catch-up. One more waffle. Brewchews is your neighbourhood stop for the little things that make an evening better.':'काम के बाद कुछ खाने का मन हो, दोस्तों से मिलना हो या एक और वॉफल — शाम को बेहतर बनाने के लिए ब्रूच्यूज़ आपका अपना ठिकाना है।',
  'Come find your corner':'अपनी पसंदीदा जगह पर आइए',
  'Find your way':'रास्ता खोजें','to Brewchews.':'ब्रूच्यूज़ तक।',
  'COME SAY HELLO':'मिलने आइए','Right here in Kharadi.':'खराड़ी में, यहीं।',
  'Get directions':'रास्ता देखें','EVENING PLANS':'शाम की प्लानिंग','We’re an evening thing.':'हम शाम को खुलते हैं।',
  'Every day · Please check with us for holiday updates.':'रोज़ · छुट्टियों के समय के लिए हमसे पूछें।',
  'LET’S TALK FOOD':'खाने की बात करें','Call, text or slide in.':'कॉल करें या मैसेज भेजें।',
  'Questions, cravings or a menu request? We’re just a tap away.':'कोई सवाल, क्रेविंग या मेन्यू चाहिए? बस एक टैप दूर हैं।',
  'WhatsApp us ↗':'व्हाट्सऐप करें ↗','Call now ↗':'अभी कॉल करें ↗'
};
const languageToggle = document.getElementById('language-toggle');
let currentLanguage = localStorage.getItem('brewchews-language') || 'en';
function applyLanguage() {
  const hindi = currentLanguage === 'hi';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.parentElement.closest('script,style')) {
      const original = node.nodeValue.trim();
      if (hindi && translations[original]) node.nodeValue = node.nodeValue.replace(original, translations[original]);
      else if (!hindi) {
        const reverse = Object.entries(translations).find(([,value]) => value === original);
        if (reverse) node.nodeValue = node.nodeValue.replace(original, reverse[0]);
      }
    }
  }
  languageToggle.innerHTML = hindi ? 'EN <span>English</span>' : 'हि <span>हिन्दी</span>';
  languageToggle.setAttribute('aria-label', hindi ? 'Switch language to English' : 'भाषा हिंदी में बदलें');
  document.documentElement.lang = hindi ? 'hi' : 'en';
}
applyLanguage();
languageToggle.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
  localStorage.setItem('brewchews-language', currentLanguage);
  applyLanguage();
});
