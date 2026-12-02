import type { Exam } from '@/pages/past-n3/types'
import { BUNPOU } from './2025-12.bunpou'
import { CHOUKAI } from './2025-12.choukai'
import { MOJI } from './2025-12.moji'

export default {
  id: '2025-12',
  title: '2025年12月 · N3',
  sections: [...MOJI, ...BUNPOU, ...CHOUKAI],
} satisfies Exam
