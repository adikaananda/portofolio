// All text on the site lives here. Edit this file, no need to touch the components.
// Source: LinkedIn profile export (December 2026), award certificates, the project list from the previous portfolio.

export const profile = {
  name: 'Kadek Adika Ananda Aryana',
  email: 'kadekadikaananda2006@gmail.com',
  location: 'Denpasar, Bali, Indonesia',
  github: 'adikaananda',
  cv: '/profile/Kadek-Adika-Ananda-Aryana.pdf', // LinkedIn export. Replace with your own CV, same file name.
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adikaananda', handle: 'adikaananda' },
    { label: 'GitHub', href: 'https://github.com/adikaananda', handle: 'adikaananda' },
    { label: 'Instagram', href: 'https://www.instagram.com/adkannd_', handle: '@adkannd_' },
  ],
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Awards' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'journey', label: 'Experience' },
]

export const focus = ['AI', 'Software', 'UI/UX', 'Product', 'Business']

export const about = {
  lead: 'I turn real problems into working digital products.',
  body: ['Experienced in healthcare, energy and environmental projects, working with teams to take ideas from pitch to working prototype.'],
  facts: [
    { term: 'Studying', text: 'Computer Science, Universitas Udayana' },
    { term: 'Based in', text: 'Denpasar, Bali' },
    { term: 'Organisation', text: 'HIMAIF Udayana' },
    { term: 'Interested in', text: 'AI, tech products, startups' },
  ],
}

