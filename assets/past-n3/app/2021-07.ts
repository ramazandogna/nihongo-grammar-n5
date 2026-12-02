import type { Exam } from '@/pages/past-n3/types'
import { BUNPOU } from './2021-07.bunpou'
import { CHOUKAI } from './2021-07.choukai'
import { MOJI } from './2021-07.moji'

export default {
  id: '2021-07',
  title: '2021年7月 · N3',
  audio: '2021-07.mp3',
  sections: [...MOJI, ...BUNPOU, ...CHOUKAI],
} satisfies Exam
