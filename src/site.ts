/**
 * Every page of the site, in menu order.
 *
 * The one place a new page is registered: the home menu, the page's <head>
 * and the prerender list all read this. The route itself comes from the
 * folder (`src/pages/<path>/index.vue`), so the URL is the folder name — the
 * same URLs the old single-file pages had.
 *
 * Plain data with no imports, because `vite.config.ts` reads it too.
 */
export type Lang = 'tr' | 'en' | 'zh'

/** The app's name, shown in titles, the header and the footer. */
export const BRAND = 'reinihongo'
/**
 * Where the site lives: canonical links, og:url and the sitemap point here.
 * The old GitHub Pages copy redirects to it (see index.html).
 */
export const SITE_ORIGIN = 'https://reinihongo.vercel.app'

/** rei-kit's palettes. Each page picks one; the shared layout does the rest. */
export type Palette =
  | 'rei'
  | 'nord'
  | 'dracula'
  | 'catppuccin'
  | 'solarized'
  | 'gruvbox'
  | 'tokyo-night'
  | 'rose-pine'
  | 'sakura'
  | 'matcha'

export interface SitePage {
  path: string
  icon: string
  title: string
  description: string
  palette: Palette
  /** Languages the page's content exists in. One means no language switch. */
  langs: readonly Lang[]
  /** Which home-menu block it sits in. */
  group?: Group
  /**
   * Kept as a page (route, head, prerender, saved progress) but not listed in
   * the home menu: it is reached from another page of the same source.
   */
  hidden?: boolean
  /** The menu card in English (title and description above are Turkish). */
  en: { title: string; description: string }
}

export type Group = 'jlpt' | 'grammar' | 'kanji' | 'phrases'

export interface MenuGroup {
  id: Group
  /** Icon name, drawn by the home page (lucide). */
  icon: 'grammar' | 'jlpt' | 'kanji' | 'phrases'
  title: string
  description: string
  en: { title: string; description: string }
}

/** The home menu's blocks, in order: one square tile each, two per row (an odd last one spans the row). */
export const GROUPS: readonly MenuGroup[] = [
  {
    id: 'grammar',
    icon: 'grammar',
    title: 'Gramer',
    description: 'N3 (Blue Book, final tekrar, çıkmış sorular), N4 ve N5',
    en: { title: 'Grammar', description: 'N3 (Blue Book, final review, past papers), N4 and N5' },
  },
  {
    id: 'kanji',
    icon: 'kanji',
    title: 'Kanji',
    description: 'Radikaller ve Kanji Book 2',
    en: { title: 'Kanji', description: 'Radicals and Kanji Book 2' },
  },
  {
    id: 'phrases',
    icon: 'phrases',
    title: 'İş · İfadeler',
    description: 'Matsuya ve Business Nihongo',
    en: { title: 'Work · Expressions', description: 'Matsuya and Business Nihongo' },
  },
]

export const HOME: SitePage = {
  path: '/',
  icon: '日',
  title: BRAND,
  description:
    'reinihongo, ücretsiz Japonca öğrenme uygulaması: gramer, okuma, kanji, iş yeri ifadeleri ve JLPT N5–N3 hazırlığı; furigana ve tekrar eden testlerle.',
  palette: 'nord',
  langs: ['tr', 'en'],
  en: {
    title: BRAND,
    description:
      'reinihongo, a free Japanese learning app: grammar, reading, kanji, workplace expressions and JLPT N5–N3 prep.',
  },
}