// keys and id are for the assistant: search words, and the Indonesian description.
// featured: also shown in the large showcase that changes by itself.
// repo: add a GitHub address and a View code link appears.
// image: put the file in /public with this name. Any of .png .jpg .jpeg .webp works.
export const projects = [
  {
    title: 'RespiroSense',
    featured: true,
    category: 'Health tech',
    keys: ['respirosense', 'respiro', 'breath', 'napas', 'nafas', 'pernapasan', 'kesehatan', 'health'],
    id: 'Alat yang menganalisis napas untuk membantu mendeteksi gangguan pernapasan lebih dini. Hasilnya tampil di dashboard web.',
    kind: 'Medical device and web app',
    award: '1st place, Healthineer Competition, NEST UI 2026',
    text: 'Analyses exhaled breath to help detect respiratory problems early.',
    credit: 'Built as a team',
    tech: [],
    image: ['/images/respirosense'],
  },
  {
    title: 'No Sisa',
    featured: true,
    category: 'Web',
    wide: true,
    keys: ['nosisa', 'sisa', 'restoran', 'restaurant', 'kasir', 'dapur', 'kitchen', 'food'],
    id: 'Aplikasi untuk restoran, kafe, dan katering: kasir, stok, dan prediksi porsi dalam satu tempat, lalu sisa organik disalurkan ke mitra pengolah.',
    kind: 'Web app, food business',
    text: 'Helps restaurants cook the right amount. Cashier, stock and portion forecasts in one place, with leftovers sent to recycling partners.',
    tech: ['React', 'Tailwind CSS', 'Supabase', 'Three.js'],
    link: 'https://no-sisa.vercel.app/',
    linkLabel: 'Open prototype',
    image: ['/images/no-sisa'],
  },
  {
    title: 'HomeWise',
    featured: true,
    category: 'Web',
    wide: true,
    keys: ['homewise', 'rumah', 'properti', 'property', 'house', 'kpr', 'renovasi'],
    id: 'Membantu pembeli menilai rumah sebelum membeli: risiko lokasi, kondisi bangunan, biaya renovasi, dan simulasi KPR.',
    kind: 'Web app, property',
    text: 'Checks a house before you buy it: location risk, building condition, renovation cost and mortgage simulation.',
    tech: ['React', 'Flask', 'Python', 'SQLite'],
    link: 'https://homewise-id.vercel.app/',
    linkLabel: 'Open prototype',
    image: ['/images/homewise'],
  },
  {
    title: 'GRID.ID',
    featured: true,
    category: 'Startup',
    keys: ['grid', 'gridid', 'listrik', 'electricity', 'maintenance', 'pemadaman', 'outage'],
    id: 'Menunjukkan risiko pemadaman listrik di suatu lokasi, memakai AI dan data cuaca BMKG.',
    kind: 'Web app, electricity',
    award: 'Finalist, PLN ICE 2026 startup competition',
    text: 'Shows the risk of a power outage in your area, using AI and BMKG weather data.',
    credit: 'Team from Universitas Udayana and Universitas Gadjah Mada',
    tech: [],
    image: ['/images/grid-id'],
  },
  {
    title: 'Bali Resik',
    featured: true,
    category: 'Web',
    keys: ['resik', 'sampah', 'waste', 'trash'],
    id: 'Warga melaporkan sampah lewat foto dan lokasi GPS, lalu AI mengelompokkan laporan dan menentukan prioritasnya.',
    kind: 'Web app',
    award: '2nd place in pitching and 3rd place in business, FORBISDA HIPMI Bali 2026',
    text: 'Report illegal waste with a photo and GPS. AI sets the priority.',
    credit: 'Made with Dean Ivan Ryando Damanik and I Gusti Putu Chandra Putra Artha Kusuma',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: ['/images/br'],
  },
  {
    title: 'Taksu Usada',
    featured: true,
    category: 'Mobile',
    keys: ['taksu', 'usada'],
    id: 'Aplikasi kesehatan berbasis Usada, pengobatan tradisional Bali: konsultasi, pesan jadwal terapi, dan pantau kesehatan.',
    kind: 'Mobile app',
    award: '1st place, Badung Innovation Festival 2025',
    text: 'Book and follow traditional Balinese treatments from a phone.',
    credit: 'Made with I Putu Thio Mahapradana',
    tech: ['React Native', 'Laravel', 'Flask'],
    image: ['/images/taksu', '/Projects/1 ED'],
  },
  {
    title: 'Toxic Filter',
    category: 'Extension',
    keys: ['toxic', 'filter', 'extension', 'ekstensi'],
    id: 'Ekstensi Chrome yang menyensor kata kasar di halaman web. Semua proses berjalan di dalam browser.',
    kind: 'Chrome extension',
    text: 'Hides toxic words on any web page, right inside the browser.',
    credit: 'Team of five students',
    tech: ['JavaScript', 'HTML', 'CSS'],
    link: 'https://toxic-filter.vercel.app/',
    image: ['/images/toxic-img'],
  },
  {
    title: 'Balinese Grammar Parser',
    category: 'Web',
    keys: ['parser', 'grammar', 'balinese'],
    id: 'Memeriksa struktur kalimat bahasa Bali dan menggambar pohon kalimatnya, dengan CFG dan Chomsky normal form.',
    kind: 'Web app',
    text: 'Checks a Balinese sentence and draws its parse tree.',
    credit: 'Group project, Language and Automata Theory',
    tech: ['Python', 'Flask'],
    link: 'https://balinese-grammar-parser-7irb.vercel.app/',
    image: ['/images/paarser'],
  },
  {
    title: 'EduVerse',
    category: 'UI/UX',
    keys: ['eduverse', 'edu'],
    id: 'Desain aplikasi untuk menjelajahi budaya Indonesia, pulau demi pulau.',
    kind: 'UI/UX design',
    award: '2nd place, INDONERIS 2025',
    text: 'An app to explore the cultures of Indonesia, island by island.',
    tech: ['Figma'],
    image: ['/images/edu', '/Projects/3 ED'],
  },
  {
    title: 'Nuva',
    category: 'UI/UX',
    keys: ['nuva'],
    id: 'Desain aplikasi yang mengenalkan energi nuklir dengan cara ramah, lewat permainan dan video.',
    kind: 'UI/UX design',
    award: 'Favorite winner, ITPLN 2025',
    text: 'Explains nuclear energy in a friendly way, with games and video.',
    tech: ['Figma'],
    image: ['/images/nuva', '/Projects/2 ED'],
  },
  {
    title: 'Wirata Jewelry',
    category: 'Web',
    keys: ['jewelry', 'jewellery', 'perhiasan', 'wirata', 'ecommerce'],
    id: 'Toko online dengan filter produk, pengelolaan stok, dan pembayaran.',
    kind: 'E-commerce',
    text: 'An online shop with filters, stock and payment.',
    tech: ['React', 'Laravel', 'MySQL'],
    image: ['/images/jewelry'],
  },
]

// Only these GitHub repositories are shown, in this order. New ones stay hidden until you add them here.
// repo: the exact name on GitHub. If it is deleted or made private, it disappears from the site by itself.
export const repos = [
  { repo: 'HomeWise', title: 'HomeWise', text: 'Decision support for buying a house' },
  { repo: 'no-sisa', title: 'No Sisa', text: 'Cashier, stock and portion forecasts for restaurants' },
  { repo: 'RespiroSens', title: 'RespiroSense', text: 'Breath analysis for respiratory screening' },
  { repo: 'seismo', title: 'SEISMO', text: 'Live earthquake monitoring with BMKG and USGS data' },
  { repo: 'DETEKS', title: 'DETEKS', text: 'Flags unusual medicine claims for BPJS verifiers' },
  { repo: 'sigap', title: 'SIGAP', text: 'Safer driving routes from weather data and road reports' },
  { repo: 'cultask-web', title: 'CulTask', text: 'Task training for people with intellectual disabilities' },
  { repo: 'deteksi-kerusakan-logam-glcm', title: 'Metal Defect Detection', text: 'Finds metal surface damage with GLCM image features' },
  { repo: 'Balinese-Grammar-Parser', title: 'Balinese Grammar Parser', text: 'Checks Balinese sentence structure with CFG and CNF' },
  { repo: 'toxic-filter', title: 'Toxic Filter', text: 'Chrome extension that hides toxic words' },
  { repo: 'harmoni', title: 'Harmoni', text: 'Waste management education for Bali' },
]

