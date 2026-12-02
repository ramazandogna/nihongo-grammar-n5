import type { Exam } from '@/pages/past-n3/types'
import { BUNPOU } from './2021-12.bunpou'
import { CHOUKAI } from './2021-12.choukai'
import { MOJI } from './2021-12.moji'

export default {
  id: '2021-12',
  title: '2021年12月 · N3',
  audio: '2021-12.mp3',
  sections: [...MOJI, ...BUNPOU, ...CHOUKAI],
} satisfies Exam
