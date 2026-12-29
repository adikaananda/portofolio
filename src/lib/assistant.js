// Answers questions about Adika from the facts in src/data/site.js, in English or Indonesian.
// It runs in the browser: no key, no cost, and it never invents an answer.
import { awards, journey, profile, projects, skills } from '../data/site'

const INDONESIAN = new Set('apa apakah siapa yang dia berapa bagaimana gimana dimana mana kapan kenapa kontak hubungi proyek projek pengalaman bisa saya kamu aku kuliah kampus prestasi juara penghargaan sertifikat keahlian kemampuan halo hai terima kasih makasih ada dan dengan untuk pernah punya buat dibuat tentang jelaskan ceritakan bahasa kerja magang lomba menang asal tinggal organisasi selamat pagi siang malam tolong dong nya ini itu di dari'.split(' '))
const clean = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim()

function near(a, b) {
  if (a === b) return true
  if (a.length < 5 || b.length < 5) return false
  if (a.startsWith(b) || (b.startsWith(a) && b.length - a.length < 4)) return true
  if (Math.abs(a.length - b.length) > 1) return false
  // one typo: a wrong, missing, extra or swapped letter
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const x = a.slice(i), y = b.slice(i)
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
}
const has = (words, keys) => words.some((w) => keys.some((k) => near(w, k)))
const list = (a, and) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a.at(-1)}`)

const stack = [...new Set([...skills.flatMap((s) => s.items), ...projects.flatMap((p) => p.tech)])]
const alias = { js: 'JavaScript', reactjs: 'React', rn: 'React Native', tailwind: 'Tailwind CSS', sql: 'MySQL', mysql: 'MySQL', py: 'Python' }
const OTHER = 'typescript vue angular svelte nextjs next node nodejs express docker kubernetes aws azure gcp golang go rust kotlin swift ruby django fastapi spring graphql mongodb postgresql postgres redis tensorflow pytorch photoshop illustrator wordpress c++ c# excel tableau'.split(' ')

function findSkill(text, words) {
  const byLength = [...stack].sort((a, b) => b.length - a.length)
  return byLength.find((s) => s.length > 1 && ` ${text} `.includes(` ${clean(s)} `))
    ?? words.map((w) => alias[w]).find(Boolean)
    ?? (/\b(bahasa|language|skill|pakai|use|know|bisa) c(?![\p{L}\p{N}+#])/u.test(text) ? 'C' : undefined)
}

const line = (a) => `${a.place}, ${a.event}${a.note ? ` (${a.note})` : ''}, ${a.year}`

const TOPICS = [
  { id: 'contact', keys: ['contact', 'email', 'mail', 'reach', 'hire', 'hiring', 'recruit', 'linkedin', 'instagram', 'github', 'phone', 'whatsapp', 'wa', 'hp', 'kontak', 'hubungi', 'menghubungi', 'rekrut', 'nomor', 'telepon'],
    en: () => `Email ${profile.email}, or use the form at the bottom of this page. He is also on LinkedIn, GitHub and Instagram.`,
    id_: () => `Kirim email ke ${profile.email}, atau pakai formulir di bagian bawah halaman ini. Dia juga ada di LinkedIn, GitHub, dan Instagram.`, go: 'contact' },
  { id: 'cv', keys: ['cv', 'resume', 'curriculum'],
    en: () => 'You can download his CV here.', id_: () => 'CV-nya bisa diunduh di sini.', go: 'cv' },
  { id: 'work', keys: ['available', 'availability', 'internship', 'intern', 'job', 'opportunity', 'opportunities', 'freelance', 'magang', 'kerja', 'lowongan', 'tersedia'],
    en: () => `Yes, he is available for opportunities. The quickest way to talk is ${profile.email}.`,
    id_: () => `Ya, dia terbuka untuk kesempatan baru. Paling cepat lewat ${profile.email}.`, go: 'contact' },
  { id: 'awards', keys: ['award', 'awards', 'win', 'won', 'winner', 'achievement', 'achievements', 'competition', 'competitions', 'certificate', 'certificates', 'medal', 'prize', 'prestasi', 'juara', 'penghargaan', 'lomba', 'menang', 'sertifikat', 'kompetisi', 'medali'],
    en: (w) => awardAnswer(w, 'en'), id_: (w) => awardAnswer(w, 'id'), go: 'achievements' },
  { id: 'projects', keys: ['project', 'projects', 'portfolio', 'built', 'build', 'made', 'apps', 'app', 'application', 'proyek', 'projek', 'karya', 'aplikasi', 'membuat', 'dibuat', 'buat'],
    en: () => `He has worked on ${projects.length} projects: ${list(projects.map((p) => p.title), 'and')}. Ask about any of them by name.`,
    id_: () => `Ada ${projects.length} project: ${list(projects.map((p) => p.title), 'dan')}. Tanyakan salah satunya untuk detailnya.`, go: 'projects' },
  { id: 'skills', keys: ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'tools', 'programming', 'languages', 'framework', 'keahlian', 'kemampuan', 'teknologi', 'skillnya', 'pemrograman', 'coding'],
    en: () => skills.map((s) => `${s.group}: ${s.items.join(', ')}`).join('. ') + '.',
    id_: () => skills.map((s) => `${{ Language: 'Bahasa pemrograman', Design: 'Desain' }[s.group] ?? s.group}: ${s.items.join(', ')}`).join('. ') + '.', go: 'skills' },
  { id: 'study', keys: ['study', 'studies', 'studying', 'education', 'university', 'college', 'degree', 'major', 'campus', 'student', 'kuliah', 'kampus', 'universitas', 'jurusan', 'pendidikan', 'mahasiswa', 'belajar'],
    en: () => 'He studies Computer Science (Informatics) at Universitas Udayana in Bali, since 2024. He also trained as a fullstack web developer at Koding Akademi.',
    id_: () => 'Dia kuliah Informatika di Universitas Udayana, Bali, sejak 2024. Dia juga mengikuti pelatihan Fullstack Web Developer di Koding Akademi.', go: 'journey' },
  { id: 'experience', keys: ['experience', 'experiences', 'organisation', 'organization', 'himaif', 'leadership', 'role', 'pengalaman', 'organisasi', 'jabatan'],
    en: () => `${journey[0].title} at ${journey[0].place} since October 2024, plus team projects taken to competitions such as NEST UI and PLN ICE.`,
    id_: () => 'Staf Divisi Minat dan Bakat HIMAIF Udayana sejak Oktober 2024, ditambah project tim yang dibawa ke lomba seperti NEST UI dan PLN ICE.', go: 'journey' },
  { id: 'place', keys: ['where', 'live', 'lives', 'located', 'location', 'city', 'based', 'dimana', 'tinggal', 'asal', 'lokasi', 'kota', 'alamat'],
    en: () => `He is based in ${profile.location}.`, id_: () => 'Dia tinggal di Denpasar, Bali.' },
  { id: 'about', keys: ['who', 'about', 'yourself', 'introduce', 'adika', 'kadek', 'siapa', 'tentang', 'profil', 'ceritakan', 'perkenalkan'],
    en: () => 'Kadek Adika Ananda Aryana is an Informatics undergraduate at Universitas Udayana, Bali. He builds AI and digital products in healthcare, infrastructure and sustainability, and has won 1st place at NEST UI 2026 and Badung Innovation Festival 2025.',
    id_: () => 'Kadek Adika Ananda Aryana adalah mahasiswa Informatika Universitas Udayana, Bali. Dia membuat produk AI dan digital di bidang kesehatan, infrastruktur, dan lingkungan, serta meraih Juara 1 NEST UI 2026 dan Badung Innovation Festival 2025.', go: 'about' },
]

function awardAnswer(words, lang) {
  const year = [2025, 2026].find((y) => words.includes(String(y)))
  const pick = awards.filter((a) => (year ? a.year === year : /1st|gold/i.test(a.place)))
  const wins = awards.filter((a) => a.place !== 'Finalist').length
  const head = year
    ? (lang === 'en' ? `Results in ${year}` : `Hasil tahun ${year}`)
    : (lang === 'en' ? `${wins} awards and one national final in 2025 and 2026. The top ones` : `${wins} penghargaan dan satu final nasional di 2025 dan 2026. Yang tertinggi`)
  return `${head}: ${pick.map(line).join('; ')}.`
}

const text = (t, lang, words) => ({ text: lang === 'en' ? t.en(words) : t.id_(words), go: t.go })

export function ask(question) {
  const q = clean(question)
  const words = q.split(' ').filter(Boolean)
  const lang = words.some((w) => INDONESIAN.has(w)) ? 'id' : 'en'
  const L = (en, id) => (lang === 'en' ? en : id)

  const project = projects.find((p) => q.includes(clean(p.title)) || has(words, p.keys))
  if (project) {
    const p = project
    const parts = lang === 'en'
      ? [`${p.title}: ${p.text}`, p.award && `Result: ${p.award}.`, p.credit && `${p.credit}.`, p.tech.length && `Built with ${list(p.tech, 'and')}.`]
      : [`${p.title}: ${p.id}`, p.award && `Hasil: ${p.award}.`, p.tech.length && `Dibuat dengan ${list(p.tech, 'dan')}.`]
    return { text: parts.filter(Boolean).join(' '), go: 'projects', href: p.link, lang }
  }

  const event = awards.filter((a) => has(words, clean(a.event).split(' ').filter((w) => ['nest', 'healthineer', 'pkm', 'wiraraja', 'canvas', 'forbiscab', 'forbisda', 'supremasi', 'pln', 'badung', 'indoneris', 'itpln'].includes(w))))
  if (event.length) return { text: `${event.map(line).join('; ')}.`, go: 'achievements', lang }

  const skill = findSkill(q, words)
  if (skill) {
    const used = projects.filter((p) => p.tech.includes(skill)).map((p) => p.title)
    return { text: L(`Yes, ${skill} is part of his toolkit.${used.length ? ` He used it in ${list(used, 'and')}.` : ''}`, `Ya, dia memakai ${skill}.${used.length ? ` Contohnya di ${list(used, 'dan')}.` : ''}`), go: 'skills', lang }
  }
  const other = words.find((w) => OTHER.includes(w) && !(w === 'go' || w === 'next' || w === 'express' || w === 'spring' || w === 'swift' || w === 'excel') || ['c++', 'c#'].includes(w))
  if (other) return { text: L(`${other} is not listed on his profile, so I can't confirm it. You can ask him at ${profile.email}.`, `${other} tidak tercantum di profilnya, jadi saya tidak bisa memastikan. Tanyakan langsung ke ${profile.email}.`), go: 'contact', lang }

  const scored = TOPICS.map((t, i) => ({ t, s: Math.min(words.filter((w) => t.keys.some((k) => near(w, k))).length, t.id === 'about' ? 0.2 : 9) - i * 0.001 }))
    .filter((x) => x.s > 0.05).sort((a, b) => b.s - a.s)
  if (scored.length) return { ...text(scored[0].t, lang, words), lang }

  if (has(words, ['thanks', 'thank', 'makasih', 'terima', 'thx'])) return { text: L("You're welcome.", 'Sama-sama.'), lang }
  if (words.some((w) => ['hi', 'hello', 'hey', 'halo', 'hai', 'hallo', 'morning', 'pagi', 'siang', 'sore', 'malam'].includes(w))) return { text: L('Hello. Ask me about his projects, awards, skills or how to contact him.', 'Halo. Tanyakan soal project, prestasi, keahlian, atau cara menghubungi Adika.'), lang }

  return { text: L(`I don't have that information. I can answer about his projects, awards, skills, studies and contact details. For anything else, email ${profile.email}.`, `Saya tidak punya informasi itu. Saya bisa menjawab soal project, prestasi, keahlian, kuliah, dan kontaknya. Untuk hal lain, kirim email ke ${profile.email}.`), unknown: true, lang }
}