// certificate: file in /public/certificates. photo: file in /public/documentation.
// A button only shows when the picture exists.
export const awardsTitle = '11 awards and 1 national final'
export const awards = [
  { year: 2026, place: '1st place', event: 'Healthineer Competition, NEST UI', note: 'RespiroSense', certificate: 'nest-ui-cert', photo: 'nest-ui-2' },
  { year: 2026, place: '1st place', event: 'National PKM Competition, Universitas Wiraraja', certificate: 'pkm-cert', photo: 'pkm-1' },
  { year: 2026, place: 'Gold medal', event: 'International Business Model Canvas Competition', note: 'Eco-Friends', certificate: 'bmc-cert', photo: 'bmc-1' },
  { year: 2026, place: '2nd place', event: 'Business Plan Competition, FORBISCAB HIPMI Yogyakarta', note: 'Eco-Sphere', certificate: 'forbiscab-cert', photo: 'forbiscab-2' },
  { year: 2026, place: '2nd place', event: 'Business Pitching, FORBISDA HIPMI Bali', note: 'Bali Resik', certificate: 'forbisda-pitching-cert', photo: 'forbisda-pitching-1' },
  { year: 2026, place: '3rd place', event: 'Business Competition, FORBISDA HIPMI Bali', note: 'Bali Resik', certificate: 'forbisda-business-cert', photo: 'forbisda-business-1' },
  { year: 2026, place: '3rd place', event: 'UI/UX Design, SUPREMASI XIX', certificate: 'supremasi-uiux-cert', photo: 'supremasi-1' },
  { year: 2026, place: '3rd place', event: 'Web Programming, SUPREMASI XIX', certificate: 'supremasi-web-cert', photo: 'supremasi-1' },
  { year: 2026, place: 'Finalist', event: 'PLN ICE, startup competition', note: 'GRID.ID', certificate: 'pln-ice-cert', photo: 'pln-ice-2' },
  { year: 2025, place: '1st place', event: 'Badung Innovation Festival', note: 'Taksu Usada', certificate: 'taksu-usada-cert', photo: 'taksu-1' },
  { year: 2025, place: '2nd place', event: 'UI/UX Design, INDONERIS National IT Competition', note: 'EduVerse', certificate: 'indoneris-cert', photo: 'indoneris-1' },
  { year: 2025, place: 'Favorite winner', event: 'ITPLN National Creative Competition', note: 'Nuva', certificate: 'nuva-cert', photo: 'nuva-1' },
]

// Collage. r = width / height of the picture.
// at = [x, y, width, tilt] measured from the centre of the screen, phone = the same for phones (null hides it there).
export const gallery = {
  title: 'Behind the awards',
  text: 'The teams and stages',
  photos: [
    { photo: 'forbiscab-1', r: 1.3746, at: [-21, -16, 22, -2], phone: [4, -66, 42, -3], caption: 'FORBISCAB, Yogyakarta 2026', alt: 'Adika and four teammates on stage with the 2nd place board' },
    { photo: 'nest-ui-1', r: 0.5625, at: [-40.5, -12, 11.5, 3], phone: [-34, -55, 26, 3], caption: 'NEST UI, Universitas Indonesia 2026', alt: 'Adika holding the 1st Winner Healthineer board in front of the Universitas Indonesia rectorate' },
    { photo: 'pln-ice-2', r: 0.75, at: [-1, -15.5, 13, 2], phone: null, caption: 'Presenting GRID.ID, PLN ICE 2026', alt: 'Adika and a teammate explaining GRID.ID to visitors' },
    { photo: 'taksu-1', r: 1.594, at: [19, -17, 22, -2], phone: [3, -36, 38, 2], caption: 'Badung Innovation Festival 2025', alt: 'Adika in Balinese dress with the 1st place certificate and trophy' },
    { photo: 'pln-ice-1', r: 0.5625, at: [40, -12, 11.5, -3], phone: [38, -54, 26, 3], caption: 'PLN ICE final, Jakarta 2026', alt: 'Adika and two teammates on the PLN ICE 2026 stage' },
    { photo: 'forbisda-pitching-1', r: 0.5625, at: [-39, 13.5, 11.5, -3], phone: [-35, 53, 27, -3], caption: 'Bali Resik, FORBISDA pitching 2026', alt: 'The Bali Resik team with the 2nd place prize board' },
    { photo: 'nest-ui-2', r: 0.5625, at: [-24.5, 11, 11, 2], phone: [-8, 60, 24, 3], caption: 'RespiroSense demo, NEST UI 2026', alt: 'The team behind a table with the RespiroSense device and dashboard' },
    { photo: 'supremasi-1', r: 0.5625, at: [24.5, 11.5, 11.5, -2], phone: [18, 52, 25, -2], caption: 'SUPREMASI XIX, 2026', alt: 'Adika and two teammates holding two 3rd place certificates' },
    { photo: 'forbisda-business-1', r: 0.5625, at: [39.5, 13.5, 11.5, 3], phone: [42, 62, 24, 4], caption: 'FORBISDA, Bali 2026', alt: 'Adika holding a golden trophy and a framed certificate' },
  ],
}

