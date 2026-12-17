const A = '/assets/'
export const LINKS = { linkedin:'https://www.linkedin.com/in/nakul-chinchole-52a798336', github:'https://github.com/nakulchinchole' }
export const NAV = [['home','Home'],['about','About'],['projects','Projects'],['skills','Skills'],['education','Education'],['recognition','Recognition'],['contact','Contact']]
export const SKILLS = [
 ['Programming',['C','C++','Python']],
 ['Computer Science',['Data Structures and Algorithms','Object-Oriented Programming','Problem Solving']],
 ['Development',['HTML','CSS','JavaScript','Web Development']],
 ['Tools & Other',['Git','GitHub','AI Tools','Prompt Engineering','Team Collaboration','Communication']]]
export const PROJECTS = [
 { no:'01', layout:'wide', name:'BITE', sub:'Food Ordering Website',
  overview:'BITE is a food ordering website designed to support customers, delivery partners and administrators through a connected ordering experience.',
  problem:'Food ordering involves several people at once: customers who browse and order, delivery partners who fulfil, and administrators who manage restaurants and menus. Each needs a clear view of the same orders.',
  solution:'A database-driven website where customers, delivery partners and administrators each get their own interface, with restaurant, menu and order data stored and managed in MySQL.',
  features:['User registration and login','Food and restaurant discovery','Food categories and menu presentation','Food ordering experience','Order history and order tracking','Delivery partner dashboard','Restaurant and menu management','Admin dashboard and order management'],
  tech:['HTML','CSS','MySQL','Database Management Systems'],
  contribution:'Built as a database-focused project using HTML, CSS and MySQL. The screens shown are from the running application.',
  shots:[{src:A+'bite-homepage.png',label:'Discover',alt:'BITE home screen with search, cuisine category filters and top restaurants'},
   {src:A+'bite-admin-dashboard.png',label:'Admin dashboard',alt:'BITE admin panel with order summary and a recent orders table'},
   {src:A+'bite-login.png',label:'Login',alt:'BITE login screen with email and password fields'}],
  links:[{t:'View project assets',h:'https://drive.google.com/drive/folders/1mIzv8Lfu7KRbfoqKVgxiygDa1F3HOhsI'}] },
 { no:'02', layout:'split', name:'Roommate Sync', sub:'Lifestyle-Based Roommate Compatibility Platform',
  overview:'Roommate Sync is a lifestyle-based roommate compatibility platform that helps people discover suitable roommates through their preferences, habits and lifestyle compatibility.',
  problem:'Finding a roommate usually comes down to location and rent, while daily habits like sleep schedule and cleanliness decide whether sharing a home actually works.',
  solution:'Members create a profile with lifestyle preferences and browse matches ranked by a compatibility score, then save profiles and start a conversation inside the app.',
  features:['User authentication','Profile creation','Preference-based roommate discovery','Compatibility scores','Saved profiles','Messaging','Notifications','Account settings','Personalized matching insights'],
  tech:['HTML5','CSS3','JavaScript','Firebase Authentication'],
  contribution:'A personal project that I designed and developed myself.',
  shots:[{src:A+'roommate-sync-discover.png',label:'Discover',alt:'Roommate Sync discover page with match cards, compatibility percentages and filters'},
   {src:A+'roommate-sync-messages.png',label:'Messages',alt:'Roommate Sync messages page with a conversation list and chat window'}],
  links:[{t:'Visit live website',h:'https://nakulchinchole.github.io/roommate/'}] }]
