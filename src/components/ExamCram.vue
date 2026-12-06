<script setup lang="ts">
import { reactive } from 'vue'
import { Siren } from 'lucide-vue-next'

/** Last-hours N3 grammar pills: each block teaches 3 points, then a 3-question check. */
type Pill = { g: string; m: string; ex: string; tip: string }
type Q = { q: string; opts: string[]; a: number; why: string }
type Block = { title: string; pills: Pill[]; quiz: Q[] }

const BLOCKS: Block[] = [
  {
    title: '★ Senin zayıfların 1 · のは / ように / ような',
    pills: [
      { g: '～のは', m: 'Cümleyi isim yapar: “…mak / …dığı şey/kişi/neden”', ex: '昨日駅で会ったのは田中さんです。', tip: 'Kişi/yer/zaman/neden öne çıkarılıyorsa SADECE の (こと olmaz). 大変だ gibi yorumda のは/ことは ikisi de olur.' },
      { g: '～ように', m: '“…sın/…ebilsin diye” · 言う/頼む ile “…mesini (söyledi)”', ex: '子どもにも読めるように、ふりがなをつけた。', tip: 'Arkası FİİL → ように. 読める/わかる/ない gibi iradesiz fiille ために değil ように. 「早く来るように言った」.' },
      { g: '～ような + İSİM', m: '“…gibi olan (isim)” / ～ような気がする', ex: '子どものような笑い方', tip: 'Arkası İSİM → ような. (笑い方 isim!) Kural: fiil→ように, isim→ような.' },
    ],
    quiz: [
      { q: 'この写真を撮った（　）、私の父です。', opts: ['のは', 'ことは', 'ものは', 'ようは'], a: 0, why: 'Kişi çıkarılıyor → のは (こと kişi gösteremez).' },
      { q: '医者に、たばこをやめる（　）言われた。', opts: ['ために', 'ように', 'ような', 'のは'], a: 1, why: 'Söylenen içerik/dolaylı emir → ように.' },
      { q: '夢の（　）話を聞いた。', opts: ['ように', 'ような', 'ために', 'のに'], a: 1, why: 'Arkası isim (話) → ような.' },
    ],
  },
  {
    title: '★ Senin zayıfların 2 · な-sıfat: な / で / なのに',
    pills: [
      { g: 'なA + な (isim・ので・のに・はず)', m: 'Bağlanınca “な” gelir', ex: '静かなので、勉強しやすい。', tip: 'Tuzak: 静かだので ✗. İsim/ので/のに/はず/ようだ önünde → な.' },
      { g: 'なA + で', m: '“… ve …” (sıralama) / “…olduğu için”', ex: 'この町は静かで、交通も便利です。', tip: 'İki cümleyi bağlıyorsan → で. 静かな、交通も ✗.' },
      { g: 'N / なA + なのに', m: '“…olduğu halde (beklenenin tersi)”', ex: '有名なのに、全然混んでいない。', tip: 'Tuzak: だから seçmek. Sonuç TERS ise なのに; isim de alır: 日曜日なのに働く.' },
    ],
    quiz: [
      { q: '彼女は親切（　）人です。', opts: ['だ', 'な', 'で', 'の'], a: 1, why: 'İsim önünde → な.' },
      { q: 'この部屋は（　）、明るい。', opts: ['きれいで', 'きれいな', 'きれいだ', 'きれいに'], a: 0, why: 'İki sıfatı bağlama (ve) → で.' },
      { q: '今日は日曜日（　）、会社に行かなければならない。', opts: ['だから', 'なので', 'なのに', 'で'], a: 2, why: 'Pazar ama çalışıyor → ters → なのに.' },
    ],
  },
  {
    title: '★ Senin zayıfların 3 · だが / が / によって',
    pills: [
      { g: 'N / なA + だが', m: 'Yazı dili “ama, fakat”', ex: 'この町は静かだが、少し不便だ。', tip: 'Tuzak: 静かなが ✗. な fazla koyma: isim/なA + だが.' },
      { g: '～が (zıtlık)', m: '“…, ama …” / A は…が、B は…', ex: '兄は背が高いが、弟は低い。', tip: 'Tuzak: ので seçmek. İki taraf ZIT ise → が.' },
      { g: '～によって', m: '“…e göre (değişir)” · araç · neden · edilgende yapan', ex: '国によって習慣が違います。', tip: 'Arkada 違う/変わる/異なる varsa → によって (に対して değil).' },
    ],
    quiz: [
      { q: '値段は店（　）違います。', opts: ['に対して', 'によって', 'について', 'にとって'], a: 1, why: '違う → によって.' },
      { q: '彼は学生（　）、もう会社を経営している。', opts: ['なが', 'だが', 'なので', 'で'], a: 1, why: 'İsim + だが (なが ✗).' },
      { q: '日本語は話せる（　）、書くのは苦手だ。', opts: ['ので', 'が', 'から', 'ように'], a: 1, why: 'Zıtlık → が.' },
    ],
  },
  {
    title: '1 · Zaman ve an',
    pills: [
      { g: 'V-た + ところ', m: '“az önce …dı” (eylem yeni bitti)', ex: '今、帰ったところです。', tip: 'V-る ところ = tam yapmak üzere · V-ている ところ = tam yaparken.' },
      { g: 'V-た + とたん(に)', m: '“…r …maz (beklenmedik bir şey oldu)”', ex: '立ったとたん、倒れた。', tip: 'Sonuç kişinin iradesi DIŞINDA olur. Emir/istek gelmez.' },
      { g: 'V-ている / V-る + うちに', m: '“…iken (fırsat kaçmadan)” / “…derken farkına varmadan”', ex: '若いうちに留学したい。', tip: 'うちに = durum bitmeden. 前に ile karışır ama うちに “fırsat” vurgular.' },
    ],
    quiz: [
      { q: '家を出た（　）、雨が降り出した。', opts: ['とたん', 'うちに', 'ところに', 'あいだ'], a: 0, why: 'Çıkar çıkmaz, beklenmedik olay → とたん.' },
      { q: '温かい（　）食べてください。', opts: ['とたん', 'うちに', 'ところ', 'ばかり'], a: 1, why: 'Soğumadan, fırsat varken → うちに.' },
      { q: '今ちょうど駅に着いた（　）です。', opts: ['うち', 'とたん', 'ところ', 'ほど'], a: 2, why: 'V-た ところ = az önce oldu.' },
    ],
  },
  {
    title: '2 · ばかり ailesi',
    pills: [
      { g: 'V-た + ばかり', m: '“daha yeni …dı” (konuşanın hissi: çok yakın)', ex: '日本に来たばかりです。', tip: 'たところ = saniyeler önce, objektif. たばかり = günler/aylar da olabilir, öznel.' },
      { g: 'V-て + ばかりいる', m: '“hep / sürekli …yor” (eleştiri)', ex: '弟は寝てばかりいる。', tip: 'Negatif ton: sadece bunu yapıyor.' },
      { g: 'N / V + ばかりでなく', m: '“sadece … değil, … da”', ex: '英語ばかりでなく、中国語も話せる。', tip: '= だけでなく. Arkadan genelde も gelir.' },
    ],
    quiz: [
      { q: 'この靴は先週買った（　）なのに、もう壊れた。', opts: ['ところ', 'ばかり', 'うち', 'とたん'], a: 1, why: '“Daha yeni aldım ama” — öznel yakınlık + なのに → ばかり.' },
      { q: 'ゲームを（　）いないで、勉強しなさい。', opts: ['して', 'してばかり', 'するばかり', 'したばかり'], a: 1, why: 'Hep oyun oynama → てばかりいる.' },
      { q: '彼は歌（　）、ダンスも上手だ。', opts: ['ばかりか', 'ばかりに', 'ところか', 'うちに'], a: 0, why: 'ばかりか = sadece değil (ばかりでなく ile aynı).' },
    ],
  },
  {
    title: '3 · Olasılık ve kesinlik',
    pills: [
      { g: '〜はずだ / はずがない', m: '“…olması gerekir (mantıkla)” / “…olamaz”', ex: '鍵はかばんにあるはずだ。', tip: 'Gerekçeye dayalı tahmin. はずがない = imkânsız.' },
      { g: '〜わけだ', m: '“yani … demek ki / o yüzden”', ex: '10年住んでいたのか。日本語が上手なわけだ。', tip: 'Bir bilgiden sonuç/açıklama çıkarırsın: “ha, o yüzden”.' },
      { g: '〜わけではない', m: '“… demek değil / her zaman değil” (kısmi ret)', ex: '嫌いなわけではない。', tip: 'Tam ret DEĞİL, yumuşak: “öyle değil aslında”. わけにはいかない = (vicdanen) yapamam.' },
    ],
    quiz: [
      { q: '彼は8時に出たから、もう着いている（　）。', opts: ['わけではない', 'はずだ', 'ことだ', 'ものか'], a: 1, why: 'Mantıklı çıkarım → はずだ.' },
      { q: '肉を全然食べない（　）が、あまり好きじゃない。', opts: ['はずがない', 'わけではない', 'わけだ', 'ことはない'], a: 1, why: 'Kısmi ret: hiç yemiyor değilim → わけではない.' },
      { q: '明日は大事な会議だから、休む（　）。', opts: ['わけにはいかない', 'わけだ', 'はずだ', 'ことになる'], a: 0, why: 'Koşullar izin vermiyor → わけにはいかない.' },
    ],
  },
  {
    title: '4 · Görünüş: よう / らしい / っぽい',
    pills: [
      { g: '〜ようだ / みたいだ', m: '“…gibi görünüyor” (kendi gözlemin)', ex: '誰もいないようだ。', tip: 'みたい = konuşma dili. Benzetme de olur: 夢のようだ.' },
      { g: '〜らしい', m: '“duyduğuma göre …” / N らしい = “tam bir N’e yakışır”', ex: '明日は雪らしい。/ 男らしい人', tip: 'Bilgi dışarıdan gelir. N らしい = tipik özellik.' },
      { g: '〜っぽい / 〜がち', m: 'っぽい: “…ımsı, …a benzer” · がち: “…maya meyilli (kötü)”', ex: '忘れっぽい。/ 病気がち', tip: 'がち hep olumsuz eğilim: 遅れがち, 曇りがち.' },
    ],
    quiz: [
      { q: 'ニュースによると、台風が来る（　）。', opts: ['っぽい', 'らしい', 'がちだ', 'ようにする'], a: 1, why: 'Kaynak dışarıda (haber) → らしい.' },
      { q: '冬は風邪を引き（　）だ。', opts: ['がち', 'っぽい', 'らしい', 'よう'], a: 0, why: 'Olumsuz eğilim, V-ます kökü + がち.' },
      { q: 'まるで夢の（　）。', opts: ['らしい', 'ようだ', 'っぽい', 'がちだ'], a: 1, why: 'まるで + 〜のようだ = benzetme.' },
    ],
  },
  {
    title: '5 · Amaç ve değişim',
    pills: [
      { g: 'V-る / V-ない + ように', m: '“…sın diye / …mesin diye” (amaç, iradesiz fiil)', ex: '忘れないようにメモする。', tip: 'ために = iradeli fiil (行くために). ように = olası/iradesiz (わかる, できる, V-ない).' },
      { g: 'V-る ようになる', m: '“…r hale geldi” (yetenek/alışkanlık değişimi)', ex: '泳げるようになった。', tip: 'ようにする = bilinçli çaba göster: 毎日歩くようにしている.' },
      { g: 'V-る ことになる / ことにする', m: 'ことになる: başkası/koşullar karar verdi · ことにする: ben karar verdim', ex: '来月転勤することになった。', tip: 'İş/okul kararları genelde ことになった.' },
    ],
    quiz: [
      { q: '漢字が読める（　）、毎日練習している。', opts: ['ために', 'ように', 'ことに', 'ばかりに'], a: 1, why: '読める iradesiz/potansiyel → ように.' },
      { q: '健康のために、毎朝野菜を食べる（　）。', opts: ['ようになっている', 'ようにしている', 'ことになった', 'ばかりだ'], a: 1, why: 'Bilinçli alışkanlık → ようにしている.' },
      { q: '会社の都合で、大阪に引っ越す（　）。', opts: ['ことにした', 'ことになった', 'ようにした', 'わけだ'], a: 1, why: 'Karar başkasının (şirket) → ことになった.' },
    ],
  },
  {
    title: '6 · Koşul ve zıtlık',
    pills: [
      { g: '〜ても / 〜たとしても', m: '“…sa bile”', ex: '雨が降っても行く。', tip: 'たとえ〜ても kalıbı çok çıkar.' },
      { g: '〜のに', m: '“…dığı halde” (hayal kırıklığı/şaşkınlık)', ex: '約束したのに来なかった。', tip: 'Sonuç cümlesi emir/istek OLAMAZ (けど/が ile fark).' },
      { g: '〜さえ〜ば', m: '“sadece … olsa yeter”', ex: '時間さえあれば、できる。', tip: 'N さえ = bile: 名前さえ書けない.' },
    ],
    quiz: [
      { q: 'たとえ反対され（　）、留学するつもりだ。', opts: ['たら', 'ても', 'のに', 'ば'], a: 1, why: 'たとえ〜ても = …se bile.' },
      { q: 'せっかく作った（　）、誰も食べなかった。', opts: ['のに', 'ても', 'さえ', 'ように'], a: 0, why: 'Hayal kırıklığı → のに.' },
      { q: 'この薬を飲み（　）すれば、治りますよ。', opts: ['ても', 'さえ', 'こそ', 'だけ'], a: 1, why: 'V-ます kökü + さえ + すれば.' },
    ],
  },
  {
    title: '7 · Edilgen / ettirgen / keigo',
    pills: [
      { g: 'Edilgen 〜られる (迷惑の受身)', m: '“başıma … geldi” (zarar gördüm)', ex: '雨に降られた。/ 弟にケーキを食べられた。', tip: 'Zarar gören özne は, yapan に ile.' },
      { g: 'Ettirgen 〜させる / させてください', m: '“yaptırmak/izin vermek” · させてください = “izin verin de yapayım”', ex: '私に説明させてください。', tip: 'させられる = zorla yaptırıldım: 歌わされた.' },
      { g: 'Keigo: お〜になる / お〜する', m: 'お〜になる = onların eylemi (yüceltme) · お〜する = benim eylemim (alçakgönüllü)', ex: '先生がお帰りになる。/ 私がお持ちします。', tip: 'いらっしゃる/参る, おっしゃる/申す, ご覧になる/拝見する, 召し上がる/いただく.' },
    ],
    quiz: [
      { q: '電車の中で足を（　）、痛かった。', opts: ['踏んだ', '踏まれて', '踏ませて', '踏ませられ'], a: 1, why: 'Zarar gören ben → edilgen 踏まれる.' },
      { q: 'すみません、少し考え（　）ください。', opts: ['られて', 'させて', 'させられて', 'て'], a: 1, why: 'İzin isteği → させてください.' },
      { q: '先生、この資料はもう（　）か。', opts: ['拝見しました', 'ご覧になりました', 'お見しました', '見させました'], a: 1, why: 'Öğretmenin eylemi → yüceltme ご覧になる.' },
    ],
  },
  {
    title: '8 · Sık çıkan ifadeler',
    pills: [
      { g: '〜ことはない', m: '“…mana gerek yok”', ex: '心配することはない。', tip: '〜ないことはない = …mıyor değil (yapabilirim aslında).' },
      { g: '〜ものだ', m: '“genel doğru / öyledir” · V-た ものだ = “eskiden çok …rdık”', ex: '子供の頃よく遊んだものだ。', tip: 'Nostalji: たものだ. Tavsiye: 〜ものだ = öyle yapılır.' },
      { g: '〜に対して / 〜について / 〜によって', m: 'に対して: …a karşı/yönelik · について: hakkında · によって: …e göre/tarafından/sayesinde', ex: '国によって習慣が違う。', tip: 'Edilgende yapan kişi (yazar, mucit) によって: 漱石によって書かれた.' },
    ],
    quiz: [
      { q: 'まだ時間があるから、急ぐ（　）よ。', opts: ['ものだ', 'ことはない', 'わけだ', 'はずだ'], a: 1, why: 'Gerek yok → ことはない.' },
      { q: '学生のころは、よく徹夜した（　）。', opts: ['ことだ', 'ものだ', 'わけだ', 'ところだ'], a: 1, why: 'Nostalji → たものだ.' },
      { q: 'この寺は、有名な建築家（　）建てられた。', opts: ['について', 'に対して', 'によって', 'にとって'], a: 2, why: 'Edilgende yapan → によって.' },
    ],
  },
]

