<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { usePageContext } from '@/lib/page'

/** The study method for the radicals page, opened before each session. */
const { open = false } = defineProps<{ open?: boolean }>()
const { lang } = usePageContext()
</script>

<template>
  <details v-if="lang === 'tr'" class="surface rounded-card mb-4 p-3" :open="open">
    <summary class="cursor-pointer font-bold">
      <AppIcon name="target" class="me-1 inline size-[1.1em] -translate-y-px align-middle" aria-hidden="true" />Nasıl çalışmalıyım? ·
      JLPT N3 planı
    </summary>
    <div class="mt-3 grid gap-3 text-[15px] leading-relaxed">
      <div>
        <p class="font-bold">Her gün (2 grup = 6 radikal)</p>
        <ol class="grid list-decimal gap-1 ps-5">
          <li>
            Radikali aç, önce <b>radikal kartını</b> oku: anlamı ve akılda tutma cümlesi.
          </li>
          <li>
            Her kanjide <b>kelimeleri sesli oku</b> (海外 かいがい). Okunuşu kelimeyle öğren, tek başına değil. Bildiğin
            kanjiyi <b>öğrendim</b> diye işaretle.
          </li>
          <li>Hepsi işaretlenince <b>çalıştım</b> kutusu açılır. Sonra o radikalin <b>testini</b> çöz.</li>
          <li><b>%75 altıysa</b> (kırmızı) hemen bir kez daha çöz. Geçtiysen sonraki radikale geç.</li>
          <li>3. radikalden sonra <b>3'lü testi</b> çöz. Bu, önceki iki radikali unutmamanı sağlar.</li>
        </ol>
      </div>
      <div>
        <p class="font-bold">Akşam (15 dk)</p>
        <p>
          <b>Test</b> sekmesinden bir <b>uzun test</b> çöz (13 test, bütün kanjiler). Sonra
          <b>İstatistik</b>'e bak: en çok hata yaptığın 10 kanjiyi kâğıda 3'er kez yaz ve kelimesini sesli söyle.
        </p>
      </div>
      <div>
        <p class="font-bold">Hatırlamak için</p>
        <ul class="grid list-disc gap-1 ps-5">
          <li>
            Cevap verince şıkların altındaki okunuş ve anlamı <b>mutlaka oku</b>. Doğru bilsen de: şans eseri doğru
            bilmek öğrenmek değildir.
          </li>
          <li>Yanlış şıkkı da oku. Sınavda tam o kanji karşına çıkar (aynı radikal, aynı okunuş).</li>
          <li>Ertesi gün işe <b>dünkü 3'lü testle</b> başla. Unutmak en çok ilk 24 saatte olur.</li>
          <li>Kırmızı ve sarı olanlar yeşile dönmeden yeni radikale çok yüklenme.</li>
        </ul>
      </div>
      <div>
        <p class="font-bold">Sınav tuzakları (漢字読み・表記)</p>
        <ul class="grid list-disc gap-1 ps-5">
          <li>゛ farkı: きゃく / ぎゃく · uzun ses: こう / こ · küçük っ: がっこう / がこう.</li>
          <li>Aynı okunan farklı kanji (表記): 性・成・正 — anlamdan seç, sesten değil.</li>
          <li>Emin değilsen radikale bak: 氵 su, 扌 el, 言 söz, 糸 iplik… doğru şıkkı çoğu zaman radikal ele verir.</li>
        </ul>
      </div>
      <p class="text-ink-soft text-sm">
        Hedef: sınava kadar bütün radikal rozetleri <b class="text-ink-positive">yeşil</b>, uzun testler %85'in üstünde.
      </p>
    </div>
  </details>
  <details v-else class="surface rounded-card mb-4 p-3" :open="open">
    <summary class="cursor-pointer font-bold">
      <AppIcon name="target" class="me-1 inline size-[1.1em] -translate-y-px align-middle" aria-hidden="true" />How should I study? ·
      JLPT N3 plan
    </summary>
    <div class="mt-3 grid gap-3 text-[15px] leading-relaxed">
      <div>
        <p class="font-bold">Every day (2 groups = 6 radicals)</p>
        <ol class="grid list-decimal gap-1 ps-5">
          <li>Open a radical and read its <b>radical card</b> first: the meaning and the memory sentence.</li>
          <li>
            For each kanji, <b>read the words aloud</b> (海外 かいがい). Learn a reading through a word, not on its own.
            Mark the kanji you know as <b>learned</b>.
          </li>
          <li>When all are marked, the <b>studied</b> box opens. Then take that radical's <b>test</b>.</li>
          <li><b>Under 75%</b> (red): take it again right away. If you passed, move on to the next radical.</li>
          <li>After the third radical, take the <b>3-radical test</b>. It keeps the two before it from fading.</li>
        </ol>
      </div>
      <div>
        <p class="font-bold">Evening (15 min)</p>
        <p>
          Take one <b>long test</b> from the <b>Test</b> tab (13 tests, every kanji). Then open <b>Stats</b>: write your
          10 most-missed kanji on paper three times each and say their words aloud.
        </p>
      </div>
      <div>
        <p class="font-bold">To remember</p>
        <ul class="grid list-disc gap-1 ps-5">
          <li>
            After answering, <b>always read</b> the reading and meaning under the options. Even when you were right: a
            lucky guess is not learning.
          </li>
          <li>Read the wrong options too. The exam shows exactly those kanji (same radical, same reading).</li>
          <li>Start the next day with <b>yesterday's 3-radical test</b>. Most forgetting happens in the first 24 hours.</li>
          <li>Do not load up on new radicals until the red and yellow ones turn green.</li>
        </ul>
      </div>
      <div>
        <p class="font-bold">Exam traps (漢字読み・表記)</p>
        <ul class="grid list-disc gap-1 ps-5">
          <li>゛ difference: きゃく / ぎゃく · long vowel: こう / こ · small っ: がっこう / がこう.</li>
          <li>Different kanji with the same reading (表記): 性・成・正 — choose by meaning, not by sound.</li>
          <li>Not sure? Look at the radical: 氵 water, 扌 hand, 言 words, 糸 thread… it often gives the answer away.</li>
        </ul>
      </div>
      <p class="text-ink-soft text-sm">
        Goal: every radical badge <b class="text-ink-positive">green</b> by exam day, long tests above 85%.
      </p>
    </div>
  </details>
</template>
