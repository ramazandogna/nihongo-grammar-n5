import type { Exam } from '@/pages/past-n3/types'
import { BUNPOU } from './2024-12.bunpou'
import { CHOUKAI } from './2024-12.choukai'
import { MOJI } from './2024-12.moji'

export default {
  id: '2024-12',
  title: '2024年12月 · N3',
  sections: [...MOJI, ...BUNPOU, ...CHOUKAI],
} satisfies Exam
