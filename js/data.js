
// Helper - build emoji from codepoints (avoids encoding issues)
function e(){return String.fromCodePoint.apply(String,arguments);}

var PACK_DATA = [
  {name:'Meme Lords 2025',    emojis:[e(0x1F602),e(0x1F480),e(0x1F923),e(0x1F62D)], count:30, color:'#1E1E2E', author:'@memegod',    downloads:'142K'},
  {name:'Anime Vibes',        emojis:[e(0x2728),e(0x1F338),e(0x1F3AD),e(0x1F4AB)],  count:25, color:'#2E1E2E', author:'@animepack',   downloads:'98K'},
  {name:'Fire Reactions',     emojis:[e(0x1F525),e(0x26A1),e(0x1F4A2),e(0x1F624)],  count:20, color:'#2E1E1E', author:'@reactking',   downloads:'210K'},
  {name:'Wholesome Pack',     emojis:[e(0x1FAF6),e(0x1F495),e(0x1F308),e(0x1F97A)], count:22, color:'#1E2E1E', author:'@goodvibes',   downloads:'76K'},
  {name:'Nollywood Frenzy',   emojis:[e(0x1F451),e(0x1F4AF),e(0x1F389),e(0x1F60E)], count:28, color:'#2E2A1E', author:'@naija_packs', downloads:'55K'},
  {name:'K-pop Stans',        emojis:[e(0x1F485),e(0x1F3B8),e(0x1F31F),e(0x1F496)], count:35, color:'#1E1E2E', author:'@kpoplover',   downloads:'189K'},
  {name:'Cursed Energy',      emojis:[e(0x1F921),e(0x1F47E),e(0x1F480),e(0x1F3AA)], count:18, color:'#2A1E2E', author:'@cursedone',   downloads:'63K'},
  {name:'Foodie Flex',        emojis:[e(0x1F355),e(0x1F525),e(0x1F60B),e(0x2728)],  count:24, color:'#2E2E1E', author:'@foodmoji',    downloads:'41K'}
];

var EXTRA_PACKS = [
  {name:'Lagos Slangs',       emojis:[e(0x1F525),e(0x1F602),e(0x1F451),e(0x1F389)], count:22, color:'#2E2A1E', author:'@lagosboy',   downloads:'88K'},
  {name:'Gen Z Pack',         emojis:[e(0x1F480),e(0x1F62D),e(0x1F921),e(0x1F485)], count:30, color:'#1E1E2E', author:'@genzvibes',  downloads:'304K'},
  {name:'Bollywood Drama',    emojis:[e(0x1F60D),e(0x1F494),e(0x1F3AD),e(0x2728)],  count:28, color:'#2E1A1E', author:'@bolly_fan',  downloads:'73K'},
  {name:'Frog Hours',         emojis:[e(0x1F438),e(0x1F319),e(0x2615),e(0x1F480)],  count:16, color:'#1E2E1E', author:'@frog_life',  downloads:'127K'},
  {name:'Soccer Mania',       emojis:[e(0x26BD),e(0x1F3C6),e(0x1F624),e(0x1F525)],  count:20, color:'#1E2A1E', author:'@goaaal',     downloads:'56K'},
  {name:'Butterfly Effect',   emojis:[e(0x1F98B),e(0x1F338),e(0x1F4AB),e(0x1F308)], count:24, color:'#2A1E2E', author:'@aestpack',   downloads:'91K'},
  {name:'Monday Mood',        emojis:[e(0x1F629),e(0x2615),e(0x1F480),e(0x1F643)],  count:18, color:'#2E2E2E', author:'@workmemes',  downloads:'44K'},
  {name:'Party All Night',    emojis:[e(0x1F389),e(0x1F973),e(0x1F3B8),e(0x1F525)], count:26, color:'#2E1E2E', author:'@partytime',  downloads:'162K'}
];

var ALL_PACKS = PACK_DATA.concat(EXTRA_PACKS);

var CATEGORIES = [
  {emoji:e(0x1F602), name:'Funny',      count:'180K packs'},
  {emoji:e(0x2764)+e(0xFE0F), name:'Love', count:'94K packs'},
  {emoji:e(0x1F525), name:'Trending',   count:'45K packs'},
  {emoji:e(0x1F30D), name:'Nollywood',  count:'12K packs'},
  {emoji:e(0x1F338), name:'Anime',      count:'67K packs'},
  {emoji:e(0x26BD),  name:'Sports',     count:'28K packs'},
  {emoji:e(0x1F389), name:'Celebrate',  count:'53K packs'},
  {emoji:e(0x1F624), name:'Reactions',  count:'110K packs'},
  {emoji:e(0x1F3B8), name:'Music',      count:'31K packs'},
  {emoji:e(0x1F485), name:'Aesthetic',  count:'77K packs'},
  {emoji:e(0x1F921), name:'Cursed',     count:'22K packs'},
  {emoji:e(0x1F308), name:'Pride',      count:'18K packs'}
];

var STICKER_EMOJIS = [
  e(0x1F602),e(0x1F525),e(0x1F480),e(0x1F62D),e(0x2728),e(0x1F389),
  e(0x1F440),e(0x1F4AF),e(0x1F923),e(0x1F60D),e(0x1F97A),e(0x1F624),
  e(0x1F485),e(0x1F60E),e(0x1F92F),e(0x1F635),e(0x1FAF6),e(0x2764)+e(0xFE0F),
  e(0x1F494),e(0x1F308),e(0x26A1),e(0x1F3AD),e(0x1F355),e(0x1F98B),
  e(0x1F338),e(0x1F3B8),e(0x1F3C6),e(0x1F451),e(0x1F3AF),e(0x1F30A),
  e(0x1F680),e(0x1F984),e(0x1F438),e(0x1F921),e(0x1F47E),e(0x1F3AA)
];

// Collection emojis
var COLL_EMOJIS = [
  e(0x1F525),e(0x1F480),e(0x1F602),e(0x2728),e(0x2764)+e(0xFE0F),e(0x1F389),
  e(0x1F485),e(0x1F338),e(0x1F3B8),e(0x1F438),e(0x1F308),e(0x1F4AB),
  e(0x26A1),e(0x1F98B),e(0x1F3AD),e(0x1F60E)
];