export const PAGES: readonly SitePage[] = [
  {
    path: '/is-sinavi/',
    icon: '話',
    title: 'Sınav Uygulamaları',
    description: 'Rol yapma (A·B·C), yazılı sınav, keigo, kompozisyon ve konuşma için ayrı ayrı çalışma ve testler; her cümlenin altında Türkçesi.',
    palette: 'rei',
    langs: ['tr'],
    group: 'phrases',
    hidden: true,
    en: {
      title: 'Business Japanese · 3 Exams',
      description: 'Role-play, written test and keigo, each with its own study and tests.',
    },
  },
  {
    path: '/chukyu1/',
    icon: '期',
    title: '中級I 期末試験',
    description:
      'Okulun dönem sonu sınavları (14–18 Aralık): takvim, her sınavın hazırlık sayfası, kelime ve keigo testleri, rol yapma, kompozisyon ve konuşma provası.',
    palette: 'rei',
    langs: ['tr'],
    group: 'phrases',
    hidden: true,
    en: {
      title: 'Intermediate I Term Exams',
      description:
        'The school term-end exams: calendar, a prep page per exam, vocab and keigo tests, role-play, essay and speech practice.',
    },
  },
  {
    path: '/n5/',
    icon: '五',
    title: 'N5 Gramer',
    description: 'N5 dilbilgisi: fiil çekimleri, partikeller, N5 kanjileri, örnek cümleler ve quizler.',
    palette: 'rose-pine',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'N5 Grammar',
      description: 'N5 grammar: verb forms, particles, N5 kanji, example sentences and quizzes.',
    },
  },
  {
    path: '/n4/',
    icon: '四',
    title: 'N4 Gramer',
    description:
      'JLPT N4 dilbilgisinin tamamı: 46 konu, N4 kanji ve kelime, quizler; ayrıca 13・14・15課 dersleri ve testleri.',
    palette: 'gruvbox',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'N4 Grammar',
      description:
        'All of JLPT N4 grammar: 46 topics, N4 kanji and vocabulary, quizzes; plus lessons 13・14・15 and their tests.',
    },
  },
  {
    path: '/n4/13-15/',
    icon: '課',
    title: 'N4 – Gramer 13-15',
    description: '13・14・15課 gramer konuları, diyaloglar ve iki test.',
    palette: 'catppuccin',
    langs: ['tr', 'en', 'zh'],
    group: 'grammar',
    hidden: true,
    en: { title: 'N4 Grammar 13–15', description: 'Lessons 13・14・15: grammar points, dialogues and two tests.' },
  },
  {
    path: '/blue-book/',
    icon: '青',
    title: 'N3 Blue Book',
    description: 'Okuldaki mavi kitap: okuma metinleri, gramer, kelime oyunu, alıştırma ve test — ders ders.',
    palette: 'tokyo-night',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'N3 Blue Book',
      description:
        'The blue book from school: reading texts, grammar, word game, exercises and tests, lesson by lesson.',
    },
  },
  {
    path: '/past-n3/',
    icon: '過',
    title: 'N3 Çıkmış Sorular',
    description: 'Çıkmış JLPT N3 sınavları: her soru çözümüyle, okuma metinleri satır satır, dinleme sesli ve metinli.',
    palette: 'solarized',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'Past N3 Papers',
      description:
        'Past JLPT N3 exams: every question explained, readings line by line, listening with audio and script.',
    },
  },
  {
    path: '/n3-kelime/',
    icon: '体',
    title: 'Temel Kelime Grupları',
    description: 'JLPT N3 için vücut uzuvları, duygular ve sık sıfatlar: görselli kartlar, sınav ipuçları ve testler.',
    palette: 'rei',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'Key Word Groups',
      description: 'Body parts, feelings and common adjectives for JLPT N3, with pictures, exam tips and tests.',
    },
  },
  {
    path: '/n3-acil/',
    icon: '急',
    title: 'Acil Durum · N3 Gramer Hapları',
    description:
      'Sınavdan önceki son saatler: kesin çıkan gramerler, blok blok mini testler ve tek sayfada hepsine göz atma.',
    palette: 'rei',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'Emergency · N3 Grammar Pills',
      description: 'The last hours before the exam: must-know grammar, mini tests per block and a one-page overview.',
    },
  },
  {
    path: '/n3-final/',
    icon: '終',
    title: 'N3 Final Gramer',
    description:
      'Sınavdan önceki son 5 gün: öncelikli gramer, benzer kalıpların karşılaştırması, strateji, 30 soruluk tanı testi ve zayıflık profili.',
    palette: 'solarized',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'N3 Final Grammar',
      description:
        'The last 5 days before the exam: priority grammar, look-alike comparisons, strategy, a 30-question diagnostic.',
    },
  },
  {
    path: '/kanji-n3-book/',
    icon: '読',
    title: 'N3 Okuma · Dinleme',
    description: 'N3 okuma (問題4・5) metinleri ve soruları, dinleme (聴解) dersleri: adım adım, nedenleriyle.',
    palette: 'sakura',
    langs: ['tr'],
    group: 'grammar',
    en: {
      title: 'N3 Reading · Listening',
      description: 'N3 reading (問題4・5) passages and questions, listening (聴解) lessons, step by step.',
    },
  },
  {
    path: '/kanji-book-2/',
    icon: '字',
    title: 'Kanji Book 2',
    description: '18 ünitede 210 kanji: en bilinen kelimeler, furigana, ünite ve dört ünitelik testler.',
    palette: 'nord',
    langs: ['tr'],
    group: 'kanji',
    en: {
      title: 'Kanji Book 2',
      description: '210 kanji in 18 units: common words, furigana, unit tests and four-unit tests.',
    },
  },
  {
    path: '/radikaller/',
    icon: '部',
    title: 'Radikaller',
    description: '55 radikal (部首), 378 N3 kanji ve kelimeleri: liste, arama ve radikal/kanji testleri.',
    palette: 'rei',
    langs: ['tr'],
    group: 'kanji',
    en: {
      title: 'Radicals',
      description: '43 radicals (部首), 347 N3 kanji and their words: in-depth lessons and tests.',
    },
  },
  {
    path: '/matsuya/',
    icon: '丼',
    title: 'Matsuya Kelimeleri',
    description: 'Matsuya iş yeri kelimeleri: menü, sipariş, fiş, mutfak ve talimatlar.',
    palette: 'matcha',
    langs: ['tr'],
    group: 'phrases',
    en: {
      title: 'Matsuya Vocabulary',
      description: 'Matsuya workplace Japanese: menu, orders, slips, kitchen and instructions.',
    },
  },
  {
    path: '/business-nihongo/',
    icon: '商',
    title: 'Business Nihongo',
    description: 'ISI ビジネス日本語 中級Ⅰ: şirket duyurusu okuma, 敬語 ile davet, iş yazışması kalıpları.',
    palette: 'rei',
    langs: ['tr'],
    group: 'phrases',
    en: {
      title: 'Business Nihongo',
      description: 'ISI ビジネス日本語 中級Ⅰ: reading company notices, inviting with 敬語, business writing patterns.',
    },
  },
]

export const sitePaths = [HOME, ...PAGES].map((p) => p.path)