const picked = reactive<Record<string, number>>({})
const key = (b: number, q: number) => `${b}-${q}`
</script>

<template>
  <details open class="surface rounded-card border-primary mb-8 border-2 p-3">
    <summary class="cursor-pointer text-lg font-bold">
      <Siren class="text-primary me-1 inline size-[1.1em] -translate-y-px align-middle" aria-hidden="true" />Acil durum
      planı · N3 gramer hapları
    </summary>
    <p class="text-ink-soft mt-2 text-sm">
      Her blok: 3 kalıp (ne anlam katar + tuzak) → 3 soruluk mini test. Şıkka bas, anında doğru/yanlış.
    </p>
    <section v-for="(b, bi) in BLOCKS" :key="b.title" class="mt-4">
      <h3 class="text-primary mb-2 font-bold">{{ b.title }}</h3>
      <ul class="grid gap-2">
        <li v-for="p in b.pills" :key="p.g" class="bg-muted rounded-control p-2 text-[15px] leading-snug">
          <p class="font-jp font-bold">{{ p.g }}</p>
          <p>→ {{ p.m }}</p>
          <p class="font-jp">例: {{ p.ex }}</p>
          <p class="text-ink-soft text-sm">⚠ {{ p.tip }}</p>
        </li>
      </ul>
      <div class="mt-2 grid gap-2">
        <p class="text-sm font-bold">Mini test</p>
        <div v-for="(q, qi) in b.quiz" :key="q.q" class="rounded-control border p-2">
          <p class="font-jp mb-1">{{ qi + 1 }}. {{ q.q }}</p>
          <div class="flex flex-wrap gap-1">
            <button
              v-for="(o, oi) in q.opts"
              :key="o"
              type="button"
              class="font-jp rounded-control focus-ring border px-2 py-1 text-sm"
              :class="
                picked[key(bi, qi)] === undefined
                  ? ''
                  : oi === q.a
                    ? 'border-green-600 bg-green-600/15'
                    : picked[key(bi, qi)] === oi
                      ? 'border-red-600 bg-red-600/15'
                      : 'opacity-50'
              "
              @click="picked[key(bi, qi)] = oi"
            >
              {{ o }}
            </button>
          </div>
          <p v-if="picked[key(bi, qi)] !== undefined" class="mt-1 text-sm">
            {{ picked[key(bi, qi)] === q.a ? '✅' : '❌' }} {{ q.why }}
          </p>
        </div>
      </div>
    </section>
  </details>
</template>
