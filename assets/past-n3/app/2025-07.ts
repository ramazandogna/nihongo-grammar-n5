// Cevaplar kâğıttan (soru kitapçığı) çıkarıldı: "2025年7月日语N3答案.jpg" anahtar dosyası bu kâğıtla eşleşmiyor.
// 聴解 boş: ses/metin yok, sorular sayfadan cevaplanamıyor.
import type { Exam } from '@/pages/past-n3/types'
import { BUNPOU } from './2025-07.bunpou'
import { CHOUKAI } from './2025-07.choukai'
import { MOJI } from './2025-07.moji'

export default {
  id: '2025-07',
  title: '2025年7月 · N3',
  sections: [...MOJI, ...BUNPOU, ...CHOUKAI],
} satisfies Exam