export const journey = [
  { when: 'Oct 2024 to present', title: 'Staff, Interests and Talents Division', place: 'HIMAIF Udayana' },
  { when: '2024 to present', title: 'Computer Science, undergraduate', place: 'Universitas Udayana' },
  { when: 'Training', title: 'Fullstack Web Developer', place: 'Koding Akademi' },
]

// The projects under each skill come from the tech list of the projects above.
// note: shown instead of the projects.
export const skillCards = [
  { name: 'HTML', category: 'Frontend', icon: 'html5' },
  { name: 'CSS', category: 'Frontend', icon: 'css3' },
  { name: 'JavaScript', category: 'Frontend', icon: 'javascript' },
  { name: 'React', category: 'Frontend', icon: 'react' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwindcss' },
  { name: 'Flask', category: 'Backend', icon: 'flask' },
  { name: 'Laravel', category: 'Backend', icon: 'laravel' },
  { name: 'C', category: 'Language', icon: 'c' },
  { name: 'PHP', category: 'Language', icon: 'php' },
  { name: 'Java', category: 'Language', icon: 'java' },
  { name: 'Python', category: 'Language', icon: 'python' },
  { name: 'MySQL', category: 'Database', icon: 'mysql' },
  { name: 'Firebase', category: 'Database', icon: 'firebase' },
  { name: 'React Native', category: 'Mobile', icon: 'react' },
  { name: 'Flutter', category: 'Mobile', icon: 'flutter', note: 'Learning' },
  { name: 'Figma', category: 'Design', icon: 'figma' },
]
export const skills = [...new Set(skillCards.map((s) => s.category))]
  .map((group) => ({ group, items: skillCards.filter((s) => s.category === group).map((s) => s.name) }))

// The large showcase in Awards. The first picture that exists is used:
// the app mockup from /public/Projects, otherwise the certificate.
export const highlights = [
  {
    title: 'RespiroSense', kind: 'Medical device', award: '1st place', event: 'Healthineer Competition, NEST UI 2026',
    image: ['/Projects/respirosense', '/certificates/nest-ui-cert'], certificate: 'nest-ui-cert', photos: ['nest-ui-1', 'nest-ui-2'],
  },
  {
    title: 'Taksu Usada', kind: 'Mobile application', award: '1st place', event: 'Badung Innovation Festival 2025',
    image: ['/Projects/1 ED', '/certificates/taksu-usada-cert'], certificate: 'taksu-usada-cert', photos: ['taksu-1', 'taksu-2', 'taksu-3'],
  },
  {
    title: 'Nuva', kind: 'UI/UX design', award: 'Favorite winner', event: 'ITPLN National Creative Competition 2025',
    image: ['/Projects/2 ED'], certificate: 'nuva-cert', photos: ['nuva-1', 'nuva-2', 'nuva-3'],
  },
  {
    title: 'EduVerse', kind: 'UI/UX design', award: '2nd place', event: 'INDONERIS National IT Competition 2025',
    image: ['/Projects/3 ED', '/certificates/indoneris-cert'], certificate: 'indoneris-cert', photos: ['indoneris-1', 'indoneris-2', 'eduverse-1', 'eduverse-2', 'eduverse-3'],
  },
  {
    title: 'Bali Resik', kind: 'Business and web app', award: '2nd and 3rd place', event: 'FORBISDA HIPMI Bali 2026',
    image: ['/Projects/bali-resik', '/certificates/forbisda-business-cert'], certificate: 'forbisda-business-cert', photos: ['forbisda-pitching-1', 'forbisda-business-1'],
  },
]
